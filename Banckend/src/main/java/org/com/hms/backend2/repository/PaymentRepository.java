package org.com.hms.backend2.repository;

import org.com.hms.backend2.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByBookingId(Long bookingId);

    // Add this method
    Optional<Payment> findByTransactionId(String transactionId);
}