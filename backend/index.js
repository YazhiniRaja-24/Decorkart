// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import Stripe from "stripe";

// dotenv.config();

// const app = express();
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// app.use(
//   cors({
//     origin: process.env.CLIENT_URL,
//     methods: ["GET", "POST"],
//   })
// );
// app.use(express.json());

// // ✅ Create checkout session
// app.post("/create-checkout-session", async (req, res) => {
//   try {
//     const { cart } = req.body;

//     if (!cart || cart.length === 0) {
//       return res.status(400).json({ error: "No items in cart" });
//     }

//     const lineItems = cart.map((item) => ({
//       price_data: {
//         currency: "inr",
//         product_data: {
//           name: item.name,
//           images: [
//             item.image && item.image.startsWith("http")
//               ? item.image
//               : "https://via.placeholder.com/300",
//           ],
//         },
//         unit_amount: Math.round(item.price * 100),
//       },
//       quantity: item.quantity || 1,
//     }));

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       mode: "payment",
//       line_items: lineItems,
//       success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${process.env.CLIENT_URL}/cart`,
//     });

//     res.json({ id: session.id, url: session.url });
//   } catch (error) {
//     console.error("❌ Stripe Error:", error.message);
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ For Success Page details
// app.get("/get-session", async (req, res) => {
//   try {
//     const { session_id } = req.query;
//     if (!session_id) return res.status(400).json({ error: "Session ID missing" });

//     const session = await stripe.checkout.sessions.retrieve(session_id, {
//       expand: ["line_items"],
//     });

//     res.json(session);
//   } catch (error) {
//     console.error("❌ Error fetching session:", error.message);
//     res.status(500).json({ error: error.message });
//   }
// });

// const PORT = process.env.PORT || 6005;
// app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Stripe from "stripe";
import Order from "./models/Order.js";

dotenv.config();
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ Create checkout session
app.post("/create-checkout-session", async (req, res) => {
  try {
    const { cart } = req.body;

    if (!cart || cart.length === 0)
      return res.status(400).json({ error: "No items in cart" });

    const lineItems = cart.map((item) => {
      const price = Number(item.price?.toString().replace("₹", "").trim()) || 0;
      return {
        price_data: {
          currency: "inr",
          product_data: {
            name: item.name,
            images: [
              item.image && item.image.startsWith("http")
                ? item.image
                : "https://via.placeholder.com/300",
            ],
          },
          unit_amount: Math.round(price * 100),
        },
        quantity: item.quantity || 1,
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:3000/cancel",
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error("❌ Stripe Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Fetch Session & Save Order in MongoDB
app.get("/get-session", async (req, res) => {
  try {
    const { session_id } = req.query;
    if (!session_id)
      return res.status(400).json({ error: "Session ID missing" });

    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"],
    });

    // 💾 Save order in MongoDB if not already saved
    const existingOrder = await Order.findOne({ sessionId: session.id });
    if (!existingOrder) {
      const deliveryStart = new Date();
      const deliveryEnd = new Date();
      deliveryEnd.setDate(deliveryStart.getDate() + 2);

      const items = session.line_items.data.map((item) => ({
        name: item.description,
        quantity: item.quantity,
        price: item.price.unit_amount / 100,
        subtotal: (item.price.unit_amount / 100) * item.quantity,
      }));

      const order = new Order({
        sessionId: session.id,
        customerEmail: session.customer_details?.email || "guest@unknown.com",
        amountTotal: session.amount_total / 100,
        currency: session.currency,
        paymentStatus: session.payment_status,
        items,
        deliveryStart,
        deliveryEnd,
      });

      await order.save();
      console.log("✅ Order saved to MongoDB");
    }

    res.json(session);
  } catch (err) {
    console.error("❌ Error fetching session:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 6005;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
