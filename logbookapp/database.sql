


CREATE DATABASE IF NOT EXISTS stationary_logbook;
USE stationary_logbook;


CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('Principal', 'Administrator', 'EA') NOT NULL,
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS stationary_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_date DATE NOT NULL,
    school_name VARCHAR(200) NOT NULL,
    emis_no VARCHAR(50),
    district VARCHAR(100),
    area_office VARCHAR(100),
    item_description TEXT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2),
    total_amount DECIMAL(10, 2),
    supplier VARCHAR(200),
    order_status ENUM('Pending', 'Approved', 'Delivered', 'Cancelled') DEFAULT 'Pending',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);


INSERT INTO users (username, password, full_name, role, email) VALUES
('principal1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John Principal', 'Principal', 'principal@school.com'),
('admin1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Jane Admin', 'Administrator', 'admin@school.com'),
('ea1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Bob EA', 'EA', 'ea@school.com');


CREATE INDEX idx_order_date ON stationary_orders(order_date);
CREATE INDEX idx_school_name ON stationary_orders(school_name);
CREATE INDEX idx_created_by ON stationary_orders(created_by);
