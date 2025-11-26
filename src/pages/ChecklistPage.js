

// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./ChecklistPage.css";

// const ChecklistPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { cart = [], total = 0 } = location.state || {};

//   const [customer, setCustomer] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     zip: "",
//     country: "",
//     notes: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCustomer({ ...customer, [name]: value });
//   };

//   const handlePayment = async () => {
//     if (!customer.name || !customer.email || !customer.phone || !customer.address1) {
//       alert("⚠️ Please fill all required fields!");
//       return;
//     }

//     try {
//       // ✅ Make sure cart is valid and images are URLs
//       const updatedCart = cart.map((item) => ({
//         ...item,
//         qty: item.qty || 1,
//         image: item.image?.startsWith("http")
//           ? item.image
//           : "https://via.placeholder.com/300?text=Decor+Item",
//       }));

//       const response = await fetch("http://localhost:6005/create-checkout-session", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ cart: updatedCart }), // ✅ Only send cart
//       });

//       const data = await response.json();

//       if (data.url) {
//         window.location.href = data.url; // ✅ Redirect to Stripe payment page
//       } else {
//         alert(`❌ Payment failed. Backend error: ${JSON.stringify(data)}`);
//       }
//     } catch (error) {
//       console.error("Payment Error:", error);
//       alert("❌ Payment failed. " + error.message);
//     }
//   };

//   return (
//     <div className="checkout-container">
//       <div className="checkout-cart">
//         <h2>Your Order</h2>
//         {cart.length === 0 ? (
//           <p>No items in cart.</p>
//         ) : (
//           <div className="cart-list">
//             {cart.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img
//                   src={
//                     item.image?.startsWith("http")
//                       ? item.image
//                       : "https://via.placeholder.com/300?text=Decor+Item"
//                   }
//                   alt={item.name}
//                 />
//                 <div>
//                   <h4>{item.name}</h4>
//                   <p>Qty: {item.qty || 1}</p>
//                   <p>₹{item.price * (item.qty || 1)}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="order-total">
//           <h3>Total: ₹{total}</h3>
//         </div>
//       </div>

//       <div className="checkout-form">
//         <h2>Customer Details</h2>
//         <form>
//           <input type="text" name="name" placeholder="Full Name" value={customer.name} onChange={handleChange} required />
//           <input type="email" name="email" placeholder="Email" value={customer.email} onChange={handleChange} required />
//           <input type="tel" name="phone" placeholder="Phone Number" value={customer.phone} onChange={handleChange} required />
//           <input type="text" name="address1" placeholder="Address Line 1" value={customer.address1} onChange={handleChange} required />
//           <input type="text" name="address2" placeholder="Address Line 2" value={customer.address2} onChange={handleChange} />
//           <div className="form-row">
//             <input type="text" name="city" placeholder="City" value={customer.city} onChange={handleChange} />
//             <input type="text" name="state" placeholder="State" value={customer.state} onChange={handleChange} />
//           </div>
//           <div className="form-row">
//             <input type="text" name="zip" placeholder="ZIP Code" value={customer.zip} onChange={handleChange} />
//             <input type="text" name="country" placeholder="Country" value={customer.country} onChange={handleChange} />
//           </div>
//           <textarea name="notes" placeholder="Special Notes" value={customer.notes} onChange={handleChange}></textarea>

//           <button type="button" onClick={handlePayment}>💳 Pay with Stripe</button>
//           <button type="button" onClick={() => navigate("/cart")}>← Back to Cart</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ChecklistPage;

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ChecklistPage.css";

const ChecklistPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart = [], total = 0 } = location.state || {};

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!customer.name || !customer.email || !customer.phone || !customer.address1) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    try {
      const updatedCart = cart.map((item) => ({
        ...item,
        qty: item.qty || 1,
        image: item.image?.startsWith("http")
          ? item.image
          : "https://via.placeholder.com/300?text=Decor+Item",
      }));

      // ✅ Save order details before redirecting to Stripe
      localStorage.setItem(
        "latestOrder",
        JSON.stringify({
          cart: updatedCart,
          total,
          customer,
          date: new Date().toLocaleString(),
        })
      );

      const response = await fetch("http://localhost:6005/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart: updatedCart }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url; // ✅ Redirect to Stripe
      } else {
        alert(`❌ Payment failed. Backend error: ${JSON.stringify(data)}`);
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("❌ Payment failed. " + error.message);
    }
  };

  return (
    <div className="checkout-container">
      {/* Left Section - Order Summary */}
      <div className="checkout-cart">
        <h2>Your Order</h2>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={
                    item.image?.startsWith("http")
                      ? item.image
                      : "https://via.placeholder.com/300?text=Decor+Item"
                  }
                  alt={item.name}
                />
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.qty || 1}</p>
                  <p>₹{item.price * (item.qty || 1)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="order-total">
          <h3>Total: ₹{total}</h3>
        </div>
      </div>

      {/* Right Section - Customer Details */}
      <div className="checkout-form">
        <h2>Customer Details</h2>
        <form onSubmit={handlePayment}>
          <input type="text" name="name" placeholder="Full Name" value={customer.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={customer.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={customer.phone} onChange={handleChange} required />
          <input type="text" name="address1" placeholder="Address Line 1" value={customer.address1} onChange={handleChange} required />
          <input type="text" name="address2" placeholder="Address Line 2" value={customer.address2} onChange={handleChange} />
          <div className="form-row">
            <input type="text" name="city" placeholder="City" value={customer.city} onChange={handleChange} />
            <input type="text" name="state" placeholder="State" value={customer.state} onChange={handleChange} />
          </div>
          <div className="form-row">
            <input type="text" name="zip" placeholder="ZIP Code" value={customer.zip} onChange={handleChange} />
            <input type="text" name="country" placeholder="Country" value={customer.country} onChange={handleChange} />
          </div>
          <textarea name="notes" placeholder="Special Notes" value={customer.notes} onChange={handleChange}></textarea>

          <button type="submit" className="pay-btn">💳 Pay with Stripe</button>
          <button type="button" className="back-btn" onClick={() => navigate("/cart")}>← Back to Cart</button>
        </form>
      </div>
    </div>
  );
};

export default ChecklistPage;
