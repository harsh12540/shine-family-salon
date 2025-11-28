// src/components/NavLinks.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "./NavLinks.css"; // optional for styling

const NavLinks = () => {
  return (
    <>
      <NavLink to="/" className="nav-link">
        Home
      </NavLink>
      <NavLink to="/services" className="nav-link">
        Services
      </NavLink>
      <NavLink to="/offers" className="nav-link">
        Offers
      </NavLink>
      <NavLink to="/about" className="nav-link">
        About Us
      </NavLink>
      <NavLink to="/login" className="nav-link">
        Login
      </NavLink>
      <NavLink to="/register" className="nav-link">
        Register
      </NavLink>
    </>
  );
};

export default NavLinks;
