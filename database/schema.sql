-- ---------------- CREATE DATABASE ----------------
CREATE DATABASE IF NOT EXISTS travelpulse;
USE travelpulse;

-- ---------------- USERS TABLE ----------------
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------- PACKAGES TABLE ----------------
CREATE TABLE packages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(100),
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    rating FLOAT DEFAULT 4.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------- TRANSPORT TABLE ----------------
CREATE TABLE transport (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('Flight', 'Train', 'Bus') NOT NULL,
    extra_price DECIMAL(10,2) DEFAULT 0
);

-- ---------------- BUS TABLE ----------------
CREATE TABLE buses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    type VARCHAR(50),
    total_seats INT,
    available_seats INT,
    price DECIMAL(10,2)
);

-- ---------------- BOOKINGS TABLE ----------------
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    package_id INT,
    transport_type VARCHAR(50),
    bus_id INT,
    travel_date DATE,
    total_price DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'CONFIRMED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
    FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE SET NULL
);

-- ---------------- PAYMENTS TABLE ----------------
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT,
    payment_id VARCHAR(100),
    amount DECIMAL(10,2),
    status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);