import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import DeleteBook from './components/DeleteBook';

function App() {
  return (
    <Router>
      <div className="container">
        <h1>Library Management System</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/add">Add Book</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} />
          <Route path="/delete/:id" element={<DeleteBook />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
