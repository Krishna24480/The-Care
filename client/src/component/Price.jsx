import React from 'react'
import './Price.css'

const services = [
  { name: "AC Installation", price: "₹1,499" },
  { name: "AC Uninstallation", price: "₹799" },
  { name: "AC Reinstallation", price: "₹1,999" },
  { name: "AC General Service", price: "₹499" },
  { name: "AC Deep Cleaning", price: "₹799" },
  { name: "AC Jet Wash Service", price: "₹999" },
  { name: "AC Preventive Maintenance", price: "₹699" },
  { name: "Annual Maintenance Contract (AMC)", price: "₹2,999/year" },
  { name: "AC Repair Service", price: "₹399+" },
  { name: "AC Not Cooling Repair", price: "₹599" },
  { name: "AC Water Leakage Repair", price: "₹599" },
  { name: "AC Gas Refilling", price: "₹2,499 - ₹4,999" },
  { name: "Refrigerant Leak Detection & Repair", price: "₹999 - ₹2,499" },
  { name: "Fan Motor Repair", price: "₹1,299 - ₹3,999" },
  { name: "Blower Repair & Cleaning", price: "₹799" },
  { name: "PCB Repair", price: "₹1,499 - ₹5,999" },
  { name: "Sensor Repair", price: "₹699" },
  { name: "Thermostat Repair", price: "₹799" },
  { name: "Electrical Fault Repair", price: "₹699 - ₹2,499" },
  { name: "Wiring Repair", price: "₹499 - ₹1,999" },
  { name: "Remote Control Troubleshooting", price: "₹299" },
  { name: "Noise & Vibration Repair", price: "₹699" },
  { name: "Air Filter Cleaning", price: "₹299" },
  { name: "Air Filter Replacement", price: "₹499 - ₹1,499" },
  { name: "Coil Cleaning", price: "₹799" },
  { name: "Drain Pipe Cleaning", price: "₹499" },
  { name: "Drain Line Unclogging", price: "₹499" },
  { name: "Performance Checkup", price: "₹399" },
  { name: "Energy Efficiency Optimization", price: "₹699" },
  { name: "Component Replacement", price: "₹499 + Parts" },
  { name: "Spare Parts Replacement", price: "₹499 + Parts" },
  { name: "Emergency Breakdown Service", price: "₹999" },
  { name: "Inspection & Diagnosis", price: "₹399" },
  { name: "AC Shifting & Relocation", price: "₹2,499 - ₹4,999" },
  { name: "AC Dismantling Service", price: "₹799" },
  { name: "Startup & Testing", price: "₹399" },
  { name: "Seasonal Tune-Up", price: "₹699" },
  { name: "Split AC Installation", price: "₹1,499" },
  { name: "Split AC Repair", price: "₹599" },
  { name: "Window AC Installation", price: "₹999" },
  { name: "Window AC Repair", price: "₹499" },
  { name: "Cassette AC Installation", price: "₹4,999" },
  { name: "Cassette AC Repair", price: "₹1,499" },
  { name: "Tower AC Installation", price: "₹3,999" },
  { name: "Tower AC Repair", price: "₹1,299" },
  { name: "Central AC Maintenance", price: "₹4,999+" },
  { name: "Ducted AC Installation & Maintenance", price: "₹5,999+" }
];

const Price = () => {
  return (
    <div className="pricing-page">
      <div className="pricing-container">
        <h1>AC Service Pricing</h1>
        <p className="pricing-subtitle">
          Transparent pricing for all air conditioning services.
        </p>

        <div className="pricing-table">
          <div className="table-header">
            <span>Service Name</span>
            <span>Price</span>
          </div>

          {services.map((service, index) => (
            <div className="table-row" key={index}>
              <span>{service.name}</span>
              <span>{service.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Price
