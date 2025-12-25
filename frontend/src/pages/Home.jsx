import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Recycle, Users, Leaf, ArrowRight, Heart, Shield, TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
  const coreAreas = [
    {
      icon: <Leaf size={40} />,
      title: 'Environmental Protection & Climate Action',
      description: 'Protecting biodiversity, reducing carbon emissions, and promoting afforestation for a sustainable future.'
    },
    {
      icon: <Sprout size={40} />,
      title: 'Sustainable & Organic Farming',
      description: 'Empowering farmers with organic practices, soil health management, and climate-resilient agriculture.'
    },
    {
      icon: <Recycle size={40} />,
      title: 'Plastic Reduction & Eco Practices',
      description: 'Reducing plastic waste, promoting recycling, and building awareness for sustainable consumption.'
    },
    {
      icon: <Users size={40} />,
      title: 'Farmer Empowerment & Livelihood Security',
      description: 'Improving farmer income through modern techniques, market linkages, and capacity building programs.'
    }
  ];

  const impactStats = [
    { number: '500+', label: 'Farmers Trained' },
    { number: '1000+', label: 'Acres Protected' },
    { number: '50+', label: 'Villages Reached' },
    { number: '100K+', label: 'Trees Planted' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title animate-fadeIn">
              Protecting Nature. Empowering Farmers. Sustaining the Future.
            </h1>
            <p className="hero-subtitle animate-fadeIn">
              <strong>Safe Nature, Strong Farmer</strong>
            </p>
            <p className="hero-description animate-fadeIn">
              We work at the intersection of environmental protection, sustainable agriculture, 
              and farmer welfare to build a climate-resilient India.
            </p>
            <div className="hero-buttons animate-fadeIn">
              <Link to="/donate" className="btn-cta">
                <Heart size={20} className="btn-icon" />
                Donate Now
              </Link>
              <Link to="/our-work" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Focus Areas */}
      <section className="core-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">Our Core Focus Areas</h2>
            <p className="body-large">Working towards a sustainable future through holistic initiatives</p>
          </div>
          <div className="core-grid">
            {coreAreas.map((area, index) => (
              <div key={index} className="network-card core-card">
                <div className="core-icon">{area.icon}</div>
                <h3 className="heading-3">{area.title}</h3>
                <p className="body-medium">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">How Your Support Makes a Difference</h2>
            <p className="body-large">
              Every contribution helps us create lasting impact in the lives of farmers and our environment
            </p>
          </div>
          <div className="impact-grid">
            {impactStats.map((stat, index) => (
              <div key={index} className="impact-card">
                <div className="impact-number">{stat.number}</div>
                <div className="impact-label">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="impact-outcomes">
            <div className="outcome-card">
              <TrendingUp className="outcome-icon" size={32} />
              <h4 className="heading-3">Improved Farmer Income</h4>
              <p className="body-medium">
                Helping farmers increase productivity and income through sustainable practices and market access
              </p>
            </div>
            <div className="outcome-card">
              <Sprout className="outcome-icon" size={32} />
              <h4 className="heading-3">Better Soil Health</h4>
              <p className="body-medium">
                Restoring soil fertility through organic farming and regenerative agriculture techniques
              </p>
            </div>
            <div className="outcome-card">
              <Leaf className="outcome-icon" size={32} />
              <h4 className="heading-3">Climate-Resilient Agriculture</h4>
              <p className="body-medium">
                Building farmers' capacity to adapt to climate change and reduce environmental impact
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section section-padding">
        <div className="container">
          <div className="trust-content">
            <div className="trust-text">
              <h2 className="heading-1">Built on Trust & Transparency</h2>
              <div className="trust-points">
                <div className="trust-point">
                  <Shield size={32} className="trust-icon" />
                  <div>
                    <h4 className="heading-3">Registered Non-Profit</h4>
                    <p className="body-medium">
                      Officially registered NGO committed to public benefit and social welfare
                    </p>
                  </div>
                </div>
                <div className="trust-point">
                  <Heart size={32} className="trust-icon" />
                  <div>
                    <h4 className="heading-3">No Profit Motive</h4>
                    <p className="body-medium">
                      100% of donations go towards our mission - nature protection and farmer empowerment
                    </p>
                  </div>
                </div>
                <div className="trust-point">
                  <Users size={32} className="trust-icon" />
                  <div>
                    <h4 className="heading-3">Transparent Operations</h4>
                    <p className="body-medium">
                      Clear reporting and accountability in all our programs and initiatives
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="btn-primary">
                Learn About Us <ArrowRight size={18} className="btn-icon" />
              </Link>
            </div>
            <div className="trust-image">
              <img 
                src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Hands holding soil" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-content">
            <h2 className="heading-1">Join Us in Making a Difference</h2>
            <p className="body-large">
              Your contribution sustains nature and the farmers who feed us
            </p>
            <Link to="/donate" className="btn-cta">
              Make an Impact Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
