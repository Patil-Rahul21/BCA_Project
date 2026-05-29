// service/RoomService.java
package org.com.hms.backend2.service;

import org.com.hms.backend2.dto.request.RoomRequest;
import org.com.hms.backend2.exception.ResourceNotFoundException;
import org.com.hms.backend2.model.Room;
import org.com.hms.backend2.model.enums.RoomStatus;
import org.com.hms.backend2.model.enums.RoomType;
import org.com.hms.backend2.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {
    private final RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    @Transactional
    public Room createRoom(RoomRequest request) {
        if (roomRepository.existsByRoomNumber(request.getRoomNumber())) {
            throw new RuntimeException("Room number already exists");
        }

        Room room = Room.builder()
                .roomNumber(request.getRoomNumber())
                .roomType(RoomType.valueOf(request.getRoomType().toUpperCase()))
                .status(RoomStatus.AVAILABLE)
                .floor(request.getFloor())
                .capacity(request.getCapacity())
                .amenities(request.getAmenities())
                .nightlyRate(request.getNightlyRate())
                .build();

        return roomRepository.save(room);
    }

    @Transactional
    public Room updateRoomStatus(Long id, RoomStatus status) {
        Room room = getRoomById(id);
        room.setStatus(status);
        return roomRepository.save(room);
    }

    public List<Room> getAvailableRooms() {
        return roomRepository.findByStatus(RoomStatus.AVAILABLE);
    }

    public List<Room> getRoomsByType(RoomType type) {
        return roomRepository.findByRoomType(type);
    }
}
