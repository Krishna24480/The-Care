import React, { useState } from "react";
import Logo from "../assets/Ac.jpeg";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src={Logo}
              alt="The Care"
              className="w-10 h-10 rounded-full object-cover"
            />
          </Link>

          <Link
            to="/"
            className="text-xl font-bold text-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            The Care
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link
            to="/contact"
            className="hover:text-blue-600 transition duration-300"
          >
            Contact
          </Link>

          <Link
            to="/about"
            className="hover:text-blue-600 transition duration-300"
          >
            About
          </Link>

          <Link
            to="/service"
            className="hover:text-blue-600 transition duration-300"
          >
            Services
          </Link>

          <Link
            to="/price"
            className="hover:text-blue-600 transition duration-300"
          >
            Price
          </Link>

          <Link
            to="/booking"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Booking
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-16 right-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden md:hidden">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
            >
              🏠 Home
            </Link>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
            >
              ℹ️ About
            </Link>

            <Link
              to="/service"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
            >
              🛠️ Services
            </Link>

            <Link
              to="/price"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
            >
              💰 Price
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
            >
              📞 Contact
            </Link>

            <div className="p-4">
              <Link
                to="/booking"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;