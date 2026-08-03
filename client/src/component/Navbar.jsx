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
              className="w-11 h-11 rounded-full object-cover"
            />
          </Link>

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold text-gray-800"
          >
            The Care
          </Link>
        </div>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">

          <Link
            to="/contact"
            className="hover:text-blue-600 transition"
          >
            Contact
          </Link>

          <Link
            to="/about"
            className="hover:text-blue-600 transition"
          >
            About
          </Link>

          <Link
            to="/service"
            className="hover:text-blue-600 transition"
          >
            Services
          </Link>

          <Link
            to="/price"
            className="hover:text-blue-600 transition"
          >
            Price
          </Link>

          <Link
            to="/booking"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Booking
          </Link>

        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-gray-700"
        >
          {menuOpen ? "✕" : "☰"}
        </button>



        {/* Mobile Dropdown */}
        <div
          className={`
          absolute right-2 top-16 w-72
          bg-white rounded-2xl shadow-2xl
          border border-gray-200
          overflow-hidden
          md:hidden
          transition-all duration-300 origin-top-right

          ${menuOpen
              ? "opacity-100 scale-100 translate-y-0 visible"
              : "opacity-0 scale-95 -translate-y-4 invisible"
            }
          `}
        >

          {/* Arrow */}
          <div
            className="
            absolute -top-2 right-6
            w-4 h-4
            bg-white
            rotate-45
            border-l border-t border-gray-200
            "
          ></div>


          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4 px-7 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition rounded-t-2xl"
          >
            🏠 Home
          </Link>


          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4 px-7 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            ℹ️ About
          </Link>


          <Link
            to="/service"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4 px-7 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            🛠️ Services
          </Link>


          <Link
            to="/price"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4 px-7 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            💰 Price
          </Link>


          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-4 px-7 py-4 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            📞 Contact
          </Link>


          <div className="p-4">

            <Link
              to="/booking"
              onClick={() => setMenuOpen(false)}
              className="
              block
              text-center
              bg-blue-600
              text-white
              py-3
              rounded-xl
              font-medium
              hover:bg-blue-700
              transition
              "
            >
              📅 Book Now
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;