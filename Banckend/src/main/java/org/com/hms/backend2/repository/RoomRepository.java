// repository/RoomRepository.java
package org.com.hms.backend2.repository;

import org.com.hms.backend2.model.Room;
import org.com.hms.backend2.model.enums.RoomStatus;
import org.com.hms.backend2.model.enums.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByStatus(RoomStatus status);
    List<Room> findByRoomType(RoomType roomType);
    List<Room> findByStatusAndRoomType(RoomStatus status, RoomType roomType);
    List<Room> findByFloor(Integer floor);
    boolean existsByRoomNumber(String roomNumber);

    @Query("SELECT r FROM Room r WHERE r.status = 'AVAILABLE' AND r.capacity >= :guests")
    List<Room> findAvailableRoomsWithCapacity(@Param("guests") Integer guests);
}
