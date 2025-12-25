import React from 'react';
import { Leaf, Sprout, Recycle, Users, TrendingUp, BookOpen, Droplet, Wind } from 'lucide-react';
import './OurWork.css';

const OurWork = () => {
  const workAreas = [
    {
      icon: <Leaf size={48} />,
      title: 'Environmental Protection',
      items: [
        'Climate change mitigation and carbon emission reduction',
        'Biodiversity conservation and ecosystem protection',
        'Afforestation and reforestation programs',
        'Renewable and eco-friendly energy promotion',
        'Wildlife habitat preservation'
      ]
    },
    {
      icon: <Recycle size={48} />,
      title: 'Plastic Reduction & Eco Awareness',
      items: [
        'Plastic usage reduction campaigns',
        'Community awareness and education programs',
        'Recycling infrastructure and circular economy initiatives',
        'Sustainable consumption behavior change',
        'Eco-friendly alternatives promotion'
      ]
    },
    {
      icon: <Users size={48} />,
      title: 'Farmer Empowerment',
      items: [
        'Climate-smart agriculture training',
        'Modern scientific farming techniques',
        'Productivity and yield improvement programs',
        'Income enhancement initiatives',
        'Access to agricultural technology and resources'
      ]
    },
    {
      icon: <Sprout size={48} />,
      title: 'Organic & Sustainable Farming',
      items: [
        'Organic and natural farming practices',
        'Soil health management and restoration',
        'Water conservation techniques',
        'Integrated pest management systems',
        'Climate-resilient crop varieties'
      ]
    },
    {
      icon: <BookOpen size={48} />,
      title: 'Rural Development & Capacity Building',
      items: [
        'Comprehensive training programs',
        'Field demonstrations and workshops',
        'Research and pilot project initiatives',
        'Skill development for rural youth',
        'Women empowerment in agriculture'
      ]
    },
    {
      icon: <TrendingUp size={48} />,
      title: 'Economic Well-being of Farmers',
      items: [
        'Market linkage development',
        'Value addition and processing support',
        'Technology access facilitation',
        'Cost reduction strategies',
        'Income diversification opportunities'
      ]
    },
    {
      icon: <Wind size={48} />,
      title: 'Climate Action & Resilience',
      items: [
        'Climate-resilient agriculture promotion',
        'Carbon sequestration initiatives',
        'Renewable energy adoption',
        'Weather forecasting and early warning systems',
        'Disaster preparedness training'
      ]
    }
  ];

  return (
    <div className="work-page">
      {/* Hero Section */}
      <section className="work-hero">
        <div className="work-hero-overlay"></div>
        <div className="container">
          <div className="work-hero-content">
            <h1 className="heading-1">Our Work</h1>
            <p className="body-large">
              Comprehensive initiatives addressing environmental protection, sustainable agriculture, and farmer welfare
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="work-intro section-padding">
        <div className="container">
          <div className="work-intro-content">
            <h2 className="heading-1">What We Do</h2>
            <p className="body-large">
              Our work spans seven interconnected focus areas, each designed to create lasting impact in the lives 
              of farmers and the health of our environment. Through scientific approaches, community engagement, 
              and sustainable practices, we're building a climate-resilient India.
            </p>
          </div>
        </div>
      </section>

      {/* Work Areas */}
      <section className="work-areas section-padding">
        <div className="container">
          {workAreas.map((area, index) => (
            <div key={index} className="work-area">
              <div className="work-area-header">
                <div className="work-area-icon">{area.icon}</div>
                <h3 className="heading-2">{area.title}</h3>
              </div>
              <ul className="work-area-list">
                {area.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="body-medium">
                    <span className="work-list-bullet"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stories */}
      <section className="impact-stories section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-1">Impact in Action</h2>
            <p className="body-large">
              Real stories of transformation from our field programs
            </p>
          </div>
          <div className="stories-grid">
            <div className="story-card">
              <div className="story-image">
                <img 
                  src="https://images.pexels.com/photos/169523/pexels-photo-169523.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Hands planting in soil" 
                />
              </div>
              <div className="story-content">
                <h4 className="heading-3">Soil Restoration Success</h4>
                <p className="body-medium">
                  Through organic practices and soil health management, farmers in 50+ villages have seen 
                  30% improvement in soil fertility and crop yields.
                </p>
              </div>
            </div>
            <div className="story-card">
              <div className="story-image">
                <img 
                  src="https://images.pexels.com/photos/35309373/pexels-photo-35309373.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Farmer working in field" 
                />
              </div>
              <div className="story-content">
                <h4 className="heading-3">Farmer Income Growth</h4>
                <p className="body-medium">
                  Climate-smart agriculture training and market linkages have helped increase farmer incomes 
                  by 40% while reducing input costs.
                </p>
              </div>
            </div>
            <div className="story-card">
              <div className="story-image">
                <img 
                  src="https://images.pexels.com/photos/348689/pexels-photo-348689.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Organic lettuce farming" 
                />
              </div>
              <div className="story-content">
                <h4 className="heading-3">Plastic-Free Villages</h4>
                <p className="body-medium">
                  Community-driven plastic reduction campaigns have successfully transformed 20+ villages into 
                  plastic-free zones with eco-friendly alternatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="approach-section section-padding">
        <div className="container">
          <div className="approach-content">
            <h2 className="heading-1">Our Approach</h2>
            <div className="approach-grid">
              <div className="approach-card">
                <div className="approach-number">1</div>
                <h4 className="heading-3">Community Partnership</h4>
                <p className="body-medium">
                  We work hand-in-hand with farming communities, respecting their knowledge while introducing 
                  scientific innovations.
                </p>
              </div>
              <div className="approach-card">
                <div className="approach-number">2</div>
                <h4 className="heading-3">Science-Based Solutions</h4>
                <p className="body-medium">
                  All our programs are grounded in research, data, and proven sustainable practices.
                </p>
              </div>
              <div className="approach-card">
                <div className="approach-number">3</div>
                <h4 className="heading-3">Long-term Impact</h4>
                <p className="body-medium">
                  We focus on creating sustainable systems that continue benefiting communities long after 
                  our direct involvement.
                </p>
              </div>
              <div className="approach-card">
                <div className="approach-number">4</div>
                <h4 className="heading-3">Holistic Integration</h4>
                <p className="body-medium">
                  Environmental protection and farmer welfare are interconnected - we address both simultaneously 
                  for maximum impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
