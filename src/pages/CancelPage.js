import React from "react";
import "./CancelPage.css";
import { useNavigate } from "react-router-dom";

const CancelPage = () => {
  const navigate = useNavigate();

  return (
    <div className="cancel-container">
      <h2>❌ Payment Cancelled</h2>
      <p>Your payment was not completed. Please try again.</p>
      <button onClick={() => navigate("/cart")}>Go Back to Cart</button>
    </div>
  );
};

export default CancelPage;
