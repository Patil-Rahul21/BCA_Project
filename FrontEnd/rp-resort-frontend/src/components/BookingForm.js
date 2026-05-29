// frontend/src/components/BookingForm.js
import React, { useState, useEffect } from 'react';
import { createBooking, getAllRooms, checkAvailability, calculateTotalAmount } from '../services/api';

const BookingForm = () => {
  // State for form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 1,
    specialRequests: ''
  });
  
  // State for room selection
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [availableRooms, setAvailableRooms] = useState([]);
  
  // State for dates
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Load rooms on component mount
  useEffect(() => {
    loadRooms();
  }, []);
  
  // Check availability when dates or room changes
  useEffect(() => {
    if (checkInDate && checkOutDate && selectedRoom) {
      checkRoomAvailability();
    }
  }, [checkInDate, checkOutDate, selectedRoom]);
  
  // Load all rooms
  const loadRooms = async () => {
    try {
      setLoading(true);
      const response = await getAllRooms();
      setRooms(response);
      setError('');
    } catch (err) {
      setError('Failed to load rooms. Please refresh the page.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  // Check room availability for selected dates
  const checkRoomAvailability = async () => {
    try {
      const params = {
        checkInDate: checkInDate,
        checkOutDate: checkOutDate
      };
      
      if (selectedRoom) {
        params.roomId = selectedRoom.id;
      }
      
      const available = await checkAvailability(params);
      setAvailableRooms(available);
    } catch (err) {
      console.error('Availability check failed:', err);
    }
  };
  
  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };
  
  // Handle room selection
  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    setError('');
  };
  
  // Calculate total price
  const getTotalPrice = () => {
    if (!selectedRoom || !checkInDate || !checkOutDate) return 0;
    return calculateTotalAmount(selectedRoom.price, checkInDate, checkOutDate);
  };
  
  // Validate form before submission
  const validateForm = () => {
    const errors = [];
    
    if (!selectedRoom) {
      errors.push('Please select a room');
    }
    if (!checkInDate) {
      errors.push('Please select check-in date');
    }
    if (!checkOutDate) {
      errors.push('Please select check-out date');
    }
    if (checkInDate && checkOutDate && new Date(checkInDate) >= new Date(checkOutDate)) {
      errors.push('Check-out date must be after check-in date');
    }
    if (!formData.name.trim()) {
      errors.push('Please enter guest name');
    }
    if (!formData.email.trim()) {
      errors.push('Please enter email');
    } else if (!formData.email.includes('@')) {
      errors.push('Please enter valid email');
    }
    if (!formData.phone.trim()) {
      errors.push('Please enter phone number');
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errors.push('Phone number must be 10 digits');
    }
    if (formData.guests < 1) {
      errors.push('At least 1 guest required');
    }
    
    if (errors.length > 0) {
      setError(errors.join('. '));
      return false;
    }
    return true;
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      // Clean phone number (keep only digits)
      const cleanPhone = formData.phone.replace(/\D/g, '');
      
      // Prepare booking data exactly matching backend DTO
      const bookingData = {
        roomId: selectedRoom.id,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        numberOfGuests: parseInt(formData.guests),
        guestName: formData.name.trim(),
        guestEmail: formData.email.trim().toLowerCase(),
        guestPhone: cleanPhone,
        specialRequests: formData.specialRequests.trim() || null,
        totalAmount: getTotalPrice()
      };
      
      console.log('📤 Submitting booking:', bookingData);
      
      // Send to backend
      const result = await createBooking(bookingData);
      
      console.log('✅ Booking successful:', result);
      setSuccess(`Booking confirmed! Booking ID: ${result.id || result.bookingId}`);
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        phone: '',
        guests: 1,
        specialRequests: ''
      });
      setSelectedRoom(null);
      setCheckInDate('');
      setCheckOutDate('');
      
    } catch (err) {
      console.error('❌ Booking failed:', err);
      
      // Display user-friendly error message
      if (err.details && Array.isArray(err.details)) {
        setError(err.details.join('. '));
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Booking failed. Please check your information and try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="booking-form-container">
      <h2>Book Your Stay at RP Resort</h2>
      
      {/* Error Message */}
      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {/* Success Message */}
      {success && (
        <div className="success-message">
          <strong>Success!</strong> {success}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          {/* Room Selection */}
          <div className="form-group">
            <label>Select Room *</label>
            <div className="room-list">
              {rooms.map(room => (
                <div 
                  key={room.id}
                  className={`room-card ${selectedRoom?.id === room.id ? 'selected' : ''}`}
                  onClick={() => handleRoomSelect(room)}
                >
                  <h4>{room.name || `Room ${room.roomNumber}`}</h4>
                  <p>Type: {room.type}</p>
                  <p>Price: ₹{room.price}/night</p>
                  <p>Status: {room.available ? 'Available' : 'Booked'}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Date Selection */}
          <div className="form-group">
            <label>Check-in Date *</label>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Check-out Date *</label>
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              min={checkInDate || new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          
          {/* Guest Information */}
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter guest name"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="guest@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number * (10 digits)</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="9876543210"
              maxLength="10"
              pattern="\d{10}"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Number of Guests *</label>
            <input
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleInputChange}
              min="1"
              max="10"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Special Requests (optional)</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleInputChange}
              placeholder="Any special requests?"
              rows="3"
            />
          </div>
          
          {/* Booking Summary */}
          {selectedRoom && checkInDate && checkOutDate && (
            <div className="booking-summary">
              <h3>Booking Summary</h3>
              <p><strong>Room:</strong> {selectedRoom.name || selectedRoom.type}</p>
              <p><strong>Room Number:</strong> {selectedRoom.roomNumber}</p>
              <p><strong>Price per night:</strong> ₹{selectedRoom.price}</p>
              <p><strong>Total Amount:</strong> ₹{getTotalPrice()}</p>
            </div>
          )}
          
          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading || !selectedRoom || !checkInDate || !checkOutDate}
            className="submit-btn"
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </form>
      
      <style jsx>{`
        .booking-form-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }
        
        h2 {
          text-align: center;
          color: #2c3e50;
          margin-bottom: 30px;
        }
        
        .error-message {
          background-color: #f8d7da;
          color: #721c24;
          padding: 12px;
          border-radius: 4px;
          margin-bottom: 20px;
          border: 1px solid #f5c6cb;
        }
        
        .success-message {
          background-color: #d4edda;
          color: #155724;
          padding: 12px;
          border-radius: 4px;
          margin-bottom: 20px;
          border: 1px solid #c3e6cb;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        label {
          display: block;
          margin-bottom: 8px;
          font-weight: bold;
          color: #333;
        }
        
        input, textarea, select {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 16px;
        }
        
        .room-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 15px;
          margin-top: 10px;
        }
        
        .room-card {
          border: 2px solid #ddd;
          border-radius: 8px;
          padding: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .room-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .room-card.selected {
          border-color: #007bff;
          background-color: #f0f8ff;
        }
        
        .room-card h4 {
          margin: 0 0 10px 0;
          color: #2c3e50;
        }
        
        .room-card p {
          margin: 5px 0;
          color: #666;
        }
        
        .booking-summary {
          background-color: #e8f4f8;
          padding: 15px;
          border-radius: 8px;
          margin: 20px 0;
        }
        
        .booking-summary h3 {
          margin-top: 0;
          color: #007bff;
        }
        
        .submit-btn {
          width: 100%;
          padding: 12px;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 18px;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        
        .submit-btn:hover:not(:disabled) {
          background-color: #0056b3;
        }
        
        .submit-btn:disabled {
          background-color: #ccc;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default BookingForm;