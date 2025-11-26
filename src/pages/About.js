import React from "react";
import "./About.css";
export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left side - Image */}
        <div className="about-img">
          <img
            src="https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Decorkart showroom"
          />
        </div>

        {/* Right side - Text */}
        <div className="about-text">
          <h2>About Decorkart</h2>
          <p className="tagline">
            Bringing style, elegance, and comfort to every corner of your home.
          </p>

          <h3>Who We Are</h3>
          <p>
            Decorkart is your one-stop destination for curated home decor products that blend beauty
            and functionality. From chic wall art to elegant furniture, we handpick every piece to
            ensure it enhances your lifestyle.
          </p>

          <h3>Our Mission</h3>
          <p>
            We aim to make premium home aesthetics accessible and affordable. Our goal is to inspire
            you to turn your living space into a personalized sanctuary that reflects your style.
          </p>

          <h3>Why Choose Us?</h3>
          <ul className="about-list">
            <li>✨ Trendy & timeless collections</li>
            <li>🌱 Sustainable materials</li>
            <li>🚚 Fast & safe delivery</li>
            <li>💬 Excellent customer support</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
