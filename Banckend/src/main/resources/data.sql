-- src/main/resources/data.sql
INSERT INTO rooms (room_number, room_type, status, floor, capacity, nightly_rate, amenities) VALUES
                                                                                                 ('101', 'STANDARD', 'AVAILABLE', 1, 2, 100.00, 'WiFi, TV, AC'),
                                                                                                 ('102', 'STANDARD', 'AVAILABLE', 1, 2, 100.00, 'WiFi, TV, AC'),
                                                                                                 ('201', 'DELUXE', 'AVAILABLE', 2, 3, 200.00, 'WiFi, TV, AC, Mini Bar'),
                                                                                                 ('202', 'DELUXE', 'AVAILABLE', 2, 3, 200.00, 'WiFi, TV, AC, Mini Bar'),
                                                                                                 ('301', 'SUITE', 'AVAILABLE', 3, 4, 350.00, 'WiFi, TV, AC, Mini Bar, Jacuzzi'),
                                                                                                 ('401', 'PRESIDENTIAL', 'AVAILABLE', 4, 6, 500.00, 'WiFi, 2 TVs, AC, Mini Bar, Jacuzzi, Kitchen');

INSERT INTO guests (first_name, last_name, email, phone, address, registration_date) VALUES
                                                                                         ('John', 'Doe', 'john.doe@email.com', '+1234567890', '123 Main St, New York', NOW()),
                                                                                         ('Jane', 'Smith', 'jane.smith@email.com', '+1987654321', '456 Oak Ave, Los Angeles', NOW());