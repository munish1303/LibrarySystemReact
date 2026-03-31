# Library Management System

## Setup & Run

### 1. Database
Open MySQL and run:
```
source library.sql
```
Or paste the contents of `library.sql` into MySQL Workbench / phpMyAdmin.

Update `server/server.js` with your MySQL credentials (user/password).

### 2. Backend
```
cd server
npm install
node server.js
```
Runs on http://localhost:5000

### 3. Frontend
```
cd client
npm install
npm start
```
Runs on http://localhost:3000

## Project Structure
```
library-system/
├── library.sql
├── server/
│   ├── package.json
│   └── server.js
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── App.css
        └── components/
            ├── Home.js
            ├── AddBook.js
            ├── EditBook.js
            └── DeleteBook.js
```
