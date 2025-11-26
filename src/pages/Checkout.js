// // src/pages/Checkout.js
// import React from 'react';
// import './Checkout.css';

// const Checkout = () => {
//   return (
//     <div className="checkout-container">
//       <h2 className="checkout-title">Checkout</h2>

//       <div className="checkout-section">
//         <h3>Billing Details</h3>
//         <form className="checkout-form">
//           <input type="text" placeholder="Full Name" required />
//           <input type="email" placeholder="Email" required />
//           <input type="text" placeholder="Address" required />
//           <input type="text" placeholder="City" required />
//           <input type="text" placeholder="Postal Code" required />
//           <input type="text" placeholder="Country" required />
//         </form>
//       </div>

//       <div className="checkout-section">
//         <h3>Payment Method</h3>
//         <form className="payment-form">
//           <input type="text" placeholder="Cardholder Name" required />
//           <input type="text" placeholder="Card Number" required />
//           <input type="text" placeholder="Expiry Date (MM/YY)" required />
//           <input type="text" placeholder="CVV" required />
//         </form>
//       </div>

//       <button className="place-order-btn">Place Order</button>
//     </div>
//   );
// };

// export default Checkout;

// src/pages/Checkout.js
import React from "react";
import "./Checkout.css";

const Checkout = () => {
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert("✅ Order Placed Successfully!");
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-section">
        <h3>Billing Details</h3>
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Address" required />
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="Postal Code" required />
          <input type="text" placeholder="Country" required />

          <h3>Payment Method</h3>
          <input type="text" placeholder="Cardholder Name" required />
          <input type="text" placeholder="Card Number" required />
          <input type="text" placeholder="Expiry Date (MM/YY)" required />
          <input type="text" placeholder="CVV" required />

          <button type="submit" className="place-order-btn">Place Order</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
