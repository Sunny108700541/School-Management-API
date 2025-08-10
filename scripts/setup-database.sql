-- Create database if not exists
CREATE DATABASE IF NOT EXISTS school_management;

-- Use the database
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT(10, 6) NOT NULL,
    longitude FLOAT(10, 6) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_coordinates (latitude, longitude),
    INDEX idx_name (name)
);

-- Insert sample data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Delhi Public School', 'Sector 45, Gurgaon, Haryana', 28.4595, 77.0266),
('Ryan International School', 'Vasant Kunj, New Delhi', 28.5200, 77.1590),
('Modern School', 'Barakhamba Road, New Delhi', 28.6139, 77.2090),
('St. Columba School', 'Ashok Place, New Delhi', 28.6304, 77.2177),
('Amity International School', 'Saket, New Delhi', 28.5245, 77.2066);
