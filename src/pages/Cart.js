
// // import React, { useContext } from "react";
// // import { CartContext } from "../context/CartContext";
// // import "./Cart.css";

// // const Cart = () => {
// //   const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

// //   const totalPrice = cartItems?.reduce(
// //     (acc, item) => acc + item.price * item.quantity,
// //     0
// //   );

// //   const handleCheckout = async () => {
// //     if (!cartItems.length) {
// //       alert("Your cart is empty!");
// //       return;
// //     }

// //     try {
// //       const response = await fetch("http://localhost:6005/create-checkout-session", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({ cart: cartItems }),
// //       });

// //       if (!response.ok) throw new Error("Failed to create checkout session");
// //       const data = await response.json();

// //       if (data.url) window.location.href = data.url;
// //       else alert("Error: No checkout URL returned");
// //     } catch (err) {
// //       console.error("Checkout error:", err);
// //       alert("Payment failed. Please check backend connection.");
// //     }
// //   };

// //   return (
// //     <div className="cart-page">
// //       <h1 className="cart-title">Your Cart 🛍️</h1>

// //       {cartItems.length === 0 ? (
// //         <p className="empty-cart">Your cart is empty!</p>
// //       ) : (
// //         <>
// //           <div className="cart-grid">
// //             {cartItems.map((item) => (
// //               <div key={item.id} className="cart-card">
// //                 <img src={item.image} alt={item.name} className="cart-img" />
// //                 <div className="cart-details">
// //                   <h3>{item.name}</h3>
// //                   <p className="cart-price">₹{item.price}</p>
// //                   <p>Quantity: {item.quantity}</p>
// //                   <p className="cart-subtotal">
// //                     Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
// //                   </p>
// //                   <button
// //                     className="remove-btn"
// //                     onClick={() => removeFromCart(item.id)}
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           <div className="cart-summary">
// //             <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
// //             <div className="cart-buttons">
// //               <button className="clear-btn" onClick={clearCart}>
// //                 Clear Cart
// //               </button>
// //               <button className="checkout-btn" onClick={handleCheckout}>
// //                 Checkout with Stripe 💳
// //               </button>
// //             </div>
// //           </div>
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default Cart;

// import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "./Cart.css";

// const Cart = () => {
//   const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

//   // 🔹 Quantity Controls
//   const increaseQty = (id) => {
//     const updated = cartItems.map((item) =>
//       item.id === id ? { ...item, quantity: item.quantity + 1 } : item
//     );
//     localStorage.setItem("cartItems", JSON.stringify(updated));
//     window.location.reload();
//   };

//   const decreaseQty = (id) => {
//     const updated = cartItems.map((item) =>
//       item.id === id && item.quantity > 1
//         ? { ...item, quantity: item.quantity - 1 }
//         : item
//     );
//     localStorage.setItem("cartItems", JSON.stringify(updated));
//     window.location.reload();
//   };

//   const totalPrice = cartItems?.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   // 💳 Stripe Checkout
//   const handleCheckout = async () => {
//     if (!cartItems.length) {
//       alert("Your cart is empty!");
//       return;
//     }

//     try {
//       const response = await fetch("http://localhost:6005/create-checkout-session", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ cart: cartItems }),
//       });

//       if (!response.ok) throw new Error("Failed to create checkout session");
//       const data = await response.json();

//       if (data.url) window.location.href = data.url;
//       else alert("Error: No checkout URL returned");
//     } catch (err) {
//       console.error("Checkout error:", err);
//       alert("Payment failed. Please check backend connection.");
//     }
//   };

//   return (
//     <div className="cart-page">
//       <h1 className="cart-title">Your Cart 🛍️</h1>

//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty!</p>
//       ) : (
//         <>
//           <div className="cart-grid">
//             {cartItems.map((item) => (
//               <div key={item.id} className="cart-card">
//                 <img src={item.image} alt={item.name} className="cart-img" />
//                 <div className="cart-details">
//                   <h3>{item.name}</h3>
//                   <p className="cart-price">₹{item.price}</p>

//                   {/* 🔹 Quantity Controls */}
//                   <div className="qty-controls">
//                     <button onClick={() => decreaseQty(item.id)}>-</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => increaseQty(item.id)}>+</button>
//                   </div>

//                   <p className="cart-subtotal">
//                     Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
//                   </p>

//                   <button
//                     className="remove-btn"
//                     onClick={() => removeFromCart(item.id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
//             <div className="cart-buttons">
//               <button className="clear-btn" onClick={clearCart}>
//                 Clear Cart
//               </button>
//               <button className="checkout-btn" onClick={handleCheckout}>
//                 Checkout with Stripe 💳
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;

import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:6005/create-checkout-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cart: cartItems }),
        }
      );

      if (!response.ok) throw new Error("Failed to create checkout session");

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("No checkout URL returned");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Payment failed. Check backend connection.");
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">🛍️ Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-msg">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-card">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price (₹)</th>
                  <th>Subtotal (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td className="product-cell">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-img"
                      />
                      <span className="product-name">{item.name}</span>
                    </td>
                    <td>
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="qty-btn"
                      >
                        -
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </td>
                    <td>{item.price}</td>
                    <td>{(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-summary">
              <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
              <div className="cart-actions">
                <button onClick={clearCart} className="clear-btn">
                  Clear Cart
                </button>
                <button onClick={handleCheckout} className="checkout-btn">
                  Checkout with Stripe 💳
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
