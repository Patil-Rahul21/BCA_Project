import React from 'react';
import { FaBed, FaBath, FaUsers, FaWifi, FaCoffee, FaTv, FaSnowflake, FaUtensils } from 'react-icons/fa';

function RoomCard({ room, onBook }) {
  // Convert amenities to array if it's a string
  const getAmenitiesArray = (amenities) => {
    if (!amenities) return [];
    if (Array.isArray(amenities)) return amenities;
    if (typeof amenities === 'string') {
      // Split the string by comma or space
      return amenities.split(',').map(item => item.trim().toLowerCase());
    }
    return [];
  };

  // Map amenity names to icons
  const getAmenityIcon = (amenity) => {
    const amenityMap = {
      'wifi': <FaWifi />,
      'tv': <FaTv />,
      'ac': <FaSnowflake />,
      'coffee': <FaCoffee />,
      'minibar': <FaUtensils />,
      'mini bar': <FaUtensils />,
      'jacuzzi': <FaUtensils />,
      'kitchen': <FaUtensils />
    };
    return amenityMap[amenity] || <FaUtensils />;
  };

  const amenitiesArray = getAmenitiesArray(room.amenities);
  const displayAmenities = amenitiesArray.slice(0, 4); // Show max 4 amenities

  // Format price to Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="room-card fade-in">
      <div className="room-image">
        <img 
          src={room.imageUrl || room.image || 'https://via.placeholder.com/350x250?text=Room'} 
          alt={room.roomNumber || room.name} 
        />
        <span className="room-price">{formatPrice(room.nightlyRate || room.price)}/night</span>
      </div>
      <div className="room-info">
        <h3>{room.roomType || room.name}</h3>
        <p className="room-number">Room {room.roomNumber}</p>
        <div className="room-details">
          <span><FaBed /> {room.capacity || 2} Guests</span>
          <span><FaBath /> {room.bathrooms || 1} Bath</span>
          <span><FaUsers /> Max {room.capacity || 2}</span>
        </div>
        <div className="room-amenities">
          {displayAmenities.map((amenity, index) => (
            <span key={index} className="amenity">
              {getAmenityIcon(amenity)} {amenity}
            </span>
          ))}
        </div>
        <p className="room-description">{room.description || 'Comfortable room with all amenities'}</p>
        <button className="book-btn" onClick={() => onBook(room)}>
          Book Now - {formatPrice(room.nightlyRate || room.price)}
        </button>
      </div>
    </div>
  );
}

export default RoomCard;