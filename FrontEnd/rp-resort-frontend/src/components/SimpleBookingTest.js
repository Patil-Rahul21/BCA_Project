import React, { useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

function SimpleBookingTest() {
  const [bookingData, setBookingData] = useState({
    roomId: 1,
    checkInDate: '2026-05-20',
    checkOutDate: '2026-05-22',
    numberOfGuests: 2,
    guestName: 'Test User',
    guestEmail: 'test@example.com',
    guestPhone: '1234567890',
    specialRequests: '',
    totalAmount: 200
  });

  const testBooking = async () => {
    try {
      const response = await api.post('/bookings', bookingData);
      console.log('Success:', response.data);
      toast.success('Booking successful!');
    } catch (error) {
      console.error('Error:', error.response?.data);
      toast.error(JSON.stringify(error.response?.data, null, 2));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Test Booking API</h3>
      <button onClick={testBooking}>Test Booking</button>
      <pre>{JSON.stringify(bookingData, null, 2)}</pre>
    </div>
  );
}

export default SimpleBookingTest;