CREATE DATABASE IF NOT EXISTS product_search_db;
USE product_search_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT
);

INSERT INTO products (name, description) VALUES
  ('Wireless Mouse', 'Ergonomic mouse with USB receiver'),
  ('Mechanical Keyboard', 'RGB backlit keyboard with blue switches'),
  ('27-inch Monitor', 'Full HD IPS display for office and gaming'),
  ('USB-C Hub', '7-in-1 hub with HDMI and SD card reader');
