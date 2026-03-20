import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import scannerImg from "../assets/scanner.jpeg";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category") || "Special Combo";
  const orderId = queryParams.get("orderId") || "";

  const [txnId, setTxnId] = useState("");
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderAmount, setOrderAmount] = useState(262.50);

  useEffect(() => {
    // Fetch real order details from the server if orderId exists
    const fetchOrderDetails = async () => {
      if (!orderId) return;
      
      try {
        const res = await axios.get(`http://localhost:9000/orders/track/${orderId}`);
        if (res.data.success) {
          setOrderAmount(res.data.order.total);
        }
      } catch (err) {
        console.error("Error fetching order details, using default or remaining as is:", err);
      }
    };
    
    fetchOrderDetails();
  }, [orderId]);

  const handlePay = async () => {
    if (txnId.trim().length !== 12) {
      alert("Please enter a valid 12-digit Transaction ID to proceed.");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("mytoken");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const payload = {
        orderId: orderId || "GUEST_" + Date.now(),
        amount: orderAmount,
        method: "qr",
        transactionId: txnId.trim()
      };

      await axios.post("http://localhost:9000/payment/save", payload, { headers });
      
      setPaid(true);
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed: " + (error.response?.data?.message || "Server unreachable"));
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div style={styles.page}>
        <div style={styles.successCard}>
          <div style={styles.checkCircle}>
            <svg viewBox="0 0 52 52" style={{ width: 60, height: 60 }}>
              <circle cx="26" cy="26" r="25" fill="none" stroke="#fff" strokeWidth="2" />
              <path fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M14 27 l8 8 l16-16" />
            </svg>
          </div>
          <h2 style={{ color: "#fff", margin: "16px 0 8px", fontSize: 26 }}>Payment Successful!</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", margin: "0 0 24px", fontSize: 15 }}>
            Your order for <strong>{category}</strong> has been confirmed.
          </p>
          <button style={styles.successBtn} onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>

        {/* LEFT — Order Summary */}
        <div style={styles.summary}>
          <div style={styles.summaryTop}>
            <span style={styles.summaryLabel}>Order Summary</span>
            <span style={styles.orderBadge}>1 item</span>
          </div>
          <div style={styles.summaryItem}>
            <div style={styles.itemIcon}>🍽️</div>
            <div>
              <p style={styles.itemName}>{category}</p>
              <p style={styles.itemSub}>Freshly prepared</p>
            </div>
            <span style={styles.itemPrice}>₹{orderAmount.toFixed(2)}</span>
          </div>
          <div style={styles.divider} />
          <div style={styles.summaryRow}><span>Subtotal</span><span>₹{orderAmount.toFixed(2)}</span></div>
          <div style={styles.summaryRow}><span>Delivery Fee</span><span style={{ color: "#22c55e" }}>FREE</span></div>
          <div style={styles.summaryRow}><span>Tax (5%)</span><span>₹{(orderAmount * 0.05).toFixed(2)}</span></div>
          <div style={styles.divider} />
          <div style={{ ...styles.summaryRow, fontWeight: "bold", fontSize: 18 }}>
            <span>Total</span><span style={{ color: "#ff5733" }}>₹{(orderAmount * 1.05).toFixed(2)}</span>
          </div>
          <div style={styles.secureNote}>
            <span>🔒</span> 128-bit SSL Secure Payment
          </div>
        </div>

        {/* RIGHT — Payment Form */}
        <div style={styles.payForm}>
          <h2 style={styles.payTitle}>Scan & Pay</h2>
          <p style={styles.paySubtitle}>Finish your payment quickly by scanning the QR code</p>

          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={styles.qrWrapper}>
              <img 
                src={scannerImg} 
                alt="Payment QR Code" 
                style={styles.qrImage} 
              />
            </div>
            <p style={{ color: "#0f172a", margin: "12px 0 4px", fontWeight: 700, fontSize: 16 }}>Scan with any UPI App</p>
            <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>GPay · PhonePe · Paytm · BHIM</p>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Transaction ID <span style={{ color: "#ff5733" }}>*</span></label>
              <input 
                style={{ 
                  ...styles.input, 
                  borderColor: txnId.length > 0 && txnId.length !== 12 ? "#ff5733" : "#e2e8f0" 
                }} 
                placeholder="Enter 12-digit Ref Number"
                value={txnId} 
                onChange={(e) => setTxnId(e.target.value.replace(/\D/g, "").slice(0, 12))} 
              />
              <p style={{ fontSize: 11, color: txnId.length > 0 && txnId.length !== 12 ? "#ff5733" : "#94a3b8", marginTop: 6, textAlign: "left" }}>
                {txnId.length > 0 && txnId.length !== 12 
                  ? `Exactly 12 digits required (${txnId.length}/12)` 
                  : "Required: Enter the 12-digit reference number from your UPI app."}
              </p>
            </div>
          </div>

          <button 
            style={{ 
              ...styles.payBtn, 
              opacity: (loading || txnId.length !== 12) ? 0.6 : 1,
              cursor: (loading || txnId.length !== 12) ? "not-allowed" : "pointer" 
            }} 
            onClick={handlePay} 
            disabled={loading || txnId.length !== 12}
          >
            {loading ? (
              <span style={styles.spinner}>⏳ Processing...</span>
            ) : (
              txnId.length === 12 ? `Verify & Pay ₹${(orderAmount * 1.05).toFixed(2)} →` : "Enter ID to Pay"
            )}
          </button>

          <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 12, marginTop: 18 }}>
            🔒 Your security is our priority. All transactions are encrypted.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "30px 16px",
    fontFamily: "'Inter', sans-serif",
  },
  wrapper: {
    display: "flex",
    gap: 0,
    maxWidth: 860,
    width: "100%",
    borderRadius: 24,
    overflow: "hidden",
    boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
  },
  summary: {
    background: "#0f172a",
    color: "#fff",
    padding: "40px 32px",
    width: 300,
    minWidth: 260,
    flexShrink: 0,
  },
  summaryTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  summaryLabel: {
    fontSize: 18,
    fontWeight: 700,
  },
  orderBadge: {
    background: "#ff5733",
    color: "#fff",
    borderRadius: 20,
    padding: "3px 12px",
    fontSize: 12,
    fontWeight: 600,
  },
  summaryItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: "14px 16px",
    marginBottom: 20,
  },
  itemIcon: { fontSize: 28 },
  itemName: { margin: 0, fontWeight: 600, color: "#fff", fontSize: 14 },
  itemSub: { margin: "2px 0 0", color: "#94a3b8", fontSize: 12 },
  itemPrice: { marginLeft: "auto", fontWeight: 700, color: "#ff5733", fontSize: 15, whiteSpace: "nowrap" },
  divider: { borderTop: "1px solid rgba(255,255,255,0.1)", margin: "16px 0" },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    color: "#cbd5e1",
    fontSize: 14,
    marginBottom: 10,
  },
  secureNote: {
    marginTop: 28,
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "#64748b",
    fontSize: 12,
  },
  payForm: {
    background: "#fff",
    flex: 1,
    padding: "40px 48px",
  },
  payTitle: {
    margin: "0 0 6px",
    fontSize: 28,
    fontWeight: 800,
    color: "#0f172a",
  },
  paySubtitle: {
    margin: "0 0 32px",
    color: "#64748b",
    fontSize: 15,
    lineHeight: 1.5,
  },
  formGroup: { marginBottom: 16 },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#374151",
    marginBottom: 8,
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "13px 16px",
    borderRadius: 12,
    border: "2px solid #e2e8f0",
    fontSize: 15,
    boxSizing: "border-box",
    outline: "none",
    transition: "border 0.2s",
    color: "#0f172a",
    background: "#fff",
  },
  qrWrapper: {
    display: "inline-block",
    padding: 12,
    background: "#fff",
    border: "2px solid #e2e8f0",
    borderRadius: 16,
    marginBottom: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    overflow: "hidden",
    width: 220,
    height: 220,
  },
  qrImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  payBtn: {
    width: "100%",
    padding: "18px",
    background: "linear-gradient(135deg, #ff5733, #c0392b)",
    color: "#fff",
    border: "none",
    borderRadius: 14,
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 8,
    boxShadow: "0 8px 25px rgba(255,87,51,0.4)",
    transition: "all 0.2s",
    letterSpacing: 0.5,
  },
  successCard: {
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    borderRadius: 24,
    padding: "60px 50px",
    textAlign: "center",
    maxWidth: 420,
    width: "100%",
    boxShadow: "0 30px 80px rgba(34, 197, 94, 0.4)",
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
  },
  successBtn: {
    padding: "14px 40px",
    background: "#fff",
    color: "#16a34a",
    border: "none",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
  },
  spinner: { opacity: 0.9 },
};