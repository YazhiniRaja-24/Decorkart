// import React from "react";
// import "./StoreCoimbatore.css";

// const StoreCoimbatore = () => {
//   return (
//     <div className="store-page">
//       {/* Hero Banner */}
//       <div className="store-hero">
//         <img
//           src="https://your-decorkart-image.com/coimbatore-banner.jpg"
//           alt="Decorkart Coimbatore Store"
//           className="hero-image"
//         />
//         <div className="hero-text">
//           <h1>Decorkart Coimbatore</h1>
//           <p>Experience luxury home décor like never before</p>
//         </div>
//       </div>

//       {/* Store Info Section */}
//       <div className="store-info">
//         <div className="info-left">
//           <h2>Visit Our Coimbatore Store</h2>
//           <p>
//             Welcome to Decorkart’s Coimbatore store — a hub of stylish and
//             modern home décor. Explore our wide collection of furniture,
//             lighting, and accessories to elevate your living space.
//           </p>
//           <div className="store-details">
//             <h3>Store Details</h3>
//             <p><strong>📍 Address:</strong> 123 Main Road, Coimbatore, Tamil Nadu</p>
//             <p><strong>📞 Contact:</strong> +91 98765 43210</p>
//             <p><strong>⏰ Timings:</strong> 10:30 AM – 8:30 PM (Mon – Sun)</p>
//           </div>
//         </div>

//         <div className="info-right">
//           <img
//             src="https://your-decorkart-image.com/coimbatore-interior.jpg"
//             alt="Store Interior"
//             className="store-image"
//           />
//           <iframe
//             title="Store Location"
//             src="https://www.google.com/maps/embed?pb=!1m18!..."
//             width="100%"
//             height="250"
//             style={{ border: 0 }}
//             allowFullScreen=""
//             loading="lazy"
//           ></iframe>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StoreCoimbatore;

import React from "react";
import "./StoreCoimbatore.css";

const StoreCoimbatore = () => {
  return (
    <div className="store-page">
      {/* Hero Banner */}
      <div className="store-hero">
        <img
          src="https://your-decorkart-image.com/coimbatore-banner.jpg"
          alt="Decorkart Coimbatore Store"
          className="hero-image"
        />
        <div className="hero-text">
          <h1>Decorkart Coimbatore</h1>
          <p>Experience luxury home décor like never before</p>
        </div>
      </div>

      {/* Store Info Section */}
      <div className="store-info">
        <div className="info-left">
          <h2>Visit Our Coimbatore Store</h2>
          <p>
            Welcome to Decorkart’s Coimbatore store — a hub of stylish and
            modern home décor. Explore our wide collection of furniture,
            lighting, and accessories to elevate your living space.
          </p>
          <div className="store-details">
            <h3>Store Details</h3>
            <p><strong>📍 Address:</strong> 123 Main Road, Coimbatore, Tamil Nadu</p>
            <p><strong>📞 Contact:</strong> +91 98765 43210</p>
            <p><strong>⏰ Timings:</strong> 10:30 AM – 8:30 PM (Mon – Sun)</p>
          </div>
        </div>

        <div className="info-right">
          <img
            src="https://your-decorkart-image.com/coimbatore-interior.jpg"
            alt="Store Interior"
            className="store-image"
          />
          <iframe
            title="Store Location"
            src="https://www.google.com/maps/embed?pb=!1m18!..."
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default StoreCoimbatore;
