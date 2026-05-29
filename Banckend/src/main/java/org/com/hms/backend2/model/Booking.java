package org.com.hms.backend2.model;

import org.com.hms.backend2.model.enums.BookingStatus;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "guest_id", nullable = false)
    private Guest guest;

    @ManyToOne
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    @Column(name = "check_in_date")
    private LocalDate checkInDate;

    @Column(name = "check_out_date")
    private LocalDate checkOutDate;

    @Column(name = "number_of_guests")
    private Integer numberOfGuests;

    @Column(name = "special_requests", length = 500)
    private String specialRequests;

    @Column(name = "total_amount", nullable = false)
    private BigDecimal totalAmount;

    @Column(name = "number_of_nights")
    private Integer numberOfNights;

    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    // ADD THIS FIELD - matches your database
    @Column(name = "booking_date")
    private LocalDateTime bookingDate;

    // Constructors
    public Booking() {
        this.bookingDate = LocalDateTime.now(); // Auto-set booking date
    }

    // Getters
    public Long getId() { return id; }
    public Guest getGuest() { return guest; }
    public Room getRoom() { return room; }
    public LocalDate getCheckInDate() { return checkInDate; }
    public LocalDate getCheckOutDate() { return checkOutDate; }
    public Integer getNumberOfGuests() { return numberOfGuests; }
    public String getSpecialRequests() { return specialRequests; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public Integer getNumberOfNights() { return numberOfNights; }
    public BookingStatus getStatus() { return status; }
    public LocalDateTime getBookingDate() { return bookingDate; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setGuest(Guest guest) { this.guest = guest; }
    public void setRoom(Room room) { this.room = room; }
    public void setCheckInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; }
    public void setCheckOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; }
    public void setNumberOfGuests(Integer numberOfGuests) { this.numberOfGuests = numberOfGuests; }
    public void setSpecialRequests(String specialRequests) { this.specialRequests = specialRequests; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
    public void setNumberOfNights(Integer numberOfNights) { this.numberOfNights = numberOfNights; }
    public void setStatus(BookingStatus status) { this.status = status; }
    public void setBookingDate(LocalDateTime bookingDate) { this.bookingDate = bookingDate; }
}