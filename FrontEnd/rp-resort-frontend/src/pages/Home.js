import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSwimmingPool, FaSpa, FaUtensils, FaDumbbell } from 'react-icons/fa';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: <FaSwimmingPool />, title: 'Infinity Pool', description: 'Stunning ocean view pool' },
    { icon: <FaSpa />, title: 'Luxury Spa', description: 'Rejuvenating treatments' },
    { icon: <FaUtensils />, title: 'Fine Dining', description: 'World-class cuisine' },
    { icon: <FaDumbbell />, title: 'Fitness Center', description: 'Modern equipment' }
  ];

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to RP Resort</h1>
          <p>Experience luxury, comfort, and unforgettable memories</p>
          <button onClick={() => navigate('/rooms')} className="cta-button">
            Book Your Stay Now
          </button>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section">
        <div className="about-content">
          <h2>About RP Resort</h2>
          <p>
            Nestled in the heart of paradise, RP Resort offers a perfect blend of luxury 
            and comfort. With stunning ocean views, world-class amenities, and exceptional 
            service, we ensure your stay is nothing short of extraordinary.
          </p>
          <p>
            Our 5-star resort features elegant rooms, gourmet dining, and a range of 
            activities for all ages. Whether you're planning a romantic getaway, family 
            vacation, or business trip, RP Resort is your ideal destination.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;