-- Run this script in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS library;

USE library;

CREATE TABLE IF NOT EXISTS books (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  title  VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  year   INT NOT NULL
);

-- Sample data (20 books)
INSERT INTO books (title, author, year) VALUES
  ('The Pragmatic Programmer', 'Andrew Hunt', 1999),
  ('Clean Code', 'Robert C. Martin', 2008),
  ('The Clean Coder', 'Robert C. Martin', 2011),
  ('Clean Architecture', 'Robert C. Martin', 2017),
  ('You Don''t Know JS', 'Kyle Simpson', 2015),
  ('JavaScript: The Good Parts', 'Douglas Crockford', 2008),
  ('Eloquent JavaScript', 'Marijn Haverbeke', 2018),
  ('Learning Python', 'Mark Lutz', 2013),
  ('Python Crash Course', 'Eric Matthes', 2019),
  ('Automate the Boring Stuff', 'Al Sweigart', 2020),
  ('Introduction to Algorithms', 'Thomas H. Cormen', 2009),
  ('Design Patterns', 'Gang of Four', 1994),
  ('Refactoring', 'Martin Fowler', 2018),
  ('The Mythical Man-Month', 'Frederick P. Brooks', 1975),
  ('Code Complete', 'Steve McConnell', 2004),
  ('Head First Design Patterns', 'Eric Freeman', 2004),
  ('Database System Concepts', 'Abraham Silberschatz', 2019),
  ('Computer Networks', 'Andrew S. Tanenbaum', 2010),
  ('Operating System Concepts', 'Abraham Silberschatz', 2018),
  ('Artificial Intelligence: A Modern Approach', 'Stuart Russell', 2020);
