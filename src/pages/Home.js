// import React from "react";
// import { Link } from "react-router-dom";
// import "./Home.css";
// import ProductCard from "../components/ProductCard";

// // ✅ Sample products array
// const products = [
//   { id: "p1", name: "Elegant Sofa", price: 25999, image: require("../images/sofa33.jpeg") },
//   { id: "p2", name: "Modern Lamp", price: 4999, image: require("../images/lamp12.jpeg") },
//   { id: "p3", name: "Designer Wall Art", price: 7499, image: require("../images/shelf14.jpeg") },
//   { id: "p4", name: "Comfort Chair", price: 15999, image: require("../images/chair24.jpeg") }
// ];

// const Home = () => {
//   const sofa33 = require("../images/sofa33.jpeg");
//   const lamp12 = require("../images/lamp12.jpeg");
//   const wall15 = require("../images/wall15.jpeg");
//   const chair24 = require("../images/chair24.jpeg");
//   const ottoman4 = require("../images/otto5.jpeg");
//   const shelf14 = require("../images/shelf14.jpeg");
//   const swing5 = require("../images/swing5.jpeg");
//   const wall4 = require("../images/wall4.jpeg");

//   return (
//     <div className="home">

//       {/* Hero Section */}
//       <section className="hero">
//         <img src={sofa33} alt="Luxury Home Decor" className="hero-img" />
//         <div className="hero-text">
//           <h1>Transform Your Home with Decorkart</h1>
//           <p>Luxury meets affordability — Shop our exclusive collection now.</p>
//           <Link to="/shop" className="btn-primary">Shop Now</Link>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="categories">
//         <h2>Shop by Category</h2>
//         <div className="category-grid">
//           <Link to="/category/sofa" className="category-card">
//             <img src={sofa33} alt="Sofa" />
//             <h3>Sofas</h3>
//           </Link>
//           <Link to="/category/lamp" className="category-card">
//             <img src={lamp12} alt="Lamp" />
//             <h3>Lamps</h3>
//           </Link>
//           <Link to="/category/wall" className="category-card">
//             <img src={wall15} alt="Wall Decor" />
//             <h3>Wall Decors</h3>
//           </Link>
//           <Link to="/category/ottoman" className="category-card">
//             <img src={ottoman4} alt="Ottoman" />
//             <h3>Ottomans</h3>
//           </Link>
//           <Link to="/category/shelf" className="category-card">
//             <img src={shelf14} alt="Shelf Decor" />
//             <h3>Shelf Decors</h3>
//           </Link>
//           <Link to="/category/chair" className="category-card">
//             <img src={chair24} alt="Chair" />
//             <h3>Chairs</h3>
//           </Link>
//           <Link to="/category/swing" className="category-card">
//             <img src={swing5} alt="Swing" />
//             <h3>Swings</h3>
//           </Link>
//           <Link to="/category/wall-decor" className="category-card">
//             <img src={wall4} alt="Wall Decor 2" />
//             <h3>Wall Decor 2</h3>
//           </Link>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="featured">
//         <h2>Featured Products</h2>
//         <div className="product-grid">
//           {products.map((p) => (
//             <ProductCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="why-us">
//         <h2>Why Choose Decorkart?</h2>
//         <div className="why-grid">
//           <div className="why-card">
//             <h3>Premium Quality</h3>
//             <p>Crafted with precision and elegance for modern homes.</p>
//           </div>
//           <div className="why-card">
//             <h3>Affordable Luxury</h3>
//             <p>Experience luxury without breaking your budget.</p>
//           </div>
//           <div className="why-card">
//             <h3>Fast Delivery</h3>
//             <p>Get your orders delivered swiftly and safely.</p>
//           </div>
//         </div>
//       </section>

//       {/* Newsletter Signup */}
//       <section className="newsletter">
//         <h2>Join Our Newsletter</h2>
//         <p>Be the first to know about new arrivals and exclusive offers.</p>
//         <form>
//           <input type="email" placeholder="Enter your email" required />
//           <button type="submit" className="btn-primary">Subscribe</button>
//         </form>
//       </section>

//     </div>
//   );
// };

// export default Home;

import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ProductCard from "../components/ProductCard";

// ✅ Sample featured products
const products = [
  { id: "p1", name: "Elegant Sofa", price: 25999, image: require("../images/sofa33.jpeg") },
  { id: "p2", name: "Modern Lamp", price: 4999, image: require("../images/lamp12.jpeg") },
  { id: "p3", name: "Designer Wall Art", price: 7499, image: require("../images/shelf14.jpeg") },
  { id: "p4", name: "Comfort Chair", price: 15999, image: require("../images/chair24.jpeg") }
];

const Home = () => {
  // ✅ Import images
  const sofa33 = require("../images/sofa33.jpeg");
  const lamp12 = require("../images/lamp12.jpeg");
  const wall15 = require("../images/wall15.jpeg");
  const chair24 = require("../images/chair24.jpeg");
  const ottoman4 = require("../images/otto5.jpeg");
  const shelf14 = require("../images/shelf14.jpeg");
  const swing5 = require("../images/swing5.jpeg");
  const wall4 = require("../images/wall4.jpeg");

  return (
    <div className="home">

      {/* 🌟 Hero Section */}
      <section className="hero">
        <img src={sofa33} alt="Luxury Home Decor" className="hero-img" />
        <div className="hero-text">
          <h1>Transform Your Home with Decorkart</h1>
          <p>Luxury meets affordability — shop our exclusive collection now.</p>
          <Link to="/shop" className="btn-primary">Shop Now</Link>
        </div>
      </section>

      {/* 🛋️ Categories Section */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <Link to="/category/sofa" className="category-card">
            <img src={sofa33} alt="Sofa" />
            <h3>Sofas</h3>
          </Link>
          <Link to="/category/lamp" className="category-card">
            <img src={lamp12} alt="Lamp" />
            <h3>Lamps</h3>
          </Link>
          <Link to="/category/wall" className="category-card">
            <img src={wall15} alt="Wall Decor" />
            <h3>Wall Decors</h3>
          </Link>
          <Link to="/category/ottoman" className="category-card">
            <img src={ottoman4} alt="Ottoman" />
            <h3>Ottomans</h3>
          </Link>
          <Link to="/category/shelf" className="category-card">
            <img src={shelf14} alt="Shelf Decor" />
            <h3>Shelf Decors</h3>
          </Link>
          <Link to="/category/chair" className="category-card">
            <img src={chair24} alt="Chair" />
            <h3>Chairs</h3>
          </Link>
          <Link to="/category/swing" className="category-card">
            <img src={swing5} alt="Swing" />
            <h3>Swings</h3>
          </Link>
          <Link to="/category/wall-decor" className="category-card">
            <img src={wall4} alt="Wall Decor 2" />
            <h3>Wall Decor 2</h3>
          </Link>
        </div>
      </section>

      {/* 🏆 Featured Products */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 💎 Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Decorkart?</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>Premium Quality</h3>
            <p>Crafted with precision and elegance for modern homes.</p>
          </div>
          <div className="why-card">
            <h3>Affordable Luxury</h3>
            <p>Experience luxury without breaking your budget.</p>
          </div>
          <div className="why-card">
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered swiftly and safely.</p>
          </div>
        </div>
      </section>

      {/* 📧 Newsletter Signup */}
      <section className="newsletter">
        <h2>Join Our Newsletter</h2>
        <p>Be the first to know about new arrivals and exclusive offers.</p>
        <form>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </section>

    </div>
  );
};

export default Home;
