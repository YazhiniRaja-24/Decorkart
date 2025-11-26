
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faHeart, faShoppingCart, faUser, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
// import { useAuth } from "../context/AuthContext"; // ✅ FIXED
// import "./Header.css";

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const { user, logout } = useAuth(); // ✅ FIXED
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     setDropdownOpen(false);
//     navigate("/");
//   };

//   return (
//     <header className="main-header">
//       <nav className="navbar">
//         {/* 🏠 Logo */}
//         <div className="logo">
//           <Link to="/">Decorkart</Link>
//         </div>

//         {/* 🍔 Hamburger */}
//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
//         </div>

//         {/* 🔗 Navigation Links */}
//         <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
//           <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
//           <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
//           <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
//         </ul>

//         {/* ❤️ 🛒 👤 Icons */}
//         <div className="nav-icons">
//           <Link to="/wishlist" className="icon-link">
//             <FontAwesomeIcon icon={faHeart} />
//           </Link>
//           <Link to="/cart" className="icon-link">
//             <FontAwesomeIcon icon={faShoppingCart} />
//           </Link>

//           {/* 👤 User Menu */}
//           <div className="user-menu">
//             <FontAwesomeIcon
//               icon={faUser}
//               className="user-icon"
//               onClick={() => setDropdownOpen(!dropdownOpen)}
//             />
//             <div className={`dropdown ${dropdownOpen ? "open" : ""}`}>
//               {!user ? (
//                 <>
//                   <Link to="/login" onClick={() => setDropdownOpen(false)}>Login</Link>
//                   <Link to="/register" onClick={() => setDropdownOpen(false)}>Register</Link>
//                 </>
//               ) : (
//                 <>
//                   <span className="welcome-text">Hi, {user.username || "User"} 🤍</span>
//                   <Link to="/profile" onClick={() => setDropdownOpen(false)}>Profile</Link>
//                   <button onClick={handleLogout} className="logout-btn">Logout</button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShoppingCart, faUser, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext"; // ✅ fixed import
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth(); // ✅ fixed hook usage
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/"); // redirect home after logout
  };

  return (
    <header className="main-header">
      <nav className="navbar">
        {/* 🔷 Logo */}
        <div className="logo">
          <Link to="/">Decorkart</Link>
        </div>

        {/* 🔸 Hamburger Menu (Mobile) */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </div>

        {/* 🔹 Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>

        {/* 🔸 Icons Section */}
        <div className="nav-icons">
          <Link to="/wishlist" className="icon-link">
            <FontAwesomeIcon icon={faHeart} />
          </Link>
          <Link to="/cart" className="icon-link">
            <FontAwesomeIcon icon={faShoppingCart} />
          </Link>

          {/* 👤 User Dropdown */}
          <div className="user-menu">
            <FontAwesomeIcon
              icon={faUser}
              className="user-icon"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />

            <div className={`dropdown ${dropdownOpen ? "open" : ""}`}>
              {!user ? (
                <>
                  <Link to="/login" onClick={() => setDropdownOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setDropdownOpen(false)}>
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                    Profile 👤
                  </Link>
                  <button onClick={handleLogout} className="logout-btn">
                    Logout 🚪
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
