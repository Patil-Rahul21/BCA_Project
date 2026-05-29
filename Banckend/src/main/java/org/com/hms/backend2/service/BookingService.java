package org.com.hms.backend2.service;

import org.com.hms.backend2.dto.request.BookingRequest;
import org.com.hms.backend2.dto.response.BookingResponse;
import org.com.hms.backend2.model.Booking;
import org.com.hms.backend2.model.Guest;
import org.com.hms.backend2.model.Room;
import org.com.hms.backend2.model.enums.BookingStatus;
import org.com.hms.backend2.model.enums.RoomStatus;
import org.com.hms.backend2.exception.BookingConflictException;
import org.com.hms.backend2.repository.BookingRepository;
import org.com.hms.backend2.repository.GuestRepository;
import org.com.hms.backend2.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private GuestRepository guestRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {

        // Find or create guest
        Guest guest = guestRepository.findByEmail(request.getGuestEmail())
                .orElseGet(() -> {
                    Guest newGuest = new Guest();
                    newGuest.setFullName(request.getGuestName());
                    newGuest.setEmail(request.getGuestEmail());
                    newGuest.setPhoneNumber(request.getGuestPhone());
                    return guestRepository.save(newGuest);
                });

        // Get room by ID
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        // Check room availability
        if (room.getStatus() != RoomStatus.AVAILABLE) {
            throw new BookingConflictException("Room is not available");
        }

        // Check if room is already booked for the date range
        boolean isAvailable = checkRoomAvailability(room.getId(), request.getCheckInDate(), request.getCheckOutDate());
        if (!isAvailable) {
            throw new BookingConflictException("Room is already booked for selected dates");
        }

        // Calculate number of nights
        long nights = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());

        // Create new booking
        Booking booking = new Booking();
        booking.setGuest(guest);
        booking.setRoom(room);
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setNumberOfGuests(request.getNumberOfGuests());
        booking.setSpecialRequests(request.getSpecialRequests());
        booking.setTotalAmount(request.getTotalAmount());
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setNumberOfNights((int) nights);

        // Update room status to BOOKED
        room.setStatus(RoomStatus.BOOKED);
        roomRepository.save(room);

        // Save booking
        Booking savedBooking = bookingRepository.save(booking);

        // Return response
        BookingResponse response = new BookingResponse();
        response.setBookingId(savedBooking.getId());
        response.setStatus("CONFIRMED");
        response.setMessage("Booking confirmed successfully");
        response.setTotalAmount(savedBooking.getTotalAmount());

        return response;
    }

    private boolean checkRoomAvailability(Long roomId, LocalDate checkIn, LocalDate checkOut) {
        List<Booking> existingBookings = bookingRepository.findByRoomIdAndDateRange(roomId, checkIn, checkOut);
        return existingBookings.isEmpty();
    }

    // Get booking by ID and return Response DTO
    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        BookingResponse response = new BookingResponse();
        response.setBookingId(booking.getId());
        response.setStatus(booking.getStatus().toString());
        response.setTotalAmount(booking.getTotalAmount());
        response.setMessage("Booking found");
        return response;
    }

    // Get booking entity by ID (for internal use)
    public Booking getBookingEntityById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
    }

    // Cancel booking
    @Transactional
    public void cancelBooking(Long id) {
        Booking booking = getBookingEntityById(id);
        booking.setStatus(BookingStatus.CANCELLED);

        // Make room available again
        Room room = booking.getRoom();
        room.setStatus(RoomStatus.AVAILABLE);
        roomRepository.save(room);

        bookingRepository.save(booking);
    }

    // ========== NEW METHODS FOR GET ALL BOOKINGS ==========

    // Get all bookings
    public List<BookingResponse> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAll();
        return bookings.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    // Helper method to convert Booking to BookingResponse
    private BookingResponse convertToResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setBookingId(booking.getId());
        response.setStatus(booking.getStatus().toString());
        response.setTotalAmount(booking.getTotalAmount());
        response.setMessage("Booking found");
        return response;
    }
}