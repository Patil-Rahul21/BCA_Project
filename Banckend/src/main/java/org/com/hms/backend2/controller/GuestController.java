package org.com.hms.backend2.controller;

import org.com.hms.backend2.model.Guest;
import org.com.hms.backend2.service.GuestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/guests")
@CrossOrigin(origins = "http://localhost:3000")
public class GuestController {

    @Autowired
    private GuestService guestService;

    // Get all guests
    @GetMapping
    public ResponseEntity<?> getAllGuests() {
        try {
            List<Guest> guests = guestService.getAllGuests();
            return ResponseEntity.ok(guests);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Get guest by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getGuestById(@PathVariable Long id) {
        try {
            Guest guest = guestService.getGuestById(id);
            return ResponseEntity.ok(guest);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    // Get guest by email
    @GetMapping("/email/{email}")
    public ResponseEntity<?> getGuestByEmail(@PathVariable String email) {
        try {
            Guest guest = guestService.getGuestByEmail(email);
            if (guest == null) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Guest not found with email: " + email);
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            }
            return ResponseEntity.ok(guest);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Create new guest
    @PostMapping
    public ResponseEntity<?> createGuest(@RequestBody Guest guest) {
        try {
            Guest createdGuest = guestService.createGuest(guest);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Guest created successfully");
            response.put("guest", createdGuest);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Update guest
    @PutMapping("/{id}")
    public ResponseEntity<?> updateGuest(@PathVariable Long id, @RequestBody Guest guest) {
        try {
            Guest updatedGuest = guestService.updateGuest(id, guest);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Guest updated successfully");
            response.put("guest", updatedGuest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Delete guest
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGuest(@PathVariable Long id) {
        try {
            guestService.deleteGuest(id);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Guest deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}