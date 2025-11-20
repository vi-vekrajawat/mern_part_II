import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Razorpay from "razorpay";
import dotenv from "dotenv";
import paymentRoutes from "./routes/payment.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RZP_KEY_ID,        // Add your key_id in .env
  key_secret: process.env.RZP_KEY_SECRET // Add your key_secret in .env
});

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/paymentIntegration")
  .then(() => {
    console.log("✅ MongoDB Connected");

    // Routes
    app.use("/api/payment", paymentRoutes);

    // Start server
    app.listen(3000, () => {
      console.log("🚀 Server Started on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });

export { razorpay };
