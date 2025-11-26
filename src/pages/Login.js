

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";
import lampImg from "../images/lamp18.jpeg";

const LampLogin = () => {
  const [isPulled, setIsPulled] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  const handlePull = () => setIsPulled(!isPulled);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(formData.email, formData.password);
    if (success) {
      alert("Login successful!");
      navigate("/"); // ✅ go to home after login
    }
  };

  return (
    <div className="lamp-page-wrapper">
      <div className="lamp-login-container">
        {/* Lamp Section */}
        <div className={`lamp-section ${isPulled ? "glow" : ""}`}>
          <img src={lampImg} alt="Lamp" className="lamp-image" />
          <div className="rope" onClick={handlePull}></div>
          <p className="pull-text">(Pull the rope)</p>
        </div>

        {/* Login Section */}
        <div className={`login-section ${isPulled ? "show" : ""}`}>
          <h2>Login</h2>
          <div className="glass-card">
            <form onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                onChange={handleChange}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                onChange={handleChange}
              />
              <button type="submit">Login</button>
            </form>
            <p>
              Don’t have an account?{" "}
              <span
                className="link"
                onClick={() => navigate("/register")}
              >
                Register here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LampLogin;


