// src/pages/About.jsx
import React from "react";
import "./About.css";
import S1 from "../assets/1.jpg";
import S2 from "../assets/2.jpg";
import S3 from "../assets/3.jpg";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero / Banner Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Shine Salon</h1>
          <p>Where beauty meets relaxation</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="about-container">
        <section className="about-story">
          <h2>Our Story</h2>
          <p>
            Shine Salon was founded on the belief that everyone deserves a
            moment of luxury in their busy lives. What began as a small
            neighborhood beauty shop has grown into a full-service salon
            offering hair styling, nail art, skincare, and more.
          </p>
          <p>
            Our mission is to provide a calming oasis where you can relax,
            rejuvenate, and let your true beauty shine through. We pride
            ourselves on using high-quality products and offering top-notch
            services at affordable prices.
          </p>
        </section>

        <section className="about-mission">
          <h2>Our Mission</h2>
          <p>
            We aim to deliver an unparalleled salon experience by combining
            expert techniques with a warm, welcoming atmosphere. From our
            talented stylists to our friendly front-desk team, we work together
            to ensure every visit leaves you feeling pampered and confident.
          </p>
        </section>

        <section className="about-team">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <img
                src={S1}
                alt="Stylist 1"
              />
              <h3>Jessica Lee</h3>
              <p>Master Stylist & Hair Expert</p>
            </div>
            <div className="team-member">
              <img
                src={S2}
                alt="Stylist 2"
              />
              <h3>Michael Chen</h3>
              <p>Nail Art Specialist</p>
            </div>
            <div className="team-member">
              <img
                src={S3}
                alt="Stylist 3"
              />
              <h3>Sophia Davis</h3>
              <p>Skincare & Facial Guru</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
