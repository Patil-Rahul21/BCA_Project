import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { FaHome, FaHotel, FaCalendarCheck, FaChartLine, FaSignInAlt, FaUserPlus, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <FaHotel className="logo-icon" />
          <span>RP Resort</span>
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              <FaHome /> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/rooms" className="nav-link">
              <FaHotel /> Rooms
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/bookings" className="nav-link">
              <FaCalendarCheck /> Bookings
            </Link>
          </li>
          {user && (
            <li className="nav-item">
              <Link to="/dashboard" className="nav-link">
                <FaChartLine /> Dashboard
              </Link>
            </li>
          )}
          {!user ? (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">
                  <FaSignInAlt /> Login
                </Link>
              </li>
              <li className="nav-item">
                <button className="nav-link register-btn" onClick={() => navigate('/login')}>
                  <FaUserPlus /> Register
                </button>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <button onClick={handleLogout} className="nav-link logout-btn">
                <FaSignOutAlt /> Logout ({user.name})
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;