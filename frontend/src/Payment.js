// src/components/Payment.js
import React, { useState } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:3000";

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Razorpay SDK failed to load."));
    document.body.appendChild(script);
  });
}

export default function Payment() {
  const [amount, setAmount] = useState("100"); // rupees
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      // 1) create order on backend (amount in paise)
      const amountInPaise = Math.round(parseFloat(amount || 0) * 100);
      if (!amountInPaise || amountInPaise <= 0) {
        alert("Enter a valid amount");
        setLoading(false);
        return;
      }

      const createRes = await axios.post(`${API_BASE}/api/payment/create-order`, {
        amount: amountInPaise,
        currency: "INR",
        receipt: `receipt_${Date.now()}`
      });

      const order = createRes.data;
      if (!order || !order.id) {
        throw new Error("Invalid order response from server");
      }

      // 2) ensure Razorpay script loaded
      await loadRazorpayScript();

      // 3) open checkout
      const options = {
        key: process.env.REACT_APP_RZP_KEY_ID || "YOUR_PUBLIC_KEY_HERE", // public key
        amount: order.amount,
        currency: order.currency,
        name: "School Payment",
        description: "Fees / Donation",
        order_id: order.id,
        handler: async function (response) {
          // response contains: razorpay_payment_id, razorpay_order_id, razorpay_signature
          try {
            // 4) verify on backend
            const verifyRes = await axios.post(`${API_BASE}/api/payment/verify`, response);
            if (verifyRes.data && verifyRes.data.success) {
              alert("Payment verified & successful ✅");
            } else {
              alert("Payment verification failed ❌");
            }
          } catch (err) {
            console.error("Verify error:", err);
            alert("Verification request failed");
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: ""
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        console.error("Payment failed: ", response.error);
        alert(`Payment failed: ${response.error.description || "Unknown error"}`);
      });

      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Payment flow error: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "30px auto", padding: 16, border: "1px solid #ddd", borderRadius: 6 }}>
      <h2>Pay Fees</h2>
      <div style={{ marginBottom: 12 }}>
        <label>Amount (INR): </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: 6, width: "100%", boxSizing: "border-box" }}
        />
      </div>
      <button onClick={handlePayment} disabled={loading} style={{ padding: "10px 16px", cursor: "pointer" }}>
        {loading ? "Processing..." : "Pay Now"}
      </button>
      <p style={{ marginTop: 12, fontSize: 13, color: "#666" }}>
        Note: Do not put your <b>RZP_KEY_SECRET</b> in frontend. Use server for secret operations.
      </p>
    </div>
  );
}
