// src/pages/Rooms.js
import React, { useState, useEffect } from 'react';
import { getAllRooms, createBooking } from '../services/api';

const Rooms = () => {
    const [rooms, setRooms] = useState([]);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showBookingForm, setShowBookingForm] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        guests: 1,
        specialRequests: ''
    });

    // Map room numbers to your Unsplash images
    const getRoomImage = (roomNumber, roomType) => {
        const imageMap = {
            // Room 301 - Executive Suite
            '301': '/images/rooms/luxury-suite.jpg',
            // Room 302 - Deluxe Room  
            '302': '/images/rooms/modern-room.jpg',
            // Room 303 - Standard Room
            '303': '/images/rooms/premium-room.jpg',
            // Room 304 - Presidential Suite
            '304': '/images/rooms/three-d-room.jpg',
            // Room 305 - Executive Room
            '305': '/images/rooms/wooden-table-room.jpg',
        };

        // Return mapped image or fallback based on room type
        if (imageMap[roomNumber]) return imageMap[roomNumber];

        // Fallback images by room type
        if (roomType === 'SUITE') return 'https://images.unsplash.com/photo-1631049035634-c04c637651b1?w=600';
        if (roomType === 'DELUXE') return 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600';
        if (roomType === 'PRESIDENTIAL') return 'https://plus.unsplash.com/premium_photo-1676968002767-1f6a09891350?w=600';

        // Default fallback
        return 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600';
    };

    useEffect(() => {
        loadRooms();
    }, []);

    const loadRooms = async () => {
        try {
            setLoading(true);
            const response = await getAllRooms();
            let roomsArray = Array.isArray(response) ? response : (response?.data || []);

            // Add image URLs to each room
            const normalizedRooms = roomsArray.map(room => ({
                ...room,
                price: room.price || room.pricePerNight || 350,
                type: room.type || room.roomType || 'Standard',
                imageUrl: getRoomImage(room.roomNumber, room.type),
                amenities: getRoomAmenities(room.type)
            }));

            setRooms(normalizedRooms);
        } catch (err) {
            console.error(err);
            // Demo rooms with your images
            setRooms([
                { id: 301, roomNumber: '301', type: 'SUITE', price: 350, available: true, name: 'Executive Suite', capacity: 2, imageUrl: '/images/rooms/luxury-suite.jpg' },
                { id: 302, roomNumber: '302', type: 'DELUXE', price: 250, available: true, name: 'Deluxe Ocean View', capacity: 2, imageUrl: '/images/rooms/modern-room.jpg' },
                { id: 303, roomNumber: '303', type: 'STANDARD', price: 150, available: true, name: 'Premium Standard', capacity: 2, imageUrl: '/images/rooms/premium-room.jpg' },
                { id: 304, roomNumber: '304', type: 'SUITE', price: 450, available: true, name: 'Presidential Suite', capacity: 4, imageUrl: '/images/rooms/three-d-room.jpg' },
                { id: 305, roomNumber: '305', type: 'DELUXE', price: 280, available: true, name: 'Wooden Executive', capacity: 3, imageUrl: '/images/rooms/room6.jpg' },
                { id: 102, roomNumber: '202', type: 'SIMPLE', price: 280, available: true, name: 'Executive Suite', capacity: 3, imageUrl: '/images/rooms/room7.jpg' },
                { id: 103, roomNumber: '103', type: 'STANDARD', price: 180, available: true, name: 'Premium Standard', capacity: 3, imageUrl: '/images/rooms/room9.jpg' },
                { id: 101, roomNumber: '101', type: 'DELUXE', price: 280, available: true, name: 'Executive Suite', capacity: 3, imageUrl: '/images/rooms/room-placeholder.jpg' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const getRoomAmenities = (type) => {
        if (type === 'SUITE') {
            return ['King Bed', 'Sea View', 'Jacuzzi', 'Mini Bar', 'Smart TV'];
        }
        if (type === 'DELUXE') {
            return ['Queen Bed', 'City View', 'Bathtub', 'Mini Bar', 'Work Desk'];
        }
        return ['Twin Beds', 'Garden View', 'Air Conditioning', 'WiFi'];
    };

    const getRoomPrice = (room) => room?.price || 350;

    const getNights = () => {
        if (!checkInDate || !checkOutDate) return 0;
        return Math.max(1, Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24)));
    };

    const getTotalPrice = () => {
        if (!selectedRoom || !checkInDate || !checkOutDate) return 0;
        return getRoomPrice(selectedRoom) * getNights();
    };

    const handleRoomSelect = (room) => {
        setSelectedRoom(room);
        setShowBookingForm(true);
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validatePhone = (phone) => phone.replace(/\D/g, '').length === 10;

    const handleBooking = async (e) => {
        e.preventDefault();
        setError('');

        if (!selectedRoom) { setError('Please select a room'); return; }
        if (!checkInDate || !checkOutDate) { setError('Please select dates'); return; }
        if (new Date(checkInDate) >= new Date(checkOutDate)) { setError('Check-out must be after check-in'); return; }
        if (!formData.name.trim()) { setError('Please enter name'); return; }
        if (!formData.email.includes('@')) { setError('Please enter valid email'); return; }
        if (!validatePhone(formData.phone)) { setError('Phone number must be 10 digits'); return; }

        setLoading(true);

        try {
            const cleanPhone = formData.phone.replace(/\D/g, '');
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

            const result = await createBooking(bookingData);
            alert(`✅ Booking Confirmed! ID: ${result.bookingId || result.id}`);

            setFormData({ name: '', email: '', phone: '', guests: 1, specialRequests: '' });
            setSelectedRoom(null);
            setShowBookingForm(false);
            setCheckInDate('');
            setCheckOutDate('');
        } catch (err) {
            setError(err.message || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    if (loading && rooms.length === 0) {
        return <div className="loading">Loading luxury rooms...</div>;
    }

    return (
        <div className="rooms-container">
            <div className="hero-section">
                <h1>Luxury Rooms at RP Resort</h1>
                <p>Experience comfort, elegance, and breathtaking views</p>
            </div>

            {error && <div className="error-message">❌ {error}</div>}

            <div className="room-list">
                {rooms.map(room => (
                    <div
                        key={room.id}
                        className={`room-card ${selectedRoom?.id === room.id ? 'selected' : ''}`}
                        onClick={() => handleRoomSelect(room)}
                    >
                        <div className="room-image">
                            <img
                                src={room.imageUrl}
                                alt={room.name || `Room ${room.roomNumber}`}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600';
                                    e.target.src = 'https://unsplash.com/photos/3d-render-of-luxury-hotel-room-with-double-bed-gTA4bkiD2Xw';
                                    e.target.src = 'https://unsplash.com/photos/black-and-white-bed-near-brown-wooden-table-T5pL6ciEn-I';
                                    e.target.src = 'https://images.unsplash.com/photo-1631049035634-c04c637651b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-';
                                }}
                            />
                            <div className="room-type-badge">{room.type || 'Standard'}</div>
                            <div className="room-price-badge">₹{getRoomPrice(room)}<span>/night</span></div>
                        </div>
                        <div className="room-info">
                            <h3>{room.name || `Room ${room.roomNumber}`}</h3>
                            <p className="room-number">🔑 Room No: {room.roomNumber || room.id}</p>
                            <div className="room-amenities">
                                {(room.amenities || getRoomAmenities(room.type)).map((item, idx) => (
                                    <span key={idx} className="amenity">✓ {item}</span>
                                ))}
                            </div>
                            <div className="room-footer">
                                <div className="room-capacity">👥 Max {room.capacity || 2} guests</div>
                                <div className={`room-status ${room.available ? 'available' : 'booked'}`}>
                                    {room.available ? '✅ Available' : '🔴 Booked'}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showBookingForm && selectedRoom && (
                <div className="booking-section">
                    <div className="booking-header">
                        <h2>Book {selectedRoom.name || `Room ${selectedRoom.roomNumber}`}</h2>
                        <button className="close-btn" onClick={() => setShowBookingForm(false)}>✕</button>
                    </div>

                    <form onSubmit={handleBooking} className="booking-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>📅 Check-in Date *</label>
                                <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} min={new Date().toISOString().split('T')[0]} required />
                            </div>
                            <div className="form-group">
                                <label>📅 Check-out Date *</label>
                                <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} min={checkInDate} required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>👤 Full Name *</label>
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter full name" required />
                            </div>
                            <div className="form-group">
                                <label>📧 Email *</label>
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="guest@example.com" required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>📞 Phone Number * (10 digits)</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="9876543210" maxLength="10" onKeyPress={(e) => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }} required />
                            </div>
                            <div className="form-group">
                                <label>👥 Number of Guests *</label>
                                <input type="number" name="guests" value={formData.guests} onChange={handleInputChange} min="1" max={selectedRoom?.capacity || 10} required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>💬 Special Requests</label>
                            <textarea name="specialRequests" value={formData.specialRequests} onChange={handleInputChange} placeholder="Any special requests?" rows="3" />
                        </div>

                        <div className="booking-summary">
                            <h3>📋 Booking Summary</h3>
                            <div className="summary-content">
                                <div className="summary-row"><span>Room:</span><strong>{selectedRoom.name || selectedRoom.type} - Room {selectedRoom.roomNumber}</strong></div>
                                <div className="summary-row"><span>Price per night:</span><strong>₹{getRoomPrice(selectedRoom)}</strong></div>
                                <div className="summary-row"><span>Number of nights:</span><strong>{getNights()}</strong></div>
                                <div className="summary-row total"><span>Total Amount:</span><strong>₹{getTotalPrice()}</strong></div>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="book-btn">{loading ? '⏳ Processing...' : '✅ Confirm Booking'}</button>
                    </form>
                </div>
            )}

            <style>{`
                .rooms-container { max-width: 1400px; margin: 0 auto; padding: 20px; font-family: 'Segoe UI', sans-serif; background: #f0f2f5; min-height: 100vh; }
                .hero-section { text-align: center; padding: 50px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 20px; margin-bottom: 40px; color: white; }
                .hero-section h1 { font-size: 42px; margin-bottom: 15px; }
                .hero-section p { font-size: 18px; opacity: 0.9; }
                .error-message { background: #f8d7da; color: #721c24; padding: 15px; border-radius: 10px; margin-bottom: 20px; text-align: center; }
                .room-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: 30px; }
                .room-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease; }
                .room-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
                .room-card.selected { border: 3px solid #007bff; }
                .room-image { position: relative; height: 260px; overflow: hidden; }
                .room-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
                .room-card:hover .room-image img { transform: scale(1.05); }
                .room-type-badge { position: absolute; top: 15px; left: 15px; background: rgba(0,0,0,0.7); color: gold; padding: 5px 15px; border-radius: 25px; font-size: 12px; font-weight: bold; }
                .room-price-badge { position: absolute; bottom: 15px; right: 15px; background: rgba(0,0,0,0.8); color: #ff6b35; padding: 8px 15px; border-radius: 25px; font-size: 20px; font-weight: bold; }
                .room-price-badge span { font-size: 12px; color: #ccc; }
                .room-info { padding: 20px; }
                .room-info h3 { font-size: 22px; color: #2c3e50; margin-bottom: 5px; }
                .room-number { color: #7f8c8d; font-size: 14px; margin-bottom: 15px; }
                .room-amenities { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
                .amenity { background: #e8f4f8; color: #007bff; padding: 4px 10px; border-radius: 20px; font-size: 11px; }
                .room-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid #eee; }
                .room-capacity { color: #666; font-size: 14px; }
                .room-status.available { color: #28a745; font-weight: bold; }
                .room-status.booked { color: #dc3545; font-weight: bold; }
                .booking-section { margin-top: 50px; background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); animation: slideUp 0.5s ease; }
                @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
                .booking-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 2px solid #007bff; }
                .booking-header h2 { color: #2c3e50; }
                .close-btn { background: #dc3545; color: white; border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 18px; }
                .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
                .form-group { margin-bottom: 20px; }
                .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #333; }
                .form-group input, .form-group textarea { width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 14px; }
                .form-group input:focus, .form-group textarea:focus { outline: none; border-color: #007bff; }
                .booking-summary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 15px; margin: 20px 0; }
                .booking-summary h3 { margin-bottom: 15px; }
                .summary-content { display: flex; flex-direction: column; gap: 10px; }
                .summary-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.2); }
                .summary-row.total { border-bottom: none; margin-top: 10px; padding-top: 10px; font-size: 18px; border-top: 2px solid rgba(255,255,255,0.3); }
                .book-btn { width: 100%; padding: 15px; background: #007bff; color: white; border: none; border-radius: 10px; font-size: 18px; font-weight: bold; cursor: pointer; }
                .book-btn:hover:not(:disabled) { background: #0056b3; transform: translateY(-2px); }
                .book-btn:disabled { background: #ccc; cursor: not-allowed; }
                .loading { text-align: center; padding: 50px; font-size: 20px; color: #666; }
                @media (max-width: 768px) { .room-list { grid-template-columns: 1fr; } .form-row { grid-template-columns: 1fr; gap: 0; } .hero-section h1 { font-size: 28px; } }
            `}</style>
        </div>
    );
};

export default Rooms;