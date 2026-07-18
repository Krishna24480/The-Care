import React from 'react'
import { Link } from 'react-router-dom'
import './Service.css'

const services = [
  {
    title: "AC Installation",
    description:
      "Professional installation of air conditioning systems with proper setup, testing, and safety checks."
  },
  {
    title: "AC Uninstallation",
    description:
      "Safe removal of existing air conditioning units for replacement or relocation."
  },
  {
    title: "AC Reinstallation",
    description:
      "Complete reinstallation service including mounting, connections, and performance testing."
  },
  {
    title: "AC General Service",
    description:
      "Routine maintenance to improve cooling efficiency and extend system life."
  },
  {
    title: "AC Deep Cleaning",
    description:
      "Thorough cleaning to remove dirt, dust, and buildup affecting performance."
  },
  {
    title: "AC Repair Service",
    description:
      "Diagnosis and repair of cooling, electrical, and operational issues."
  },
  {
    title: "AC Gas Refilling",
    description:
      "Refrigerant recharge service to restore optimal cooling performance."
  },
  {
    title: "AC Water Leakage Repair",
    description:
      "Fixing drainage and leakage issues to prevent damage and inefficiency."
  },
  {
    title: "Fan Motor Repair",
    description:
      "Repair or replacement of faulty fan motors to maintain airflow."
  },
  {
    title: "PCB Repair",
    description:
      "Repair and replacement of electronic control boards and circuits."
  },
  {
    title: "Air Filter Cleaning",
    description:
      "Cleaning filters to improve air quality and cooling performance."
  },
  {
    title: "Coil Cleaning",
    description:
      "Professional cleaning of coils to maximize energy efficiency."
  },
  {
    title: "Inspection & Diagnosis",
    description:
      "Detailed system inspection and troubleshooting for accurate fault detection."
  },
  {
    title: "Split AC Installation",
    description:
      "Complete setup and commissioning of split air conditioning systems."
  },
  {
    title: "Window AC Installation",
    description:
      "Professional installation service for window air conditioners."
  }
];

const Service = () => {
  return (
    <div className="services-page">
      <div className="container">
        <div className="header">
          <h1>Air Conditioning Services</h1>
          <p>
            Complete AC installation, maintenance, cleaning, repair,
            troubleshooting, and support services for residential and
            commercial customers.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/booking" className='Link'>Book Service</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Service
