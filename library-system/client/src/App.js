import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './ThemeContext';
import Home from './components/Home';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import DeleteBook from './components/DeleteBook';
import { IconBooks, IconHome, IconPlus, IconSun, IconMoon } from './icons';
import './App.css';

function Navbar() {
  const { dark, toggle } = useTheme();
  const location = useLocation();

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <div className="brand-icon">
          <IconBooks size={18} />
        </div>
        <span className="brand-name">Library<span>OS</span></span>
      </NavLink>

      <div className="navbar-right">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            'nav-link' + (isActive ? ' active-link' : '')
          }
        >
          <IconHome size={14} />
          Home
        </NavLink>

        <NavLink
          to="/add"
          className={({ isActive }) =>
            'nav-link nav-link-cta' + (isActive ? ' active-link' : '')
          }
        >
          <IconPlus size={14} />
          Add Book
        </NavLink>

        <button className="theme-toggle" onClick={toggle} title="Toggle theme">
          {dark ? <IconSun size={16} /> : <IconMoon size={16} />}
        </button>
      </div>
    </nav>
  );
}

function AppInner() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/add"        element={<AddBook />} />
        <Route path="/edit/:id"   element={<EditBook />} />
        <Route path="/delete/:id" element={<DeleteBook />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppInner />
      </Router>
    </ThemeProvider>
  );
}

export default App;
