// exception/BookingConflictException.java
package org.com.hms.backend2.exception;

public class BookingConflictException extends RuntimeException {
    public BookingConflictException(String message) {
        super(message);
    }
}
