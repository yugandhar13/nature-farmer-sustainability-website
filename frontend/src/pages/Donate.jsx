import React, { useState } from 'react';
import { Heart, Shield, TrendingUp, Users, CheckCircle2, Mail, Phone, AlertCircle } from 'lucide-react';
import axios from 'axios';
import './Donate.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Donate = () => {
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    amount: ''
  });
  const [showPayment, setShowPayment] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const suggestedAmounts = [500, 1000, 2500, 5000];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDonorInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmountSelect = (amount) => {
    setDonorInfo(prev => ({
      ...prev,
      amount: amount.toString()
    }));
  };

  const validateForm = () => {
    if (!donorInfo.name.trim()) {
      setSubmitStatus({ type: 'error', message: 'Please enter your name' });
      return false;
    }
    if (!donorInfo.email.trim() || !donorInfo.email.includes('@')) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid email' });
      return false;
    }
    if (!donorInfo.phone.trim() || donorInfo.phone.length < 10) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid phone number' });
      return false;
    }
    if (!donorInfo.amount || parseFloat(donorInfo.amount) < 100) {
      setSubmitStatus({ type: 'error', message: 'Minimum donation amount is ₹100' });
      return false;
    }
    return true;
  };

  const handleProceedToPayment = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(`${API}/donations`, donorInfo);
      if (response.data) {
        setShowPayment(true);
        setSubmitStatus({ type: 'success', message: 'Information saved! Please proceed with payment below.' });
      }
    } catch (error) {
      console.error('Error saving donor info:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to save information. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fundUsage = [
    {
      icon: <TrendingUp size={32} />,
      title: 'Farmer Training Programs',
      description: '40% - Capacity building, workshops, and skill development for sustainable farming'
    },
    {
      icon: <Users size={32} />,
      title: 'Environmental Initiatives',
      description: '35% - Afforestation, biodiversity conservation, and climate action projects'
    },
    {
      icon: <Heart size={32} />,
      title: 'Community Support',
      description: '20% - Direct farmer support, market linkages, and livelihood enhancement'
    },
    {
      icon: <Shield size={32} />,
      title: 'Operations & Monitoring',
      description: '5% - Transparent administration and impact measurement'
    }
  ];

  return (
    <div className="donate-page">
      {/* Hero Section */}
      <section className="donate-hero">
        <div className="donate-hero-overlay"></div>
        <div className="container">
          <div className="donate-hero-content">
            <h1 className="heading-1">Your Contribution Sustains Nature and Farmers</h1>
            <p className="body-large">
              Every donation helps us protect our environment and empower the farmers who feed us
            </p>
            <p className="hero-tagline">
              <strong>Safe Nature, Strong Farmer</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="donate-story section-padding">
        <div className="container">
          <div className="donate-story-content">
            <h2 className="heading-1">The Connection That Sustains Life</h2>
            <div className="story-flow">
              <div className="story-step">
                <div className="story-image">
                  <img src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Soil in hands" />
                </div>
                <p className="body-medium"><strong>Healthy Soil</strong> - The foundation of life and food</p>
              </div>
              <div className="story-arrow">→</div>
              <div className="story-step">
                <div className="story-image">
                  <img src="https://images.pexels.com/photos/35309373/pexels-photo-35309373.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Farmer" />
                </div>
                <p className="body-medium"><strong>Empowered Farmers</strong> - Growing food sustainably</p>
              </div>
              <div className="story-arrow">→</div>
              <div className="story-step">
                <div className="story-image">
                  <img src="https://images.pexels.com/photos/348689/pexels-photo-348689.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Organic produce" />
                </div>
                <p className="body-medium"><strong>Nutritious Food</strong> - Nourishing society</p>
              </div>
              <div className="story-arrow">→</div>
              <div className="story-step">
                <div className="story-image">
                  <img src="https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Green fields" />
                </div>
                <p className="body-medium"><strong>Thriving Nature</strong> - A sustainable future</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="donation-form-section section-padding">
        <div className="container">
          <div className="donation-content">
            <div className="donation-form-container">
              <h2 className="heading-2">Make Your Contribution</h2>
              <p className="body-medium" style={{marginBottom: '24px'}}>
                Please provide your details to proceed with the donation
              </p>

              {submitStatus && (
                <div className={`status-message ${submitStatus.type}`}>
                  {submitStatus.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleProceedToPayment} className="donate-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={donorInfo.name}
                    onChange={handleInputChange}
                    required
                    disabled={showPayment}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={donorInfo.email}
                    onChange={handleInputChange}
                    required
                    disabled={showPayment}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    value={donorInfo.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    required
                    disabled={showPayment}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Donation Amount (₹) *</label>
                  <div className="amount-buttons">
                    {suggestedAmounts.map(amount => (
                      <button
                        key={amount}
                        type="button"
                        className={`amount-btn ${donorInfo.amount === amount.toString() ? 'selected' : ''}`}
                        onClick={() => handleAmountSelect(amount)}
                        disabled={showPayment}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    className="form-input"
                    value={donorInfo.amount}
                    onChange={handleInputChange}
                    placeholder="Enter custom amount"
                    min="100"
                    required
                    disabled={showPayment}
                  />
                </div>

                {!showPayment && (
                  <button type="submit" className="btn-cta" disabled={isSubmitting}>
                    {isSubmitting ? 'Processing...' : 'Proceed to Payment'}
                  </button>
                )}
              </form>

              {/* Payment Options */}
              {showPayment && (
                <div className="payment-section">
                  <h3 className="heading-3" style={{marginBottom: '24px'}}>Payment Options</h3>
                  
                  <div className="payment-options">
                    <div className="payment-option">
                      <h4 className="heading-3">UPI Payment</h4>
                      <div className="qr-code-container">
                        <div className="qr-placeholder">
                          <p className="body-small">QR Code will be displayed here</p>
                          <p className="body-small">Scan with any UPI app</p>
                        </div>
                      </div>
                      <p className="body-small" style={{textAlign: 'center', marginTop: '12px'}}>
                        UPI ID: <strong>nfsf@upi</strong>
                      </p>
                    </div>

                    <div className="payment-option">
                      <h4 className="heading-3">Bank Transfer</h4>
                      <div className="bank-details">
                        <div className="detail-row">
                          <span className="detail-label">Account Name:</span>
                          <span className="detail-value">Nature and Farmer Sustainability Trust</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Account Number:</span>
                          <span className="detail-value">XXXX XXXX XXXX</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">IFSC Code:</span>
                          <span className="detail-value">XXXXXX</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Bank Name:</span>
                          <span className="detail-value">XXXX Bank</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="payment-note">
                    <AlertCircle size={20} />
                    <p className="body-small">
                      After completing the payment, please send the transaction details to{' '}
                      <a href="mailto:donations@nfsf.org">donations@nfsf.org</a> or WhatsApp <strong>+91 XXXX XXXXXX</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Fund Usage */}
            <div className="fund-usage-container">
              <h3 className="heading-2">How Your Funds Are Used</h3>
              <p className="body-medium" style={{marginBottom: '24px'}}>
                Complete transparency in every rupee spent
              </p>
              <div className="fund-usage-list">
                {fundUsage.map((item, index) => (
                  <div key={index} className="fund-usage-item">
                    <div className="fund-icon">{item.icon}</div>
                    <div className="fund-content">
                      <h4 className="heading-3">{item.title}</h4>
                      <p className="body-small">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="trust-section-donate">
                <h4 className="heading-3">Why Trust Us?</h4>
                <div className="trust-points-donate">
                  <div className="trust-point-donate">
                    <Shield size={24} />
                    <span className="body-small">Registered Non-Profit</span>
                  </div>
                  <div className="trust-point-donate">
                    <CheckCircle2 size={24} />
                    <span className="body-small">100% Transparency</span>
                  </div>
                  <div className="trust-point-donate">
                    <Heart size={24} />
                    <span className="body-small">No Profit Motive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="donate-contact section-padding">
        <div className="container">
          <div className="donate-contact-content">
            <h3 className="heading-2">Questions About Donating?</h3>
            <p className="body-large">We're here to help and answer any questions you may have</p>
            <div className="contact-options">
              <div className="contact-option">
                <Mail size={28} />
                <p className="body-medium">donations@nfsf.org</p>
              </div>
              <div className="contact-option">
                <Phone size={28} />
                <p className="body-medium">+91 XXXX XXXXXX</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
