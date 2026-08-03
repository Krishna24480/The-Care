import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/Ac.jpeg";
import "./Hero.css";
import StatsStrip from "./StatsStrip";
import Map from "./Map";

const Hero = () => {
  return (
    <div className="hero">

      <section className="hero-section">

        <div className="hero-background"></div>
        <div className="hero-glow"></div>

        <div className="hero-content">

          <div className="company-header">
            <img
              src={Logo}
              alt="The Care AC"
              className="company-logo"
            />

            <div>
              <h2>The Care</h2>
              <p>Your Cooling Partner</p>
            </div>
          </div>

          <h1>
            Stay Cool,
            <br />
            <span>All Year</span>
            <br />
            Round.
          </h1>

          <p className="hero-description">
            Professional AC installation, service & repair in Ahmedabad.
            Fast, reliable, and guaranteed — your absolute comfort is our
            daily priority.
          </p>

          <div className="hero-buttons">

            <Link to="/booking" className="primary-btn">
              Book a Service <span>→</span>
            </Link>

            <Link to="/contact" className="secondary-btn">
              Contact Details
            </Link>

          </div>

        </div>


        <div className="hero-card-wrapper">

          <div className="card-glow"></div>

          <div className="comfort-card">

            <div className="temperature-card">

              <div className="snow-icon">
                ❄
              </div>

              <div className="status-title">
                Optimal Indoor Comfort
              </div>

              <div className="temperature">
                22
                <sup>°C</sup>
              </div>

              <div className="status-text">
                System running efficiently · Eco mode active
              </div>

            </div>


            <div className="metrics">

              <div className="metric-box">

                <h3>2h</h3>

                <p>
                  Avg. Response
                </p>

              </div>


              <div className="metric-box">

                <h3>
                  100%
                </h3>

                <p>
                  Satisfaction Rate
                </p>

              </div>

            </div>


            <div className="active-box">

              <span className="status-dot">
                <span></span>
              </span>

              Local Technicians Active In Your Area

            </div>


          </div>

        </div>

      </section>


      <StatsStrip />

      <Map />

    </div>
  );
};

export default Hero;