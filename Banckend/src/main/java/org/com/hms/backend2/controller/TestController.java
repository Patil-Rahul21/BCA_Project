// Add to RoomController.java or create a new TestController.java
package org.com.hms.backend2.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(originPatterns = "*")
public class TestController {

    @GetMapping("/test")
    public Map<String, Object> test() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Backend is working!");
        response.put("timestamp", System.currentTimeMillis());
        return response;
    }

    @GetMapping("/api/test")
    public Map<String, Object> apiTest() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "API endpoint is working!");
        return response;
    }
}
