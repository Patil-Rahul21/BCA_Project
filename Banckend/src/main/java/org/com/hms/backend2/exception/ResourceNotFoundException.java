// exception/ResourceNotFoundException.java
package org.com.hms.backend2.exception;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
