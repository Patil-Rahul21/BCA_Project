package org.com.hms.backend2.dto.response;

import java.math.BigDecimal;

public class BookingResponse {
    private Long bookingId;
    private String status;
    private String message;
    private BigDecimal totalAmount;

    // Constructors
    public BookingResponse() {}

    // Getters
    public Long getBookingId() { return bookingId; }
    public String getStatus() { return status; }
    public String getMessage() { return message; }
    public BigDecimal getTotalAmount() { return totalAmount; }

    // Setters
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    public void setStatus(String status) { this.status = status; }
    public void setMessage(String message) { this.message = message; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
}