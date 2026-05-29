// dto/request/RoomRequest.java
package org.com.hms.backend2.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RoomRequest {
    @NotBlank(message = "Room number is required")
    private String roomNumber;

    @NotNull(message = "Room type is required")
    private String roomType;

    @Min(value = 1, message = "Floor must be at least 1")
    @Max(value = 20, message = "Floor cannot exceed 20")
    private Integer floor;

    @Min(value = 1, message = "Capacity must be at least 1")
    private Integer capacity;

    private String amenities;

    @Positive(message = "Nightly rate must be positive")
    private Double nightlyRate;
}
