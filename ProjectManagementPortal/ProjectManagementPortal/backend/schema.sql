-- Create Database if not exists
CREATE DATABASE IF NOT EXISTS task_manager;
USE task_manager;

-- Create Tasks Table
CREATE TABLE IF NOT EXISTS tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('Pending', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Tasks for testing (optional, but helpful for placement assessment verification)
INSERT INTO tasks (title, description, status) VALUES
('Setup Project Repository', 'Initialize frontend and backend directories and setup package.json files.', 'Completed'),
