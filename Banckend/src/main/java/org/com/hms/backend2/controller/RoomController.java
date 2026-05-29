// controller/RoomController.java
package org.com.hms.backend2.controller;

import org.com.hms.backend2.dto.request.RoomRequest;
import org.com.hms.backend2.dto.response.ApiResponse;
import org.com.hms.backend2.model.Room;
import org.com.hms.backend2.model.enums.RoomStatus;
import org.com.hms.backend2.model.enums.RoomType;
import org.com.hms.backend2.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@CrossOrigin(originPatterns = "*")
public class RoomController {
    private final RoomService roomService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Room>>> getAllRooms() {
        List<Room> rooms = roomService.getAllRooms();
        return ResponseEntity.ok(ApiResponse.success("Rooms retrieved successfully", rooms));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Room>> getRoomById(@PathVariable Long id) {
        Room room = roomService.getRoomById(id);
        return ResponseEntity.ok(ApiResponse.success("Room found", room));
    }

    @GetMapping("/available")
    public ResponseEntity<ApiResponse<List<Room>>> getAvailableRooms() {
        List<Room> rooms = roomService.getAvailableRooms();
        return ResponseEntity.ok(ApiResponse.success("Available rooms retrieved", rooms));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<ApiResponse<List<Room>>> getRoomsByType(@PathVariable String type) {
        List<Room> rooms = roomService.getRoomsByType(RoomType.valueOf(type.toUpperCase()));
        return ResponseEntity.ok(ApiResponse.success("Rooms by type retrieved", rooms));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Room>> createRoom(@Valid @RequestBody RoomRequest request) {
        Room room = roomService.createRoom(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Room created successfully", room));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Room>> updateRoomStatus(@PathVariable Long id,
                                                              @RequestParam RoomStatus status) {
        Room room = roomService.updateRoomStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Room status updated", room));
    }
}
