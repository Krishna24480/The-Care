import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-container">
      <div className="glow-left"></div>
      <div className="glow-right"></div>

      <div className="about-wrapper">
        {/* Header Section */}
        <div className="about-header">
          <p className="about-badge">
            Who We Are
          </p>
          <h1 className="about-title">
            About <span>The Care</span>
          </h1>
          <p className="about-subtitle">
            We are dedicated to keeping your indoor environments cool, comfortable, and energy-efficient. Your comfort is our mastercraft.
          </p>
        </div>

        {/* Content Grid */}
        <div className="about-grid">
          {/* Left Column: Story & Mission */}
          <div className="about-story">
            <h2>Your Trusted Cooling Partners</h2>
            <p>
              At <strong>The Care</strong>, we understand that a broken air conditioner is more than an inconvenience—it disrupts your entire daily life. That is why we provide swift, certified, and premium HVAC installation, maintenance, and emergency repair services.
            </p>
            <p>
              With years of field experience, our technicians approach every unit with precision diagnostics and absolute transparency. No hidden fees, no cutting corners—just pure, chilling performance when you need it most.
            </p>
          </div>

          <div className="cards-grid">
            <div className="feature-card">
              <div className="card-title-blue">⚡ Quick Response</div>
              <p>We value your time. Our local service fleet arrives promptly to fix your issues fast.</p>
            </div>

            <div className="feature-card">
              <div className="card-title-green">🛠️ Certified Pros</div>
              <p>Highly trained, licensed technicians equipped to handle all major AC brands.</p>
            </div>

            <div className="feature-card">
              <div className="card-title-amber">💎 Transparent Pricing</div>
              <p>Upfront quotes provided before work starts. Absolutely zero hidden fees.</p>
            </div>

            <div className="feature-card">
              <div className="card-title-purple">🌟 100% Satisfaction</div>
              <p>We back every repair and maintenance job with an ironclad service guarantee.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
