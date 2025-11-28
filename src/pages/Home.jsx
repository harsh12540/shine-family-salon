// src/pages/Home.jsx
import React from "react";
import "./Home.css"; // optional CSS for styling
import { useNavigate } from "react-router-dom";
import Facial from "../assets/facial.jpg";
import Therapy from "../assets/therapy.jpg";
import Style from "../assets/style.jpg";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      {/* Hero / Banner Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="heading1">welcome to shine salon</h1>
          <p>Experience the height of relaxation and beauty.</p>
          <button
            className="explore-btn"
            onClick={() => {
              navigate("/services");
            }}>
            Explore Services
          </button>
        </div>
        {/* If you want a background image of candles, 
            you can handle that in the CSS or with an <img> tag. */}
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="services-cards">
          <div
            className="service-card"
            style={{ width: "300px", height: "400px" }}>
            <img src={Facial} alt="Facial Treatments" />
            <h3>Facial Treatments</h3>
            <p>Rejuvenate your skin with our luxurious facial treatments.</p>
          </div>
          <div
            className="service-card"
            style={{ width: "300px", height: "400px" }}>
            <img src={Therapy} alt="Massage Therapy" />
            <h3>Massage Therapy</h3>
            <p>Relax and unwind with our expert massage services.</p>
          </div>
          <div
            className="service-card"
            style={{ width: "300px", height: "400px" }}>
            <img src={Style} alt="Hair Styling" />
            <h3>Hair Styling</h3>
            <p>
              Achieve the look you’ve always wanted with our styling experts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
