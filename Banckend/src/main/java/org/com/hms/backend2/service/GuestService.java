package org.com.hms.backend2.service;

import org.com.hms.backend2.model.Guest;
import org.com.hms.backend2.repository.GuestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class GuestService {

    @Autowired
    private GuestRepository guestRepository;

    // Get all guests
    public List<Guest> getAllGuests() {
        return guestRepository.findAll();
    }

    // Get guest by ID
    public Guest getGuestById(Long id) {
        Optional<Guest> guest = guestRepository.findById(id);
        return guest.orElseThrow(() -> new RuntimeException("Guest not found with id: " + id));
    }

    // Get guest by email
    public Guest getGuestByEmail(String email) {
        Optional<Guest> guest = guestRepository.findByEmail(email);
        return guest.orElse(null);
    }

    // Create new guest
    public Guest createGuest(Guest guest) {
        return guestRepository.save(guest);
    }

    // Update guest
    public Guest updateGuest(Long id, Guest guestDetails) {
        Guest guest = getGuestById(id);
        guest.setFullName(guestDetails.getFullName());
        guest.setEmail(guestDetails.getEmail());
        guest.setPhoneNumber(guestDetails.getPhoneNumber());
        return guestRepository.save(guest);
    }

    // Delete guest
    public void deleteGuest(Long id) {
        Guest guest = getGuestById(id);
        guestRepository.delete(guest);
    }

    // Find or create guest by email
    public Guest findOrCreateGuest(String name, String email, String phone) {
        Guest existingGuest = getGuestByEmail(email);
        if (existingGuest != null) {
            return existingGuest;
        }

        Guest newGuest = new Guest();
        newGuest.setFullName(name);
        newGuest.setEmail(email);
        newGuest.setPhoneNumber(phone);
        return guestRepository.save(newGuest);
    }

    // Save guest
    public Guest save(Guest guest) {
        return guestRepository.save(guest);
    }

    // Find by email (returns Optional)
    public Optional<Guest> findByEmail(String email) {
        return guestRepository.findByEmail(email);
    }
}