# API Contracts for NFSF NGO Website

## Overview
This document outlines the API contracts between frontend and backend for seamless integration.

## Database Collections

### 1. donations
**Purpose**: Store donor information and donation details

**Schema**:
```python
{
    "id": str (UUID),
    "name": str,
    "email": str,
    "phone": str,
    "amount": float,
    "created_at": datetime,
    "status": str (default: "pending")
}
```

### 2. contacts
**Purpose**: Store contact form submissions for review

**Schema**:
```python
{
    "id": str (UUID),
    "name": str,
    "email": str,
    "phone": str (optional),
    "subject": str,
    "message": str,
    "created_at": datetime,
    "status": str (default: "new")
}
```

## API Endpoints

### POST /api/donations
**Purpose**: Save donor information before payment

**Request Body**:
```json
{
    "name": "string (required)",
    "email": "string (required)",
    "phone": "string (required)",
    "amount": "string (required, numeric)"
}
```

**Response**:
```json
{
    "id": "uuid",
    "name": "string",
    "email": "string",
    "phone": "string",
    "amount": 1000,
    "created_at": "2025-01-XX...",
    "status": "pending"
}
```

**Frontend Implementation**:
- File: `/app/frontend/src/pages/Donate.jsx`
- Function: `handleProceedToPayment()`
- Endpoint call: `axios.post(\`\${API}/donations\`, donorInfo)`
- On success: Show payment section with QR code and bank details

---

### POST /api/contact
**Purpose**: Store contact form submissions

**Request Body**:
```json
{
    "name": "string (required)",
    "email": "string (required)",
    "phone": "string (optional)",
    "subject": "string (required)",
    "message": "string (required)"
}
```

**Response**:
```json
{
    "id": "uuid",
    "name": "string",
    "email": "string",
    "phone": "string",
    "subject": "string",
    "message": "string",
    "created_at": "2025-01-XX...",
    "status": "new"
}
```

**Frontend Implementation**:
- File: `/app/frontend/src/pages/Contact.jsx`
- Function: `handleSubmit()`
- Endpoint call: `axios.post(\`\${API}/contact\`, formData)`
- On success: Show success message and clear form

---

## Backend Implementation Steps

1. **Create MongoDB Models** in `/app/backend/server.py`:
   - `Donation` model with all required fields
   - `Contact` model with all required fields

2. **Create API Routes**:
   - POST `/api/donations` - Save donation info
   - POST `/api/contact` - Save contact form
   - Optional: GET endpoints for admin to view submissions

3. **Validation**:
   - Validate email format
   - Validate phone number (min 10 digits)
   - Validate amount (min 100)
   - Validate required fields

4. **Error Handling**:
   - Return proper error messages
   - Handle duplicate submissions
   - Database connection errors

## Frontend Integration Points

### Donate Page (`/app/frontend/src/pages/Donate.jsx`)
- **No mock data** - directly integrated with backend
- User fills form → Backend saves → Payment section appears
- Status messages show success/error

### Contact Page (`/app/frontend/src/pages/Contact.jsx`)
- **No mock data** - directly integrated with backend
- User submits form → Backend saves → Success message + form clears
- Status messages show success/error

## Notes
- Both pages have proper error handling and loading states
- Forms are validated on frontend before backend submission
- Backend should add server-side validation as well
- All dates stored in UTC
- Status fields allow for admin workflow management
