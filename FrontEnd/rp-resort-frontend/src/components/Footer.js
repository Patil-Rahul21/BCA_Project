import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>RP Resort</h3>
          <p>Experience luxury and comfort at its best. Book your dream vacation with us.</p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/rooms">Rooms</a></li>
            <li><a href="/bookings">Bookings</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <p><FaPhone /> +91 1234567890</p>
          <p><FaEnvelope /> info@rpresort.com</p>
          <p>123 Beach Road, Goa, India</p>
        </div>

        <div className="footer-section">
          <h3>Business Hours</h3>
          <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
          <p>Saturday - Sunday: 10:00 AM - 6:00 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 RP Resort. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;