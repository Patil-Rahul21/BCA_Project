package org.com.hms.backend2.service;

import org.com.hms.backend2.model.Booking;
import org.com.hms.backend2.model.Payment;
import org.com.hms.backend2.repository.BookingRepository;
import org.com.hms.backend2.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private BookingService bookingService;

    // Process payment for a booking
    @Transactional
    public Payment processPayment(Long bookingId, BigDecimal amount, String paymentMethod) {
        // Get booking using bookingService
        Booking booking = bookingService.getBookingEntityById(bookingId);

        if (booking == null) {
            throw new RuntimeException("Booking not found with id: " + bookingId);
        }

        // Create payment record
        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setTransactionId(UUID.randomUUID().toString());
        payment.setStatus("COMPLETED");

        return paymentRepository.save(payment);
    }

    // Get payment by ID
    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
    }

    // Get payment by transaction ID
    public Payment getPaymentByTransactionId(String transactionId) {
        return paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new RuntimeException("Payment not found with transaction ID: " + transactionId));
    }

    // Get all payments for a booking
    public List<Payment> getPaymentsByBookingId(Long bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }

    // Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}