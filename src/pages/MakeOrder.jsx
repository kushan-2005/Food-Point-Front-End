import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function MakeOrder() {
  const location = useLocation();
  const navigate = useNavigate();
  const category = new URLSearchParams(location.search).get("category") || "";

  const [items, setItems] = useState([]);
  const [cart, setCart] = useState({});
  const [address, setAddress] = useState("");
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    fetch("http://localhost:9000/api/products/all")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = data.data || [];
        // Filter products by the current category
        const filtered = allProducts.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
        setItems(filtered);
      })
      .catch((err) => console.error(err));
  }, [category]);

  const updateCart = (itemName, delta) => {
    setCart((prev) => {
      const current = prev[itemName] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const { [itemName]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemName]: next };
    });
  };

  const total = items.reduce((sum, it) => sum + it.price * (cart[it.name] || 0), 0);
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const handlePlaceOrder = async () => {
    if (!address.trim()) { alert("Please enter delivery address!"); return; }
    if (totalItems === 0) { alert("Please add at least one item!"); return; }

    const id = "ORD" + Math.floor(10000 + Math.random() * 90000);
    const orderPayload = {
      orderId: id,
      category,
      items: Object.entries(cart).map(([name, qty]) => {
        const item = items.find((i) => i.name === name);
        return { name, qty, price: item ? item.price : 0 };
      }),
      total,
      address,
    };

    setLoading(true);
    try {
      const token = localStorage.getItem("mytoken");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      await axios.post("http://localhost:9000/orders/place", orderPayload, { headers });
      
      setOrderId(id);
      setPlaced(true);
    } catch (err) {
      console.error("Server error:", err);
      alert("Failed to place order on server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (placed) {
    return (
      <div style={s.page}>
        <div style={s.successBox}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
          <h2 style={s.successTitle}>Order Placed Successfully!</h2>
          <p style={s.successSub}>Your Order ID is</p>
          <div style={s.orderId}>{orderId}</div>
          <p style={{ color: "#555", fontSize: 14, marginBottom: 24 }}>Save this ID to track your order</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={s.trackBtn} onClick={() => navigate("/track-order")}>Track Order</button>
            <button style={s.payBtn} onClick={() => navigate(`/payment?category=${category}&orderId=${orderId}`)}>Pay Now</button>
            <button style={s.homeBtn} onClick={() => navigate("/")}>Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        {/* Left: Menu */}
        <div style={s.menuSection}>
          <button style={s.backBtn} onClick={() => navigate("/browse")}>← Back</button>
          <h2 style={s.sectionTitle}>🍽️ {category} Menu</h2>
          <p style={s.sectionSub}>Select items and quantity to add to your order</p>

          <div style={s.itemList}>
            {items.length === 0 ? (
              <p style={{ color: "#94a3b8", marginTop: 20 }}>No items available in this category. Add some from the Admin panel!</p>
            ) : (
              items.map((item) => (
                <div key={item.name} style={s.itemCard}>
                  <div style={s.itemInfo}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div>
                        <div style={{...s.itemName, display: 'flex', alignItems: 'center', gap: 8}}>
                          {item.image && <img src={item.image} alt={item.name} style={{width: 40, height: 40, objectFit: 'cover', borderRadius: '8px'}} />}
                          {item.name}
                        </div>
                        <p style={s.itemDesc}>{item.description || item.desc}</p>
                      </div>
                    </div>
                    <p style={s.itemPrice}>₹{item.price}</p>
                  </div>
                  <div style={s.qtyControls}>
                    {cart[item.name] ? (
                      <>
                        <button style={s.qtyBtn} onClick={() => updateCart(item.name, -1)}>−</button>
                        <span style={s.qtyNum}>{cart[item.name]}</span>
                        <button style={s.qtyBtn} onClick={() => updateCart(item.name, 1)}>+</button>
                      </>
                    ) : (
                      <button style={s.addBtn} onClick={() => updateCart(item.name, 1)}>ADD +</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div style={s.summary}>
          <h3 style={s.summaryTitle}>Your Order</h3>

          {totalItems === 0 ? (
            <div style={s.emptyCart}>
              <p style={{ fontSize: 36 }}>🛒</p>
              <p style={{ color: "#94a3b8", fontSize: 14 }}>No items added yet</p>
            </div>
          ) : (
            <>
              {Object.entries(cart).map(([name, qty]) => {
                const item = items.find((i) => i.name === name);
                return (
                  <div key={name} style={s.cartRow}>
                    <div>
                      <p style={s.cartName}>{name}</p>
                      <p style={s.cartQty}>× {qty}</p>
                    </div>
                    <span style={s.cartPrice}>₹{item.price * qty}</span>
                  </div>
                );
              })}
              <div style={s.divider} />
              <div style={s.totalRow}>
                <span style={{ fontWeight: 700 }}>Total</span>
                <span style={{ fontWeight: 800, color: "#ff5733", fontSize: 18 }}>₹{total}</span>
              </div>
            </>
          )}

          <div style={s.addressBox}>
            <label style={s.label}>📍 Delivery Address</label>
            <textarea
              style={s.textarea}
              rows={3}
              placeholder="Enter your full delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <button
            style={{ ...s.placeBtn, opacity: totalItems === 0 || loading ? 0.5 : 1 }}
            onClick={handlePlaceOrder}
            disabled={totalItems === 0 || loading}
          >
            {loading ? "Processing..." : `Place Order (${totalItems} items)`}
          </button>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: 24,
    fontFamily: "'Inter','Segoe UI',sans-serif",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  wrapper: {
    display: "flex",
    gap: 24,
    maxWidth: 1100,
    width: "100%",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  menuSection: {
    flex: 2,
    minWidth: 300,
    background: "#fff",
    borderRadius: 20,
    padding: 28,
    boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
  },
  backBtn: {
    background: "transparent",
    border: "none",
    color: "#ff5733",
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 15,
    padding: 0,
    marginBottom: 16,
  },
  sectionTitle: { margin: "0 0 4px", fontSize: 24, fontWeight: 800, color: "#0f172a" },
  sectionSub: { margin: "0 0 20px", color: "#64748b", fontSize: 14 },
  itemList: { display: "flex", flexDirection: "column", gap: 12 },
  itemCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f8fafc",
    borderRadius: 12,
    padding: "14px 18px",
    border: "1.5px solid #e2e8f0",
  },
  itemInfo: {},
  itemName: { margin: 0, fontWeight: 600, color: "#0f172a", fontSize: 15 },
  itemDesc: { margin: "2px 0 0", color: "#94a3b8", fontSize: 12 },
  itemPrice: { margin: "4px 0 0", color: "#ff5733", fontWeight: 700, fontSize: 14 },
  qtyControls: { display: "flex", alignItems: "center", gap: 10 },
  qtyBtn: {
    width: 32, height: 32, borderRadius: "50%",
    border: "2px solid #ff5733", background: "#fff",
    color: "#ff5733", fontSize: 18, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, lineHeight: 1,
  },
  qtyNum: { fontWeight: 700, fontSize: 16, minWidth: 20, textAlign: "center" },
  addBtn: {
    padding: "8px 18px",
    background: "#fff",
    color: "#ff5733",
    border: "2px solid #ff5733",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 13,
  },
  summary: {
    flex: 1,
    minWidth: 280,
    background: "#0f172a",
    borderRadius: 20,
    padding: 28,
    color: "#fff",
    boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
    position: "sticky",
    top: 24,
  },
  summaryTitle: { margin: "0 0 20px", fontSize: 20, fontWeight: 800 },
  emptyCart: { textAlign: "center", padding: "30px 0" },
  cartRow: {
    display: "flex", justifyContent: "space-between",
    alignItems: "flex-start", marginBottom: 12,
  },
  cartName: { margin: 0, fontSize: 14, fontWeight: 600, color: "#e2e8f0" },
  cartQty: { margin: "2px 0 0", fontSize: 13, color: "#94a3b8" },
  cartPrice: { fontWeight: 700, fontSize: 15, color: "#fff" },
  divider: { borderTop: "1px solid rgba(255,255,255,0.1)", margin: "12px 0" },
  totalRow: { display: "flex", justifyContent: "space-between", marginBottom: 20 },
  addressBox: { marginTop: 20 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#94a3b8", marginBottom: 8 },
  textarea: {
    width: "100%", padding: "12px", borderRadius: 10,
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)", color: "#fff",
    fontSize: 14, resize: "vertical", outline: "none",
    boxSizing: "border-box", fontFamily: "inherit",
  },
  placeBtn: {
    width: "100%", padding: 16, marginTop: 16,
    background: "linear-gradient(135deg,#ff5733,#c0392b)",
    color: "#fff", border: "none", borderRadius: 12,
    fontSize: 16, fontWeight: 700, cursor: "pointer",
    transition: "0.2s",
  },
  // Success
  successBox: {
    maxWidth: 460, margin: "60px auto",
    background: "#fff", borderRadius: 24,
    padding: "48px 40px", textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
  },
  successTitle: { color: "#0f172a", fontSize: 26, fontWeight: 800, margin: "0 0 8px" },
  successSub: { color: "#64748b", margin: "0 0 8px" },
  orderId: {
    background: "#f8fafc", borderRadius: 12, padding: "14px 24px",
    fontWeight: 800, fontSize: 22, letterSpacing: 3,
    color: "#ff5733", display: "inline-block", margin: "4px 0 12px",
    border: "2px dashed #ff5733",
  },
  trackBtn: { padding: "12px 22px", background: "#0f172a", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 },
  payBtn: { padding: "12px 22px", background: "linear-gradient(135deg,#ff5733,#c0392b)", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 },
  homeBtn: { padding: "12px 22px", background: "#f1f5f9", color: "#0f172a", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 },
};
