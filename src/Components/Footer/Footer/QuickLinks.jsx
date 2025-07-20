import { NavLink } from "react-router-dom";
import React from "react";
import "./Footer.css";

const QuickLinks = () => {
  return (
    <div className="w-full md:w-1/2 lg:w-1/4 px-4 mb-8">
      <h2 className="text-xl footer-custom-title mb-4">Quick Links</h2>
      <ul>
        <li className="mb-2">
          <NavLink to="/" className="footer-custom-text hover:underline">
            Home
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink
            to="/products"
            className="footer-custom-text hover:underline"
          >
            Products
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink
            to="/customize"
            className="footer-custom-text hover:underline"
          >
            Customize
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink to="/about" className="footer-custom-text hover:underline">
            About
          </NavLink>
        </li>
        <li className="mb-2">
          <NavLink to="/contact" className="footer-custom-text hover:underline">
            Contact
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default QuickLinks;
