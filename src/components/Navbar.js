import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';  // Create this CSS file for styling

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Software Solutions</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/portfolio">Portfolio</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
