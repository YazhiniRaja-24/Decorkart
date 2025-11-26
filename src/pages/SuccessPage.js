

// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import html2pdf from "html2pdf.js";
// import { FaCheckCircle } from "react-icons/fa";
// import "./SuccessPage.css";

// const SuccessPage = () => {
//   const location = useLocation();
//   const [orderData, setOrderData] = useState(null);

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const sessionId = params.get("session_id");

//     // Simulating retrieved data
//     const mockOrder = {
//       id: sessionId,
//       items: [
//         { name: "Mid-Century Modern Sofa", price: 19800, qty: 1 },
//         { name: "Leather Recliner Sofa", price: 28500, qty: 1 },
//         { name: "Scandinavian Two-Seater Sofa", price: 16800, qty: 1 },
//       ],
//     };

//     setOrderData(mockOrder);
//   }, [location]);

//   const handleDownload = () => {
//     const element = document.getElementById("invoice");
//     const opt = {
//       margin: 0.4,
//       filename: `Decorkart_Invoice_${orderData?.id}.pdf`,
//       image: { type: "jpeg", quality: 1 },
//       html2canvas: { scale: 2, useCORS: true },
//       jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
//       pagebreak: { mode: ["avoid-all"] },
//     };
//     html2pdf().set(opt).from(element).save();
//   };

//   if (!orderData) return <h2>Loading...</h2>;

//   const total = orderData.items.reduce((a, b) => a + b.price * b.qty, 0);

//   return (
//     <div className="success-page">
//       <div className="success-container" id="invoice" style={{
//         backgroundColor: "#f6f1e8", // solid beige for PDF
//         color: "#2b1d0e",
//         padding: "40px 60px",
//         borderRadius: "14px",
//         maxWidth: "720px",
//         margin: "auto",
//         boxShadow: "0 0 15px rgba(0,0,0,0.1)",
//         fontFamily: "'Poppins', sans-serif"
//       }}>
//         <h1 style={{ textAlign: "center", color: "#3a2e20" }}>
//           🛋️ Decorkart
//         </h1>
//         <p style={{ textAlign: "center", marginBottom: "10px" }}>
//        Decorkart Interiors Pvt. Ltd. <br /> Coimbatore, Tamil Nadu
//         </p>
//         <hr style={{ border: "1px solid #d8c9a6", margin: "20px 0" }} />
//         <FaCheckCircle
//           style={{ color: "#4caf50", fontSize: "45px", display: "block", margin: "0 auto" }}
//         />
//         <h2 style={{ textAlign: "center", color: "#2f2f2f" }}>
//           Payment Successful!
//         </h2>
//         <p style={{ textAlign: "center", marginBottom: "15px" }}>
//           Thank you for shopping with us 🤎
//         </p>

//         <p><b>Order ID:</b> {orderData.id}</p>

//         <h3 style={{ marginTop: "20px", color: "#3b2d1f" }}>Order Summary</h3>
//         <table style={{
//           width: "100%",
//           borderCollapse: "collapse",
//           marginTop: "10px",
//           fontSize: "0.95rem"
//         }}>
//           <thead>
//             <tr style={{ background: "#e5d6b6" }}>
//               <th style={{ padding: "8px", textAlign: "left" }}>Product</th>
//               <th style={{ padding: "8px", textAlign: "left" }}>Qty</th>
//               <th style={{ padding: "8px", textAlign: "left" }}>Price (₹)</th>
//               <th style={{ padding: "8px", textAlign: "left" }}>Subtotal (₹)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orderData.items.map((item, i) => (
//               <tr key={i}>
//                 <td style={{ padding: "8px" }}>{item.name}</td>
//                 <td style={{ padding: "8px" }}>{item.qty}</td>
//                 <td style={{ padding: "8px" }}>{item.price.toLocaleString()}</td>
//                 <td style={{ padding: "8px" }}>
//                   {(item.price * item.qty).toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <h3 style={{
//           textAlign: "right",
//           marginTop: "10px",
//           color: "#2d2419"
//         }}>Total Paid: ₹{total.toLocaleString()}</h3>

//         <p style={{ marginTop: "20px", color: "#5a4632" }}>
//           <b>Estimated Delivery:</b> <br />
//           🗓️ Wed, 5 Nov 2025 – Fri, 7 Nov 2025
//         </p>

//         <p style={{
//           textAlign: "center",
//           marginTop: "30px",
//           fontStyle: "italic",
//           color: "#5c4630"
//         }}>
//           “Your order brings elegance to your space. Thank you for choosing <b>Decorkart 🤎</b>”
//         </p>

//         <button onClick={handleDownload} className="download-btn">
//           📄 Download Invoice
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SuccessPage;

import React, { useEffect, useState, useRef } from "react";
import Confetti from "react-confetti";
import html2pdf from "html2pdf.js";
import "./SuccessPage.css";

const SuccessPage = () => {
  const [sessionData, setSessionData] = useState(null);
  const invoiceRef = useRef();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");

    if (sessionId) {
      fetch(`http://localhost:6005/get-session?session_id=${sessionId}`)
        .then((res) => res.json())
        .then((data) => setSessionData(data))
        .catch((err) => console.error("Error fetching session:", err));
    }
  }, []);

  if (!sessionData) {
    return <p className="loading">Loading your order details...</p>;
  }

  const deliveryStart = new Date();
  const deliveryEnd = new Date();
  deliveryEnd.setDate(deliveryStart.getDate() + 2);

  const formatDate = (date) =>
    date.toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const lineItems = sessionData.line_items?.data || [];

  // ✅ Generate invoice as PDF
  const downloadInvoice = () => {
    const element = invoiceRef.current;
    const opt = {
      margin: 0.5,
      filename: `Decorkart_Invoice_${sessionData.id}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().from(element).set(opt).save();
  };

  return (
    <div className="success-wrapper">
      <Confetti recycle={false} numberOfPieces={200} />

      <div className="success-container" ref={invoiceRef}>
        {/* 🏠 Header */}
        <div className="invoice-header">
          <h2>🛋️ Decorkart</h2>
          <p>Chic Home Interiors Pvt. Ltd.<br />Coimbatore, Tamil Nadu</p>
          <hr />
        </div>

        <div className="tick-mark">✅</div>
        <h2 className="title">Payment Successful!</h2>
        <p className="subtitle">Thank you for shopping with us 🤎</p>

        {/* 🔹 Order ID */}
        <div className="order-box">
          <p><strong>Order ID:</strong> {sessionData.id}</p>
        </div>

        {/* 📦 Progress Bar */}
        <div className="order-progress">
          <span className="completed">Order Placed</span>
          <span className="completed">Processing</span>
          <span>Shipped</span>
          <span>Out for Delivery</span>
          <span>Delivered</span>
        </div>

        {/* 🧾 Order Summary */}
        <div className="summary-section">
          <h3>Order Summary</h3>
          <table className="summary-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price (₹)</th>
                <th>Subtotal (₹)</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>{(item.price.unit_amount / 100).toLocaleString()}</td>
                  <td>
                    {(
                      (item.price.unit_amount / 100) * item.quantity
                    ).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="total">
            <h3>
              Total Paid: ₹{(sessionData.amount_total / 100).toLocaleString()}
            </h3>
          </div>

          {/* 🚚 Delivery Info */}
          <div className="delivery-box">
            <h4>Estimated Delivery:</h4>
            <p>
              📦 {formatDate(deliveryStart)} – {formatDate(deliveryEnd)}
            </p>
          </div>
        </div>

        {/* 💌 Message */}
        <p className="thank-msg">
          “Your order brings elegance to your space.  
          Thank you for choosing <strong>Decorkart</strong> 🤎”
        </p>

        {/* 🧾 Download Invoice */}
        <button className="invoice-btn" onClick={downloadInvoice}>
          Download Invoice 🧾
        </button>

        {/* 🌐 Share Section */}
        <div className="share-section">
          <p>Share your purchase with friends:</p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">📘</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
            <a
              href="https://wa.me/?text=I just ordered something amazing from Decorkart!"
              target="_blank"
              rel="noreferrer"
            >
              💚
            </a>
          </div>
        </div>

        {/* 🏡 Buttons */}
        <div className="button-group">
          <button
            className="home-btn"
            onClick={() => (window.location.href = "/")}
          >
            Back to Home 🏠
          </button>
          <button
            className="continue-btn"
            onClick={() => (window.location.href = "/shop")}
          >
            Continue Shopping 🛋️
          </button>
        </div>

        <p className="footer-note">
          🧾 This is your official receipt <br />
          Order placed on {new Date().toDateString()}
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;
