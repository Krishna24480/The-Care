// components/Navbar.jsx
import React, { useState } from 'react';
import Logo from '../assets/Ac.jpeg';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className=''>
      {/* Removed h-20, added py-5 for default height, allowed natural height adjustment */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md py-5 transition-all duration-300">
        <div className="flex items-center justify-around"> {/* Changed items-baseline to items-center for better logo/text alignment */}
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <img src={Logo} alt="The Care" className="w-10 h-10" />
            </Link>
            <Link
              to="/"
              className="text-xl font-bold"
              onClick={() => setMenuOpen(false)}
            >
              The Care
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link to="/service" className="hover:text-blue-600">
              Services
            </Link>
            <Link to="/price" className="hover:text-blue-600">
              Price
            </Link>
            <Link to="/booking" className="hover:text-blue-600">
              Booking
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          // Added px-6 or alignment padding matching your layout so text isn't stuck to the edge
          <div className="md:hidden flex flex-col gap-3 border-t mt-4 pt-4 px-8 bg-white">
            <Link
              to="/contact"
              className="py-2 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/about"
              className="py-2 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/service"
              className="py-2 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/price"
              className="py-2 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Price
            </Link>
            <Link
              to="/booking"
              className="py-2 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Booking
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
