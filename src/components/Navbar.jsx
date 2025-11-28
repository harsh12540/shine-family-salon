// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";
import "./Navbar.css"; // optional for styling
import SalonLogo from "./SalonLogo";

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Logo or brand name */}
      <div className="navbar-logo">
        {/* <Link to="/" className="logo-link">
          <img
            src="https://via.placeholder.com/40"
            alt="Shine Salon Logo"
            className="logo-img"
          /> */}
        <Link
          //   style={{ display: "flex", alignItems: "center", padding: "1rem" }}
          to="/"
          className="logo-link">
          <SalonLogo />
          {/* The rest of your navbar or header */}
        </Link>
        {/* <span className="logo-text">shinesalon</span> */}
        {/* </Link> */}
      </div>

      {/* Nav links */}
      <nav className="navbar-links">
        <NavLinks />
      </nav>
    </header>
  );
};

export default Navbar;
