import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Ac.jpeg";
import "./Navbar.css";

// Icons
const HomeIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5H15v-6h-6v6H4.5A1.5 1.5 0 0 1 3 19.5v-9Z" />
  </svg>
);

const ServicesIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M19.43 12.98c.04-.32.07-.65.07-.98s-.02-.66-.07-.98l2.11-1.65-2-3.46-2.49 1a7.55 7.55 0 0 0-1.69-.98L15 3h-4l-.38 2.93c-.61.25-1.18.58-1.69.98l-2.49-1-2 3.46 2.11 1.65c-.04.32-.08.65-.08.98s.03.66.08.98l-2.11 1.65 2 3.46 2.49-1c.51.4 1.08.73 1.69.98L11 21h4l.38-2.93c.61-.25 1.18-.58 1.69-.98l2.49 1 2-3.46-2.13-1.65ZM13 15.5A3.5 3.5 0 1 1 13 8a3.5 3.5 0 0 1 0 7.5Z" />
  </svg>
);

const AboutIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M16 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 2c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4ZM8 13c-2.67 0-8 1.34-8 4v3h7v-3c0-1.1.5-2.05 1.31-2.78A9.94 9.94 0 0 0 8 13Z" />
  </svg>
);

const ContactIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">

          {/* Logo */}
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <img src={Logo} alt="The Care" className="navbar-logo" />

            <span className="navbar-title">
              The Care
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu">

            <Link to="/">Home</Link>

            <Link to="/service">Services</Link>

            <Link to="/about">About Us</Link>

            <Link to="/price">Price</Link>

            <Link to="/contact">Contact</Link>

            <Link
              to="/booking"
              className="desktop-book-btn"
            >
              Book a Service
            </Link>

          </div>

          {/* Mobile Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <span className="close-icon">×</span>
            ) : (
              <>
                <span />
                <span />
                <span />
              </>
            )}
          </button>

        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`menu-overlay ${menuOpen ? "show" : ""
          }`}
        onClick={closeMenu}
      />

      {/* Mobile Drawer */}
      <aside
        className={`mobile-drawer ${menuOpen ? "drawer-open" : ""
          }`}
      >
        <div className="drawer-content">

          {/* Home */}
          <Link
            to="/"
            className="mobile-menu-item"
            onClick={closeMenu}
          >
            <span className="mobile-icon">
              <HomeIcon />
            </span>

            <span>Home</span>
          </Link>

          {/* Services */}
          <Link
            to="/service"
            className="mobile-menu-item"
            onClick={closeMenu}
          >
            <span className="mobile-icon">
              <ServicesIcon />
            </span>

            <span>Services</span>
          </Link>

          {/* About */}
          <Link
            to="/about"
            className="mobile-menu-item"
            onClick={closeMenu}
          >
            <span className="mobile-icon">
              <AboutIcon />
            </span>

            <span>About Us</span>
          </Link>

          <Link
            to="/price"
            className="mobile-menu-item"
            onClick={closeMenu}
          >
            <span className="mobile-icon">
              <AboutIcon />
            </span>

            <span>Price</span>
          </Link>

          {/* Contact */}
          <Link
            to="/contact"
            className="mobile-menu-item"
            onClick={closeMenu}
          >
            <span className="mobile-icon">
              <ContactIcon />
            </span>

            <span>Contact</span>
          </Link>

          {/* Book Service */}
          <Link
            to="/booking"
            className="mobile-book-btn"
            onClick={closeMenu}
          >
            <CalendarIcon />

            <span>Book a Service</span>

            <span className="arrow">
              →
            </span>
          </Link>

        </div>
      </aside>
    </>
  );
};

export default Navbar;