// src/components/Navbar.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./hero.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="tmx-navbar-wrapper">

      <div className="tmx-navbar-container">

        {/* LOGO */}
        <Link className="tmx-navbar-logo" to="/">
          <img src="/assets/logo.png" alt="Trade Meta" className="tmx-logo-img" />
          <span className="tmx-logo-green">TRADE</span>
          <span className="tmx-logo-blue">META</span>
        </Link>

        {/* HAMBURGER */}
        {/* HAMBURGER */}
<button
  className="tmx-mobile-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? "✕" : "☰"}
</button>

        {/* MENU */}
        <div className={`tmx-navbar-menu ${menuOpen ? "active" : ""}`}>

          {/* LINKS */}
          <ul className="tmx-nav-links">

            <li>
              <Link
                className="tmx-nav-link"
                to="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                className="tmx-nav-link"
                to="/about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                className="tmx-nav-link"
                to="/faq"
                onClick={() => setMenuOpen(false)}
              >
                FAQ
              </Link>
            </li>

            <li>
              <Link
                className="tmx-nav-link"
                to="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </li>

          </ul>

          {/* BUTTONS */}
          <div className="tmx-btn-wrapper">

            <Link to="/login">
              <button className="tmx-login-btn">
                Login
              </button>
            </Link>

            <Link to="/dashboard">
              <button className="tmx-signin-btn">
                Get Started
              </button>
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;