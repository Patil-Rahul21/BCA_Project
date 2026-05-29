import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/bookings');
      console.log('Bookings from backend:', response.data);
      setBookings(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Failed to load bookings. Please make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED': return '#28a745';
      case 'PENDING': return '#ffc107';
      case 'CANCELLED': return '#dc3545';
      case 'CHECKED_IN': return '#17a2b8';
      case 'CHECKED_OUT': return '#6c757d';
      default: return '#007bff';
    }
  };

  if (loading) {
    return (
      <div className="bookings-container">
        <div className="loading">Loading your bookings...</div>
      </div>
    );
  }

  return (
    <div className="bookings-container">
      <h2>My Bookings</h2>

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>📅 No bookings found.</p>
          <a href="/rooms">Book a room now</a>
        </div>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Room</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Nights</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.bookingId}>
                <td>#{booking.bookingId}</td>
                <td>Room {booking.roomId || 'N/A'}</td>
                <td>{booking.checkInDate || 'N/A'}</td>
                <td>{booking.checkOutDate || 'N/A'}</td>
                <td>{booking.numberOfNights || '1'}</td>
                <td>₹{booking.totalAmount}</td>
                <td>
                  <span style={{
                    color: getStatusColor(booking.status),
                    fontWeight: 'bold'
                  }}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <style>{`
                .bookings-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px;
                    font-family: Arial, sans-serif;
                }
                
                h2 {
                    color: #2c3e50;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #007bff;
                    padding-bottom: 10px;
                }
                
                .bookings-table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .bookings-table th,
                .bookings-table td {
                    padding: 12px 15px;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                
                .bookings-table th {
                    background: #2c3e50;
                    color: white;
                    font-weight: 600;
                }
                
                .bookings-table tr:hover {
                    background: #f5f5f5;
                }
                
                .no-bookings {
                    text-align: center;
                    padding: 50px;
                    background: #f9f9f9;
                    border-radius: 8px;
                }
                
                .no-bookings a {
                    color: #007bff;
                    text-decoration: none;
                    font-weight: bold;
                }
                
                .no-bookings a:hover {
                    text-decoration: underline;
                }
                
                .loading {
                    text-align: center;
                    padding: 50px;
                    color: #666;
                }
                
                .error-message {
                    background: #f8d7da;
                    color: #721c24;
                    padding: 12px;
                    border-radius: 4px;
                    margin-bottom: 20px;
                    border: 1px solid #f5c6cb;
                }
            `}</style>
    </div>
  );
};

export default Bookings;