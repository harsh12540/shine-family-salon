// src/pages/Offers.jsx
import React from "react";
import "./Offers.css";
import Relax from "../assets/relax.jpg";
import Summer from "../assets/summer.jpg";
import Art from "../assets/art.jpg";

const offersData = [
  {
    title: "Relaxation Package",
    image: Relax,
    description:
      "Enjoy a full day of pampering with our exclusive relaxation package. Includes massage, facial, and more.",
    footnote: "* Terms and conditions apply.",
  },
  {
    title: "Summer Hair Special",
    image: Summer,
    description:
      "Get a fresh summer look with 20% off on all hair treatments. Book now and shine!",
    footnote: "* Offer valid until 31st August.",
  },
  {
    title: "Nail Art Extravaganza",
    image: Art,
    description:
      "Express your style with our nail art services. Enjoy 15% off on all nail services this month.",
    footnote: "* Limited time offer.",
  },
];

const Offers = () => {
  return (
    <div className="offers-page">
      <div className="offers-container">
        <h1 className="offers-heading">Special Offers</h1>
        <div className="offers-grid">
          {offersData.map((offer, index) => (
            <div className="offer-card" key={index}>
              <img
                src={offer.image}
                alt={offer.title}
                className="offer-image"
              />
              <div className="offer-content">
                <h2 className="offer-title">{offer.title}</h2>
                <p className="offer-description">{offer.description}</p>
                <p className="offer-footnote">{offer.footnote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offers;
