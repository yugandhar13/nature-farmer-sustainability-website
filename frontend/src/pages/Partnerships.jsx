import React from 'react';
import { Building2, Handshake, Briefcase, GraduationCap, Globe2 } from 'lucide-react';
import './Partnerships.css';

const Partnerships = () => {
  const partnerCategories = [
    {
      icon: <Building2 size={40} />,
      title: 'Government Bodies',
      description: 'Collaborating with government agencies for policy implementation and rural development',
      examples: [
        'Ministry of Agriculture & Farmers Welfare',
        'Ministry of Environment, Forest and Climate Change',
        'State Agricultural Departments',
        'Rural Development Authorities',
        'National Institution for Transforming India (NITI Aayog)'
      ]
    },
    {
      icon: <Briefcase size={40} />,
      title: 'Corporate CSR Partners',
      description: 'Working with corporate organizations committed to environmental and social responsibility',
      examples: [
        'Agricultural Technology Companies',
        'Sustainable Food & Beverage Brands',
        'Green Energy Organizations',
        'Organic Product Manufacturers',
        'Environmental Services Companies'
      ]
    },
    {
      icon: <GraduationCap size={40} />,
      title: 'Educational & Research Institutions',
      description: 'Partnering with academic institutions for research, training, and knowledge exchange',
      examples: [
        'Agricultural Universities',
        'Environmental Research Centers',
        'Krishi Vigyan Kendras (Farm Science Centers)',
        'Indian Council of Agricultural Research',
        'Climate Change Research Institutes'
      ]
    },
    {
      icon: <Handshake size={40} />,
      title: 'NGOs & Community Organizations',
      description: 'Collaborating with grassroots organizations for community-level implementation',
      examples: [
        'Environmental Conservation NGOs',
        'Farmer Welfare Organizations',
        'Rural Development NGOs',
        'Women Empowerment Groups',
        'Youth Environmental Networks'
      ]
    },
    {
      icon: <Globe2 size={40} />,
      title: 'International Organizations',
      description: 'Global partnerships for knowledge sharing and sustainable development goals',
      examples: [
        'UN Environment Programme',
        'Food and Agriculture Organization (FAO)',
        'International Fund for Agricultural Development',
        'Global Climate Action Networks',
        'Sustainable Development Goals Initiatives'
      ]
    }
  ];

  const collaborationAreas = [
    {
      title: 'Environmental Protection',
      description: 'Joint initiatives for biodiversity conservation, afforestation, and climate action'
    },
    {
      title: 'Farmer Welfare Programs',
      description: 'Collaborative training, capacity building, and livelihood enhancement projects'
    },
    {
      title: 'Sustainable Agriculture',
      description: 'Research and implementation of organic farming and climate-smart practices'
    },
    {
      title: 'Technology Transfer',
      description: 'Bringing innovative agricultural technologies to farming communities'
    },
    {
      title: 'Policy Advocacy',
      description: 'Working together for farmer-friendly and environment-friendly policies'
    },
    {
      title: 'Resource Mobilization',
      description: 'Pooling resources for maximum impact in our target communities'
    }
  ];

  return (
    <div className="partnerships-page">
      {/* Hero Section */}
      <section className="partnerships-hero">
        <div className="partnerships-hero-overlay"></div>
        <div className="container">
          <div className="partnerships-hero-content">
            <h1 className="heading-1">Partnerships & Collaboration</h1>
            <p className="body-large">
              Building a sustainable future together through strategic partnerships and collective action
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="partnerships-intro section-padding">
        <div className="container">
          <div className="partnerships-intro-content">
            <h2 className="heading-1">Stronger Together</h2>
            <p className="body-large">
              We believe in the power of collaboration. By partnering with government bodies, corporate organizations, 
              educational institutions, NGOs, and international agencies, we multiply our impact and create lasting 
              change in environmental protection and farmer welfare.
            </p>
            <p className="body-medium">
              Our partnerships are built on shared values, mutual respect, and a common commitment to sustainability, 
              climate action, and rural prosperity.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="partner-categories section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">Our Partner Ecosystem</h2>
            <p className="body-large">
              Diverse partnerships driving comprehensive solutions
            </p>
          </div>
          <div className="categories-grid">
            {partnerCategories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="heading-3">{category.title}</h3>
                <p className="body-medium category-description">{category.description}</p>
                <div className="category-examples">
                  <h4 className="body-small" style={{fontWeight: 600, marginBottom: '12px'}}>Example Partners:</h4>
                  <ul className="examples-list">
                    {category.examples.map((example, exIndex) => (
                      <li key={exIndex} className="body-small">{example}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Areas */}
      <section className="collaboration-areas section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">Areas of Collaboration</h2>
            <p className="body-large">
              How we work together to create impact
            </p>
          </div>
          <div className="collaboration-grid">
            {collaborationAreas.map((area, index) => (
              <div key={index} className="collaboration-card">
                <div className="collaboration-bullet"></div>
                <h4 className="heading-3">{area.title}</h4>
                <p className="body-medium">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="partner-cta section-padding">
        <div className="container">
          <div className="partner-cta-content">
            <h2 className="heading-1">Partner With Us</h2>
            <p className="body-large">
              Are you an organization committed to environmental sustainability and farmer welfare? 
              We welcome partnerships that align with our mission and values.
            </p>
            <div className="partner-benefits">
              <div className="benefit-item">
                <h4 className="heading-3">For Government Bodies</h4>
                <p className="body-medium">
                  Effective on-ground implementation, community reach, and grassroots impact
                </p>
              </div>
              <div className="benefit-item">
                <h4 className="heading-3">For Corporate Partners</h4>
                <p className="body-medium">
                  Meaningful CSR impact, transparent reporting, and alignment with SDGs
                </p>
              </div>
              <div className="benefit-item">
                <h4 className="heading-3">For Research Institutions</h4>
                <p className="body-medium">
                  Real-world application, field testing, and community-driven innovation
                </p>
              </div>
            </div>
            <div className="partner-cta-buttons">
              <a href="/contact" className="btn-primary">Get in Touch</a>
              <a href="/our-work" className="btn-secondary">Learn About Our Work</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
