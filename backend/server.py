from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr, validator
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Donation Models
class DonationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    amount: str
    
    @validator('phone')
    def validate_phone(cls, v):
        # Remove any spaces, dashes, or plus signs
        cleaned = re.sub(r'[\s\-\+]', '', v)
        if len(cleaned) < 10:
            raise ValueError('Phone number must be at least 10 digits')
        return cleaned
    
    @validator('amount')
    def validate_amount(cls, v):
        try:
            amount_float = float(v)
            if amount_float < 100:
                raise ValueError('Minimum donation amount is ₹100')
            return v
        except ValueError:
            raise ValueError('Invalid amount format')

class Donation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    amount: float
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "pending"


# Contact Models
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    subject: str
    message: str
    
    @validator('phone')
    def validate_phone(cls, v):
        if v and len(v) > 0:
            cleaned = re.sub(r'[\s\-\+]', '', v)
            if len(cleaned) < 10:
                raise ValueError('Phone number must be at least 10 digits')
            return cleaned
        return v

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Nature and Farmer Sustainability Trust API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Donation Routes
@api_router.post("/donations", response_model=Donation)
async def create_donation(donation_input: DonationCreate):
    try:
        # Convert amount to float
        amount_float = float(donation_input.amount)
        
        # Create donation object
        donation_data = donation_input.model_dump()
        donation_data['amount'] = amount_float
        donation_obj = Donation(**donation_data)
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = donation_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Save to database
        await db.donations.insert_one(doc)
        
        logger.info(f"Donation created: {donation_obj.id} - Amount: ₹{amount_float}")
        return donation_obj
    except Exception as e:
        logger.error(f"Error creating donation: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save donation information")


@api_router.get("/donations", response_model=List[Donation])
async def get_donations():
    """Admin endpoint to view all donations"""
    donations = await db.donations.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for donation in donations:
        if isinstance(donation['created_at'], str):
            donation['created_at'] = datetime.fromisoformat(donation['created_at'])
    
    return donations


# Contact Routes
@api_router.post("/contact", response_model=Contact)
async def create_contact(contact_input: ContactCreate):
    try:
        # Create contact object
        contact_obj = Contact(**contact_input.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Save to database
        await db.contacts.insert_one(doc)
        
        logger.info(f"Contact form submitted: {contact_obj.id} - Subject: {contact_obj.subject}")
        return contact_obj
    except Exception as e:
        logger.error(f"Error creating contact: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to save contact information")


@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    """Admin endpoint to view all contact submissions"""
    contacts = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for contact in contacts:
        if isinstance(contact['created_at'], str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    
    return contacts

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()