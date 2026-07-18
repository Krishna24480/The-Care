import React from "react";
import Phone from "../assets/Phone.png"
import WhatsApp from "../assets/WhatsApp.png"
import Insta from "../assets/Insta.jpg"
import facebook from "../assets/facebook.jpg"
import Email from "../assets/Email.webp"
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>
          Need AC installation, repair, or maintenance? Get in touch with us.
        </p>

        <div className="contact-cards">
          <a href="tel:+919770987910" className="contact-card">
            <img src={Phone} alt={`Phone`} />
            <h3>Phone</h3>
            <p>+91 9770987910</p>
          </a>

          <a
            href="https://wa.me/919770987910"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <img src={WhatsApp} alt={`WhatsApp`} />
            <h3>WhatsApp</h3>
            <p>Chat with us</p>
          </a>

          <a
            href="mailto:thecare26052026@gmail.com"
            className="contact-card"
          >
            <img src={Email} alt="Email" />
            <h3>Email</h3>
            <p>Email Us</p>
          </a>

          <a
            href="https://www.instagram.com/the_care_ac_tecnician01?utm_source=qr&igsh=a2N4MzVkYm9qc2oz"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <img src={Insta} alt={`Instagram`} />
            <h3>Instagram</h3>
            <p>@the_care_ac_tecnician01</p>
          </a>

          <a href="tel:+919691044897"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card">

            <img src={Phone} alt={`Phone`} />
            <h3>Other Contact No.</h3>
            <p>+91 9691044897</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

// , 