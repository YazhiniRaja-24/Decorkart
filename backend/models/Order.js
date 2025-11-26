import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
    customerEmail: { type: String },
    amountTotal: { type: Number, required: true },
    currency: { type: String, default: "inr" },
    paymentStatus: { type: String, default: "paid" },
    items: [
      {
        name: String,
        quantity: Number,
        price: Number,
        subtotal: Number,
      },
    ],
    deliveryStart: Date,
    deliveryEnd: Date,
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
