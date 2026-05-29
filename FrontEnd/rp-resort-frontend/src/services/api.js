// frontend/src/services/api.js
import axios from 'axios';

// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request Interceptor - Adds auth token to every request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`, config.data);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor - Handles errors globally
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
      
      // Handle 401 Unauthorized
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      // Throw readable error message
      throw {
        status: error.response.status,
        message: error.response.data?.message || 'Request failed',
        details: error.response.data
      };
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server:', error.request);
      throw {
        status: 0,
        message: 'Cannot connect to server. Is backend running?',
        details: null
      };
    } else {
      // Request setup error
      console.error('Request error:', error.message);
      throw {
        status: 0,
        message: error.message,
        details: null
      };
    }
  }
);

// ============ BOOKING APIs ============

/**
 * Create a new booking
 * @param {Object} bookingData - Must match backend BookingRequest DTO
 * @returns {Promise} - API response
 */
export const createBooking = async (bookingData) => {
  // Validate data before sending
  const validatedData = validateBookingData(bookingData);
  const response = await apiClient.post('/bookings', validatedData);
  return response.data;
};

/**
 * Get all bookings with optional filters
 * @param {Object} params - Query parameters
 * @returns {Promise} - List of bookings
 */
export const getAllBookings = async (params = {}) => {
  const response = await apiClient.get('/bookings', { params });
  return response.data;
};

/**
 * Get booking by ID
 * @param {number} id - Booking ID
 * @returns {Promise} - Booking details
 */
export const getBookingById = async (id) => {
  const response = await apiClient.get(`/bookings/${id}`);
  return response.data;
};

/**
 * Cancel a booking
 * @param {number} id - Booking ID
 * @returns {Promise} - Cancellation result
 */
export const cancelBooking = async (id) => {
  const response = await apiClient.delete(`/bookings/${id}`);
  return response.data;
};

// ============ ROOM APIs ============

/**
 * Get all rooms
 * @returns {Promise} - List of rooms
 */
export const getAllRooms = async () => {
  const response = await apiClient.get('/rooms');
  return response.data;
};

/**
 * Check room availability
 * @param {Object} params - { checkInDate, checkOutDate, roomId? }
 * @returns {Promise} - Available rooms
 */
export const checkAvailability = async (params) => {
  const response = await apiClient.get('/rooms/available', { params });
  return response.data;
};

/**
 * Get room by ID
 * @param {number} id - Room ID
 * @returns {Promise} - Room details
 */
export const getRoomById = async (id) => {
  const response = await apiClient.get(`/rooms/${id}`);
  return response.data;
};

// ============ GUEST APIs ============

/**
 * Register new guest
 * @param {Object} guestData - Guest information
 * @returns {Promise} - Created guest
 */
export const createGuest = async (guestData) => {
  const response = await apiClient.post('/guests', guestData);
  return response.data;
};

/**
 * Get all guests
 * @returns {Promise} - List of guests
 */
export const getAllGuests = async () => {
  const response = await apiClient.get('/guests');
  return response.data;
};

/**
 * Search guests by name or email
 * @param {string} query - Search term
 * @returns {Promise} - Matching guests
 */
export const searchGuests = async (query) => {
  const response = await apiClient.get('/guests/search', { params: { q: query } });
  return response.data;
};

// ============ BILLING APIs ============

/**
 * Generate bill for a booking
 * @param {number} bookingId - Booking ID
 * @param {Array} extraCharges - Additional charges
 * @returns {Promise} - Bill details
 */
export const generateBill = async (bookingId, extraCharges = []) => {
  const response = await apiClient.post('/bills', { bookingId, extraCharges });
  return response.data;
};

/**
 * Get bill by ID
 * @param {number} id - Bill ID
 * @returns {Promise} - Bill details
 */
export const getBillById = async (id) => {
  const response = await apiClient.get(`/bills/${id}`);
  return response.data;
};

/**
 * Process payment
 * @param {number} billId - Bill ID
 * @param {Object} paymentDetails - Payment information
 * @returns {Promise} - Payment result
 */
export const processPayment = async (billId, paymentDetails) => {
  const response = await apiClient.post(`/bills/${billId}/pay`, paymentDetails);
  return response.data;
};

// ============ HELPER FUNCTIONS ============

/**
 * Validate booking data before sending to backend
 * @param {Object} data - Raw booking data
 * @returns {Object} - Validated and formatted booking data
 * @throws {Error} - If validation fails
 */
function validateBookingData(data) {
  const errors = [];
  
  // 1. Validate roomId
  if (!data.roomId) {
    errors.push('Room ID is required');
  } else if (typeof data.roomId !== 'number' || data.roomId <= 0) {
    errors.push('Room ID must be a positive number');
  }
  
  // 2. Validate dates
  if (!data.checkInDate) {
    errors.push('Check-in date is required');
  }
  if (!data.checkOutDate) {
    errors.push('Check-out date is required');
  }
  
  // 3. Validate numberOfGuests
  if (!data.numberOfGuests) {
    errors.push('Number of guests is required');
  } else if (data.numberOfGuests < 1) {
    errors.push('At least 1 guest is required');
  }
  
  // 4. Validate guestName
  if (!data.guestName) {
    errors.push('Guest name is required');
  } else if (data.guestName.trim().length < 2) {
    errors.push('Guest name must be at least 2 characters');
  }
  
  // 5. Validate guestEmail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.guestEmail) {
    errors.push('Email is required');
  } else if (!emailRegex.test(data.guestEmail)) {
    errors.push('Invalid email format');
  }
  
  // 6. Validate guestPhone (exactly 10 digits)
  const phoneRegex = /^\d{10}$/;
  if (!data.guestPhone) {
    errors.push('Phone number is required');
  } else if (!phoneRegex.test(data.guestPhone)) {
    errors.push('Phone number must be exactly 10 digits');
  }
  
  // 7. Validate totalAmount
  if (data.totalAmount === undefined || data.totalAmount === null) {
    errors.push('Total amount is required');
  } else if (typeof data.totalAmount !== 'number' || data.totalAmount <= 0) {
    errors.push('Total amount must be a positive number');
  }
  
  // If any errors, throw them
  if (errors.length > 0) {
    throw {
      status: 400,
      message: 'Validation failed',
      details: errors
    };
  }
  
  // Return cleaned and formatted data
  return {
    roomId: Number(data.roomId),
    checkInDate: formatDate(data.checkInDate),
    checkOutDate: formatDate(data.checkOutDate),
    numberOfGuests: Number(data.numberOfGuests),
    guestName: data.guestName.trim(),
    guestEmail: data.guestEmail.trim().toLowerCase(),
    guestPhone: data.guestPhone.toString().replace(/\D/g, ''), // Keep only digits
    specialRequests: data.specialRequests?.trim() || null,
    totalAmount: Number(data.totalAmount)
  };
}

/**
 * Format date to YYYY-MM-DD
 * @param {string|Date} date - Input date
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
  if (!date) return null;
  
  let dateObj = date;
  if (typeof date === 'string') {
    // Handle ISO string like "2026-05-29T00:00:00.000Z"
    if (date.includes('T')) {
      return date.split('T')[0];
    }
    // Handle simple "2026-05-29"
    if (date.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return date;
    }
    dateObj = new Date(date);
  }
  
  // Format as YYYY-MM-DD
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calculate total amount based on room price and nights
 * @param {number} pricePerNight - Room price per night
 * @param {string|Date} checkIn - Check-in date
 * @param {string|Date} checkOut - Check-out date
 * @returns {number} - Total amount
 */
export const calculateTotalAmount = (pricePerNight, checkIn, checkOut) => {
  if (!pricePerNight || !checkIn || !checkOut) return 0;
  
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  
  return nights * Number(pricePerNight);
};

// Export all APIs as default object
export default {
  createBooking,
  getAllBookings,
  getBookingById,
  cancelBooking,
  getAllRooms,
  checkAvailability,
  getRoomById,
  createGuest,
  getAllGuests,
  searchGuests,
  generateBill,
  getBillById,
  processPayment,
  calculateTotalAmount
};