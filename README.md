# LibraryOS — Library Management System

A full-stack web application for managing a book collection. Built with React, Node.js/Express, and MySQL. Features a professional dark/light UI with full CRUD operations, live search, and real-time stats.

---

## Table of Contents

- [About the Project](#about-the-project)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Set Up the Database](#2-set-up-the-database)
  - [3. Configure the Backend](#3-configure-the-backend)
  - [4. Run the Backend](#4-run-the-backend)
  - [5. Run the Frontend](#5-run-the-frontend)
- [API Reference](#api-reference)
- [Pages Overview](#pages-overview)
- [Environment Notes](#environment-notes)

---

## About the Project

LibraryOS is a Library Management System built as part of the Internet Programming Lab (UCS2611) assignment. It allows users to view, add, edit, and delete books from a MySQL database through a clean React frontend backed by a RESTful Node.js/Express API.

The UI supports both dark and light modes, persists the theme preference in the browser, and provides live search filtering across the book catalog. All CRUD operations reflect immediately on the homepage without requiring a manual page refresh.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router v6, Axios  |
| Backend   | Node.js, Express 4                |
| Database  | MySQL 8                           |
| Styling   | Custom CSS with CSS Variables     |
| Icons     | Inline SVG (no external icon lib) |
| Fonts     | Inter (Google Fonts)              |

---

## Features

- View all books in a sortable, searchable table
- Add a new book with title, author, and publication year
- Edit any existing book's details
- Delete a book with a confirmation screen
- Live search — filters by title, author, or year instantly
- Stats bar showing total books, unique authors, and latest publication year
- Dark / Light mode toggle with localStorage persistence
- Animated page transitions and form feedback
- Fully responsive layout for mobile and desktop
- RESTful API with proper HTTP status codes and error handling

---

## Project Structure

```
library-system/
│
├── library.sql                  # Database setup script with 20 sample books
├── README.md
│
├── server/                      # Node.js + Express backend
│   ├── package.json
│   └── server.js                # All API routes and DB connection
│
└── client/                      # React frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js             # React entry point
        ├── App.js               # Router, Navbar, Theme wrapper
        ├── App.css              # All styles with dark/light CSS variables
        ├── ThemeContext.js      # Dark/light mode context + localStorage
        ├── icons.js             # All SVG icon components
        └── components/
            ├── Home.js          # Book list with stats and search
            ├── AddBook.js       # Add book form
            ├── EditBook.js      # Edit book form
            └── DeleteBook.js    # Delete confirmation screen
```

---

## Prerequisites

Make sure the following are installed on your machine before proceeding.

- **Node.js** v16 or higher — https://nodejs.org
- **npm** (comes with Node.js)
- **MySQL** v8 or higher — https://dev.mysql.com/downloads/
- **Git** — https://git-scm.com

To verify your installations, run:

```bash
node --version
npm --version
mysql --version
git --version
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/library-system.git
cd library-system
```

> Replace `your-username` with the actual GitHub username where the repo is hosted.

---

### 2. Set Up the Database

Open your MySQL client (MySQL Workbench, terminal, or phpMyAdmin) and run the provided SQL script to create the database, table, and insert 20 sample books.

**Option A — MySQL terminal:**

```bash
mysql -u root -p
```

Once logged in:

```sql
source /full/path/to/library-system/library.sql
```

**Option B — MySQL Workbench:**

1. Open MySQL Workbench and connect to your local server
2. Go to `File > Open SQL Script`
3. Select `library-system/library.sql`
4. Click the lightning bolt icon to execute

**Option C — Paste manually:**

Copy the contents of `library.sql` and execute it in any MySQL query editor.

After running the script you should have:
- A database named `library`
- A table named `books` with 20 pre-loaded records

---

### 3. Configure the Backend

Open `server/server.js` and update the MySQL connection credentials to match your local setup:

```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',           // your MySQL username
  password: 'yourpassword', // your MySQL password
  database: 'library'
});
```

> If you installed MySQL with no root password, leave `password` as an empty string `''`.

---

### 4. Run the Backend

```bash
cd server
npm install
node server.js
```

You should see:

```
Server running on http://localhost:5000
Connected to MySQL database.
```

The API is now live at `http://localhost:5000`.

> Keep this terminal open while using the app.

---

### 5. Run the Frontend

Open a **new terminal window** (keep the backend terminal running):

```bash
cd client
npm install
npm start
```

The React app will automatically open in your browser at:

```
http://localhost:3000
```

> The `"proxy": "http://localhost:5000"` setting in `client/package.json` forwards all API calls from the frontend to the backend automatically, so no CORS issues or hardcoded URLs.

---

## API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint       | Description          | Request Body                        |
|--------|----------------|----------------------|-------------------------------------|
| GET    | `/books`       | Fetch all books      | —                                   |
| GET    | `/books/:id`   | Fetch a single book  | —                                   |
| POST   | `/books`       | Add a new book       | `{ title, author, year }`           |
| PUT    | `/books/:id`   | Update a book        | `{ title, author, year }`           |
| DELETE | `/books/:id`   | Delete a book        | —                                   |

All responses are in JSON format. Errors return `{ "error": "message" }` with an appropriate HTTP status code.

---

## Pages Overview

| Route           | Component     | Description                                              |
|-----------------|---------------|----------------------------------------------------------|
| `/`             | `Home`        | Displays all books in a table with search and stats      |
| `/add`          | `AddBook`     | Form to add a new book to the database                   |
| `/edit/:id`     | `EditBook`    | Pre-filled form to update an existing book               |
| `/delete/:id`   | `DeleteBook`  | Confirmation screen showing book details before deletion |

After every add, edit, or delete operation the user is redirected back to the homepage and the book list is refreshed automatically.

---

## Environment Notes

- Both the backend server (`port 5000`) and the React dev server (`port 3000`) must be running simultaneously.
- Do not close either terminal while using the application.
- The theme preference (dark/light) is saved in the browser's `localStorage` under the key `lms-theme`.
- If you change the MySQL password or username, restart the backend server after saving `server.js`.
