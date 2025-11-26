import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-about">
          <h2>Decorkart</h2>
          <p>
            Bringing elegance and style to your home with our carefully curated 
            range of furniture and décor essentials.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 123 Main Road, Coimbatore, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@decorkart.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Decorkart. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
