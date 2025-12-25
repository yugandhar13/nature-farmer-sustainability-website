import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import './Contact.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setSubmitStatus({ type: 'error', message: 'Please enter your name' });
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid email' });
      return false;
    }
    if (!formData.subject.trim()) {
      setSubmitStatus({ type: 'error', message: 'Please enter a subject' });
      return false;
    }
    if (!formData.message.trim()) {
      setSubmitStatus({ type: 'error', message: 'Please enter your message' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(`${API}/contact`, formData);
      if (response.data) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Thank you for contacting us! We\'ll get back to you soon.' 
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again or contact us directly.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="container">
          <div className="contact-hero-content">
            <h1 className="heading-1">Get in Touch</h1>
            <p className="body-large">
              We'd love to hear from you. Reach out for partnerships, volunteering, or any questions
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content-section section-padding">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="heading-2">Send Us a Message</h2>
              <p className="body-medium" style={{marginBottom: '24px'}}>
                Fill out the form below and we'll respond within 24-48 hours
              </p>

              {submitStatus && (
                <div className={`status-message ${submitStatus.type}`}>
                  {submitStatus.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Optional"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="form-input"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-cta" disabled={isSubmitting}>
                  <Send size={20} className="btn-icon" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="contact-info-container">
              <h2 className="heading-2">Contact Information</h2>
              <p className="body-medium" style={{marginBottom: '32px'}}>
                Reach out to us through any of these channels
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="info-icon">
                    <Mail size={28} />
                  </div>
                  <div className="info-content">
                    <h4 className="heading-3">Email</h4>
                    <p className="body-medium">info@nfsf.org</p>
                    <p className="body-small">donations@nfsf.org</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="info-icon">
                    <Phone size={28} />
                  </div>
                  <div className="info-content">
                    <h4 className="heading-3">Phone</h4>
                    <p className="body-medium">+91 XXXX XXXXXX</p>
                    <p className="body-small">Monday - Friday, 9 AM - 6 PM</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="info-icon">
                    <MapPin size={28} />
                  </div>
                  <div className="info-content">
                    <h4 className="heading-3">Location</h4>
                    <p className="body-medium">India</p>
                    <p className="body-small">Serving communities across the nation</p>
                  </div>
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="why-contact">
                <h3 className="heading-3">Why Reach Out?</h3>
                <ul className="why-list">
                  <li className="body-small">• Partnership opportunities</li>
                  <li className="body-small">• Volunteer with us</li>
                  <li className="body-small">• CSR collaboration</li>
                  <li className="body-small">• Donation inquiries</li>
                  <li className="body-small">• Program information</li>
                  <li className="body-small">• Media inquiries</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="map-section">
        <div className="map-placeholder">
          <MapPin size={48} />
          <p className="body-large">Working across India</p>
          <p className="body-medium">Reach communities in rural and agricultural regions nationwide</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
