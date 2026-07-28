import React from "react";
import "./Footer.css";
import Logo from "../../assets/Ac.jpeg";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      {/* CTA Section */}

      <section className="cta-section">
        <div className="cta-content">

          <span className="cta-badge">
            Book a Service
          </span>

          <h1>Ready To Beat</h1>
          <h1>The Heat?</h1>

          <p>
            Our team is just one call away. Contact us today or
            schedule your AC service online.
          </p>

          <div className="cta-buttons">

            <Link to="/contact" className="contact-btn">
              Contact Us
            </Link>

            <Link to="/booking" className="booking-btn">
              Book Service
            </Link>

          </div>

        </div>
      </section>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-container">

          {/* Left */}

          <div className="footer-column">

            <div className="footer-logo">

              <img src={Logo} alt="The Care AC" />

              <div>
                <h2>The Care</h2>
                <span>AC Service & Repair</span>
              </div>

            </div>

            <p className="footer-description">
              Professional AC installation, maintenance and repair
              services in Ahmedabad. We provide reliable and affordable
              cooling solutions for homes and businesses.
            </p>

            <div className="footer-address">
              G403, Maa Mehgiba Nagar Society,
              <br />
              Near Motera,
              <br />
              Ahmedabad, Gujarat - 380005
            </div>

            <div className="social-section">

              <h4>Follow Us</h4>

              <div className="social-icons">

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com/the_care_ac_tecnician01?utm_source=qr&igsh=a2N4MzVkYm9qc2oz"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://wa.me/919770987910"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp />
                </a>

              </div>

            </div>

          </div>

          {/* Center */}

          <div className="footer-column">

            <h3>Quick Links</h3>

            <ul>

              <li>
                <Link to="/">Home</Link>
              </li>
           
              <li>
                <Link to="/service">Services</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/booking">Booking</Link>
              </li>

              <li>
                <Link to="/price">Price</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>

              <li>
                <Link to="admin-login">Admin Only Use</Link>
              </li>

            </ul>

          </div>

          {/* Right */}

          <div className="footer-column">

            <h3>Contact</h3>

            <p>
              <strong>Phone:</strong> +91 9770987910
            </p>

            <p>
              <strong>Other Phone:</strong> +91 9691044897
            </p>

            <p>
              <strong>Email:</strong> thecare62@gmail.com
            </p>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 The Care AC Service & Repair. All Rights Reserved.
          </p>

          <div className="footer-links-bottom">

            <Link to="/privacy">
              Privacy Policy
            </Link>

            <Link to="/terms">
              Terms of Service
            </Link>

            <Link to="/contact">
              Support
            </Link>

          </div>

        </div>

      </footer>
    </>
  );
};

export default Footer;