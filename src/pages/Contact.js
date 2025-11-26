
import React from "react";
import "./Contact.css";

const Contact = () => {
  const handleChat = () => {
    // Replace with your WhatsApp/support link
    window.open("https://wa.me/919876543210", "_blank");
  };

  return (
    <div className="contact-wrapper">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        Have questions or need assistance? We're happy to help.
      </p>

      <div className="contact-container">
        {/* Left - Message form */}
        <div className="contact-box left-box">
          <h2>Send Us a Message</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="4" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Right - Get in touch */}
        <div className="contact-box right-box">
          <h2>Get in Touch</h2>
          <p><strong>📍 Address:</strong> 123 Main Street, Coimbatore, Tamil Nadu</p>
          <p><strong>📞 Phone:</strong> +91 98765 43210</p>
          <p><strong>✉️ Email:</strong> support@decorkart.com</p>

          <iframe
            title="Store Location"
            src="https://www.google.com/maps?q=coimbatore&output=embed"
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: "8px", marginTop: "15px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          {/* Social media icons */}
          <div className="social-icons">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://www.pinterest.com/yourprofile" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-pinterest"></i>
            </a>
            <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Optional help section */}
      <div className="faq-section">
        <h3>Still need help?</h3>
        <p>Chat with us for quick assistance.</p>
        <button onClick={handleChat}>Open Chat</button>
      </div>
    </div>
  );
};

export default Contact;
