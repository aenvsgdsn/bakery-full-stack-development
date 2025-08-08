-- Sweet Dreams Bakery Database Schema
-- MySQL 5.7+ or MariaDB 10.2+

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS sweet_dreams_bakery
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE sweet_dreams_bakery;

-- Users table for registered customers
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    is_logged_in BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_logged_in (is_logged_in)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders table to track all purchases
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NULL,
    guest_email VARCHAR(100) NULL,
    guest_name VARCHAR(100) NULL,
    guest_phone VARCHAR(20) NULL,
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    order_status ENUM('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
    is_logged_in_user BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_order_number (order_number),
    INDEX idx_user_id (user_id),
    INDEX idx_guest_email (guest_email),
    INDEX idx_status (order_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order items table for individual products in each order
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id VARCHAR(50) NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    product_category VARCHAR(50) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact messages table for customer inquiries
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data for testing (optional)
-- Insert a test user
INSERT INTO users (full_name, email, password, phone_number) VALUES 
('John Doe', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567890');

-- Insert sample orders
INSERT INTO orders (order_number, user_id, subtotal, discount_amount, total_amount, is_logged_in_user, order_status) VALUES 
('ORD-2024-001', 1, 45.00, 2.25, 42.75, TRUE, 'completed'),
('ORD-2024-002', NULL, 'guest@example.com', 'Guest User', '+9876543210', 30.00, 0.00, 30.00, FALSE, 'pending');

-- Insert sample order items
INSERT INTO order_items (order_id, product_id, product_name, product_category, quantity, unit_price, total_price) VALUES 
(1, 'cake-001', 'Chocolate Cake', 'Cakes', 1, 25.00, 25.00),
(1, 'bread-001', 'Sourdough Bread', 'Bread', 2, 10.00, 20.00),
(2, 'pizza-001', 'Margherita Pizza', 'Fast Food', 1, 30.00, 30.00);

-- Insert sample contact message
INSERT INTO contact_messages (name, email, phone, subject, message) VALUES 
('Jane Smith', 'jane@example.com', '+1122334455', 'Order Inquiry', 'I would like to know about your delivery options.');

-- Show table structure
DESCRIBE users;
DESCRIBE orders;
DESCRIBE order_items;
DESCRIBE contact_messages;

-- Show sample data
SELECT 'Users:' as table_name;
SELECT * FROM users;

SELECT 'Orders:' as table_name;
SELECT * FROM orders;

SELECT 'Order Items:' as table_name;
SELECT * FROM order_items;

SELECT 'Contact Messages:' as table_name;
SELECT * FROM contact_messages; 