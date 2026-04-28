import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          🎬 Movie Manager
        </Link>
        <ul className="navbar-nav">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/add" className="nav-link">
              Add Movie
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

