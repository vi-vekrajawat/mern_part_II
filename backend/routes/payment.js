import express from "express";
import crypto from "crypto";
import { razorpay } from "../app.js";

const router = express.Router();

const isMock = () => (process.env.MOCK_RAZORPAY || "false").toLowerCase() === "true";

// Create Razorpay order
router.post("/create-order", async (req, res) => {
  const { amount, currency = "INR", receipt } = req.body;

  try {
    if (isMock()) {
      // return a fake order
      const fakeOrder = {
        id: `order_mock_${Date.now()}`,
        amount,
        currency,
        receipt,
        status: "created"
      };
      return res.json(fakeOrder);
    }

    const order = await razorpay.orders.create({ amount, currency, receipt });
    res.json(order);

  } catch (err) {
    console.error("create-order error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Verify payment
router.post("/verify", (req, res) => {
  if (isMock()) {
    return res.json({ success: true, message: "Mock payment verified" });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto.createHmac("sha256", process.env.RZP_KEY_SECRET)
                                  .update(body.toString())
                                  .digest("hex");

  if (expectedSignature === razorpay_signature) {
    return res.json({ success: true });
  } else {
    return res.status(400).json({ success: false });
  }
});

export default router;
