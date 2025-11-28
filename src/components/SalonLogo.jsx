// src/components/SalonLogo.jsx
import React from "react";
import "./SalonLogo.css";

const SalonLogo = () => {
  return (
    <div className="salon-logo">
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        {/* A simple flame/droplet shape. Customize the path or color as you like. */}
        <path
          d="M32 4c-12 0-22 10-22 22 0 12 22 34 22 34s22-22 22-34C54 14 44 4 32 4z"
          fill="#FF7F50" /* Coral color */
        />
      </svg>
      <span className="logo-text">ShineSalon</span>
    </div>
  );
};

export default SalonLogo;
