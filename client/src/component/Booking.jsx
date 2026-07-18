import React, { useState } from "react";
import "./Booking.css";
import { useNavigate } from "react-router-dom";

// Backend URL
const API_URL = "https://the-care.onrender.com";

const Booking = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    service: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFormData({
          name: "",
          phone: "",
          address: "",
          service: "",
        });

        navigate("/thankyou");
      } else {
        alert(data.message || "Failed to submit booking");
      }
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <form className="booking-form" onSubmit={handleSubmit}>
        <h2>Book a Service</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Enter Your Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <textarea
          name="service"
          placeholder="Describe the service you want..."
          value={formData.service}
          onChange={handleChange}
          required
        />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default Booking;