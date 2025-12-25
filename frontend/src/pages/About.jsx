import React from 'react';
import { Target, Heart, Globe, Users } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container">
          <div className="about-hero-content">
            <h1 className="heading-1">About Us</h1>
            <p className="body-large">
              Building a sustainable India through the harmony of nature and farming
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section section-padding">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="heading-1">Our Story</h2>
              <p className="body-large">
                Nature and Farmer Sustainability Trust was born from a deep understanding of the inseparable bond 
                between our environment and the farmers who nurture it.
              </p>
              <p className="body-medium">
                India's farmers are the backbone of our nation, yet they face mounting challenges - climate change, 
                soil degradation, plastic pollution, and economic uncertainty. Simultaneously, our natural ecosystems 
                are under severe stress.
              </p>
              <p className="body-medium">
                We believe that the solution lies in bringing these two critical elements together. When nature thrives, 
                farmers prosper. When farmers adopt sustainable practices, nature flourishes. This symbiotic relationship 
                is at the heart of everything we do.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.pexels.com/photos/708798/pexels-photo-708798.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Farmer with cattle in field" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section section-padding">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">
                <Target size={48} />
              </div>
              <h3 className="heading-2">Our Mission</h3>
              <p className="body-medium">
                To protect and restore our natural environment while empowering farmers with sustainable, 
                climate-smart agricultural practices that ensure their economic well-being and food security for all.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">
                <Globe size={48} />
              </div>
              <h3 className="heading-2">Our Vision</h3>
              <p className="body-medium">
                A climate-resilient India where nature and agriculture coexist in harmony, farmers thrive with dignity, 
                and sustainable practices become the foundation of our collective future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">Our Core Values</h2>
            <p className="body-large">
              The principles that guide our work and define who we are
            </p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <Heart className="value-icon" size={36} />
              <h4 className="heading-3">Compassion</h4>
              <p className="body-medium">
                Deep empathy for farmers' struggles and nature's fragility drives our every action
              </p>
            </div>
            <div className="value-card">
              <Users className="value-icon" size={36} />
              <h4 className="heading-3">Community First</h4>
              <p className="body-medium">
                Working hand-in-hand with farming communities to co-create sustainable solutions
              </p>
            </div>
            <div className="value-card">
              <Target className="value-icon" size={36} />
              <h4 className="heading-3">Impact Over Intent</h4>
              <p className="body-medium">
                Measuring success through tangible improvements in lives and ecosystems
              </p>
            </div>
            <div className="value-card">
              <Globe className="value-icon" size={36} />
              <h4 className="heading-3">Sustainability</h4>
              <p className="body-medium">
                Long-term thinking that balances present needs with future generations' rights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Connection Section */}
      <section className="connection-section section-padding">
        <div className="container">
          <div className="connection-content">
            <h2 className="heading-1">The Connection Between Nature, Farmers & Society</h2>
            <div className="connection-flow">
              <div className="connection-item">
                <div className="connection-number">1</div>
                <h4 className="heading-3">Healthy Soil</h4>
                <p className="body-medium">
                  The foundation of life - rich, organic soil stores carbon, retains water, and nurtures crops
                </p>
              </div>
              <div className="connection-arrow">→</div>
              <div className="connection-item">
                <div className="connection-number">2</div>
                <h4 className="heading-3">Thriving Farmers</h4>
                <p className="body-medium">
                  Sustainable practices improve yields, reduce costs, and ensure stable income for farming families
                </p>
              </div>
              <div className="connection-arrow">→</div>
              <div className="connection-item">
                <div className="connection-number">3</div>
                <h4 className="heading-3">Nutritious Food</h4>
                <p className="body-medium">
                  Organic, chemical-free produce nourishes communities and builds a healthier society
                </p>
              </div>
              <div className="connection-arrow">→</div>
              <div className="connection-item">
                <div className="connection-number">4</div>
                <h4 className="heading-3">Sustainable Future</h4>
                <p className="body-medium">
                  Climate resilience and environmental protection ensure prosperity for generations to come
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="about-trust-section section-padding">
        <div className="container">
          <div className="about-trust-content">
            <h2 className="heading-1">Ethical. Transparent. Public-Focused.</h2>
            <p className="body-large">
              Nature and Farmer Sustainability Trust is a registered non-profit organization dedicated entirely 
              to public benefit and social welfare.
            </p>
            <div className="trust-badges">
              <div className="trust-badge">
                <strong>Non-Profit Organization</strong>
                <p>Officially registered NGO committed to public welfare</p>
              </div>
              <div className="trust-badge">
                <strong>No Profit Motive</strong>
                <p>Every rupee goes directly to our mission and beneficiaries</p>
              </div>
              <div className="trust-badge">
                <strong>Transparent Operations</strong>
                <p>Open reporting and accountability in all our programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
