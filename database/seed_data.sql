USE travelpulse;

-- ---------------- USERS ----------------
INSERT INTO users (name, email, password) VALUES
('Gokul Krishna', 'gokul@gmail.com', 'hashed_password_1'),
('Rahul Sharma', 'rahul@gmail.com', 'hashed_password_2'),
('Ananya Singh', 'ananya@gmail.com', 'hashed_password_3');

-- ---------------- PACKAGES ----------------
INSERT INTO packages (name, location, description, price, rating) VALUES
('Goa Beach Holiday', 'Goa', 'Enjoy beaches, nightlife and water sports', 10000, 4.5),
('Manali Adventure', 'Manali', 'Snow mountains and adventure sports', 15000, 4.7),
('Kerala Backwaters', 'Kerala', 'Relax in houseboats and nature', 12000, 4.6),
('Dubai Luxury Tour', 'Dubai', 'Luxury shopping and desert safari', 50000, 4.9);

-- ---------------- TRANSPORT ----------------
INSERT INTO transport (type, extra_price) VALUES
('Flight', 5000),
('Train', 1500),
('Bus', 0);

-- ---------------- BUSES ----------------
INSERT INTO buses (name, type, total_seats, available_seats, price) VALUES
('Volvo AC', 'Luxury', 40, 40, 1000),
('Sleeper Bus', 'Comfort', 30, 30, 800),
('Semi-Sleeper', 'Standard', 35, 35, 600);

-- ---------------- BOOKINGS ----------------
INSERT INTO bookings (user_id, package_id, transport_type, bus_id, travel_date, total_price, status) VALUES
(1, 1, 'Flight', NULL, '2026-05-10', 15000, 'CONFIRMED'),
(2, 2, 'Train', NULL, '2026-06-15', 16500, 'CONFIRMED'),
(3, 3, 'Bus', 1, '2026-07-20', 13000, 'CONFIRMED'),
(1, 4, 'Flight', NULL, '2026-08-01', 55000, 'CONFIRMED');

-- ---------------- PAYMENTS ----------------
INSERT INTO payments (booking_id, payment_id, amount, status) VALUES
(1, 'pay_001', 15000, 'SUCCESS'),
(2, 'pay_002', 16500, 'SUCCESS'),
(3, 'pay_003', 13000, 'SUCCESS'),
(4, 'pay_004', 55000, 'SUCCESS');