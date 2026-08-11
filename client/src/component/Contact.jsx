import React from "react";
import Phone from "../assets/Phone.png";
import WhatsApp from "../assets/WhatsApp.png";
import Insta from "../assets/Insta.jpg";
import Email from "../assets/Email.webp";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <h1>
            Contact <span>Us</span>
          </h1>

          <div className="heading-line">
            <span></span>
            <b>•</b>
            <span></span>
          </div>

          <p>
            We’re here to keep you cool.
            <br />
            Get in touch with The Care today.
          </p>
        </div>

        <div className="contact-cards">
          <a href="tel:+919770987910" className="contact-card">
            <div className="contact-icon phone-icon">
              <img src = {Phone} alt="Phone" />
            </div>

            <div className="contact-info">
              <h3>Call Us 1</h3>
              <strong>+91 9770987910</strong>
              <p>Mon – Sun, 9AM – 9PM</p>
            </div>
          </a>

          <a href="tel:+919691044897" className="contact-card">
            <div className="contact-icon phone-icon">
              <img src={Phone} alt="Phone" />
            </div>

            <div className="contact-info">
              <h3>Call Us 2</h3>
              <strong>+91 9691044897</strong>
              <p>Mon – Sun, 9AM – 9PM</p>
            </div>
          </a>

          <a
            href="https://wa.me/919770987910"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-icon whatsapp-icon">
              <img src={WhatsApp} alt="WhatsApp" />
            </div>

            <div className="contact-info">
              <h3>WhatsApp</h3>
              <strong>+91 9770987910</strong>
              <p>Chat with us instantly</p>
            </div>
          </a>

          <a
            href="https://www.instagram.com/the_care_ac_tecnician01?utm_source=qr&igsh=a2N4MzVkYm9qc2oz"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-icon instagram-icon">
              <img src={Insta} alt="Instagram" />
            </div>

            <div className="contact-info">
              <h3>Instagram</h3>
              <strong>@the_care_ac_tecnician01</strong>
              <p>Follow us on Instagram</p>
            </div>
          </a>

          <a
            href="mailto:thecare26052026@gmail.com"
            className="contact-card"
          >
            <div className="contact-icon email-icon">
              <img src={Email} alt="Email" />
            </div>

            <div className="contact-info">
              <h3>Email</h3>
              <strong>thecare26052026@gmail.com</strong>
              <p>We reply as soon as possible</p>
            </div>
          </a>

          <div className="contact-card service-card">
            <div className="contact-icon location-icon">
              <div className="location-symbol">●</div>
            </div>

            <div className="contact-info">
              <h3>Service Area</h3>
              <strong>Ahmedabad, Gujarat</strong>
              <p>Serving across Ahmedabad & nearby</p>
            </div>
          </div>
        </div>

        <div className="service-banner">
          <div className="ac-symbol">
            <div className="ac-body">
              <div className="ac-line"></div>
              <div className="ac-line"></div>
              <div className="ac-line"></div>
            </div>
            <div className="snowflake">❄</div>
          </div>

          <div className="banner-content">
            <h2>Need AC Service?</h2>

            <p>
              Contact us today for fast and reliable
              <br />
              AC installation, service and repair.
            </p>

            <a href="tel:+919770987910" className="service-button">
              Book a Service
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;