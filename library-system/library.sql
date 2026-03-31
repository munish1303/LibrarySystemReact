-- Run this script in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS library;

USE library;

CREATE TABLE IF NOT EXISTS books (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  title  VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  year   INT NOT NULL
);

-- Sample data
INSERT INTO books (title, author, year) VALUES
  ('React Basics', 'John Doe', 2022),
  ('Node.js Guide', 'Alice Smith', 2023),
  ('MySQL Handbook', 'David Lee', 2021);
