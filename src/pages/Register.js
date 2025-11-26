

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import "./Register.css";
// import lampImg from "../images/lamp18.jpeg";

// const Register = () => {
//   const [isPulled, setIsPulled] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handlePull = () => {
//     setIsPulled(!isPulled);
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     // Store user (you can connect to backend later)
//     login({ name: formData.name, email: formData.email });
//     navigate("/checkout"); // redirect to checkout
//   };

//   return (
//     <div className="register-page-wrapper">
//       <div className="register-container">
//         <div className={`lamp-section ${isPulled ? "glow" : ""}`}>
//           <img src={lampImg} alt="Lamp" className="lamp-image" />
//           <div className="rope" onClick={handlePull}></div>
//           <p className="pull-text">(Pull the rope)</p>
//         </div>

//         <div className={`register-section ${isPulled ? "show" : ""}`}>
//           <h2>Create Account</h2>
//           <div className="glass-card">
//             <form onSubmit={handleSubmit}>
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Full Name"
//                 required
//                 onChange={handleChange}
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address"
//                 required
//                 onChange={handleChange}
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 required
//                 onChange={handleChange}
//               />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 required
//                 onChange={handleChange}
//               />
//               <button type="submit">Register</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";
import lampImg from "../images/lamp18.jpeg";

const Register = () => {
  const [isPulled, setIsPulled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  const handlePull = () => setIsPulled(!isPulled);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // ✅ Store new user & go to login page
    register(formData.name, formData.email, formData.password);
    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="register-page-wrapper">
      <div className="register-container">
        {/* Lamp Section */}
        <div className={`lamp-section ${isPulled ? "glow" : ""}`}>
          <img src={lampImg} alt="Lamp" className="lamp-image" />
          <div className="rope" onClick={handlePull}></div>
          <p className="pull-text">(Pull the rope)</p>
        </div>

        {/* Register Section */}
        <div className={`register-section ${isPulled ? "show" : ""}`}>
          <h2>Create Account</h2>
          <div className="glass-card">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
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
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                onChange={handleChange}
              />
              <button type="submit">Register</button>
            </form>
            <p>
              Already have an account?{" "}
              <span
                className="link"
                onClick={() => navigate("/login")}
              >
                Login here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
