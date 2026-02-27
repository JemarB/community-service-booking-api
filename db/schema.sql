CREATE DATABASE IF NOT EXISTS community_service_db;
USE community_service_db;

-- USERS
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SERVICES
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  estimated_minutes INT NOT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- BOOKING STATUS (Paper 2 requirement)
CREATE TABLE IF NOT EXISTS booking_status (
  id INT AUTO_INCREMENT PRIMARY KEY,
  status_name VARCHAR(20) NOT NULL UNIQUE
);

-- BOOKINGS (status_id FK instead of ENUM)
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  service_id INT NOT NULL,
  status_id INT NOT NULL,
  booking_datetime DATETIME NOT NULL,
  notes VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (service_id) REFERENCES services(id),
  FOREIGN KEY (status_id) REFERENCES booking_status(id)
);

-- Seed predefined user (no auth)
INSERT INTO users (id, full_name)
VALUES (1, 'Predefined Resident')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- Seed statuses
INSERT IGNORE INTO booking_status (id, status_name) VALUES
(1, 'Scheduled'),
(2, 'Completed'),
(3, 'Cancelled');

-- Seed services
INSERT INTO services (name, description, price, estimated_minutes, is_available) VALUES
('Plumbing Repair', 'Fix leaking pipes, clogged drains, and minor plumbing issues inside the home.', 4500.00, 90, 1),
('Electrical Inspection', 'Safety inspection of household wiring, outlets, breakers, and common electrical hazards.', 6000.00, 60, 1),
('Waste Collection Request', 'Request a one-time special waste pickup for bulky items like furniture or appliances.', 2500.00, 30, 1),
('Home Cleaning Support', 'Light home cleaning support including sweeping, mopping, and surface wipe-down.', 5200.00, 120, 0);