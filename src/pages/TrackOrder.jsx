import React, { useState, useEffect } from "react";
import axios from "axios";

const statusSteps = ["Order Confirmed", "Paid Successfully", "Preparing Food", "Out for Delivery", "Delivered"];

const statusIcon = {
  "Paid Successfully": "💳",
  "Order Confirmed": "✅",
  "Preparing Food": "👨‍🍳",
  "Out for Delivery": "🛵",
  "Delivered": "🎉",
};

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [previousOrders, setPreviousOrders] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    fetchPreviousOrders();
  }, []);

  const fetchPreviousOrders = async () => {
    const token = localStorage.getItem("mytoken");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:9000/orders/my-orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setPreviousOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Error fetching previous orders:", err);
    }
  };

  const trackOrder = async (idFromList) => {
    const idToTrack = typeof idFromList === 'string' ? idFromList : orderId.trim();
    if (typeof idFromList === 'string') setOrderId(idToTrack);

    setError("");
    setOrder(null);
    if (!idToTrack) { setError("Please enter an Order ID."); return; }

    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:9000/orders/track/${idToTrack}`);
      if (res.data.success) {
        const serverOrder = res.data.order;
        setOrder({
          id: serverOrder.orderId,
          category: serverOrder.category,
          total: serverOrder.total,
          status: serverOrder.status,
          items: serverOrder.items,
          address: serverOrder.address,
          time: new Date(serverOrder.createdAt).toLocaleString()
        });
      } else {
        setError("No order found with this ID.");
      }
    } catch (err) {
      console.error("Tracking error:", err);
      setError("No order found or server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const currentStep = order ? statusSteps.indexOf(order.status) : -1;

  return (
    <div style={s.page}>
      <div style={s.container}>
        {/* Header */}
        <div style={s.header}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🛵</div>
          <h1 style={s.title}>Track Your Order</h1>
          <p style={s.subtitle}>Enter your Order ID to see real-time status</p>
        </div>

        {/* Search Box */}
        <div style={s.searchBox}>
          <input
            style={s.input}
            type="text"
            placeholder="e.g. ORD12345"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && trackOrder()}
          />
          <button style={{ ...s.trackBtn, opacity: loading ? 0.7 : 1 }} onClick={trackOrder} disabled={loading}>
            {loading ? "Searching..." : "Track →"}
          </button>
        </div>

        {error && (
          <div style={s.errorBox}>⚠️ {error}</div>
        )}

        {/* Order Details */}
        {order && (
          <div style={s.resultCard}>
            {/* Order Meta */}
            <div style={s.orderMeta}>
              <div>
                <p style={s.metaLabel}>Order ID</p>
                <p style={s.metaValue}>{order.id}</p>
              </div>
              <div>
                <p style={s.metaLabel}>Category</p>
                <p style={s.metaValue}>{order.category}</p>
              </div>
              <div>
                <p style={s.metaLabel}>Total</p>
                <p style={{ ...s.metaValue, color: "#ff5733" }}>₹{order.total}</p>
              </div>
              <div>
                <p style={s.metaLabel}>Placed On</p>
                <p style={s.metaValue}>{order.time || "—"}</p>
              </div>
            </div>

            {/* Status Stepper */}
            <h3 style={s.statusTitle}>Order Status</h3>
            <div style={s.stepper}>
              {statusSteps.map((step, idx) => {
                const done = idx <= currentStep;
                const active = idx === currentStep;
                return (
                  <div key={step} style={s.stepWrap}>
                    {idx < statusSteps.length - 1 && (
                      <div style={{ ...s.connector, background: done && idx < currentStep ? "#22c55e" : "#e2e8f0" }} />
                    )}
                    <div style={{ ...s.stepCircle, background: done ? "#22c55e" : "#e2e8f0", transform: active ? "scale(1.2)" : "scale(1)", boxShadow: active ? "0 0 0 6px rgba(34,197,94,0.2)" : "none" }}>
                      <span style={{ fontSize: 18 }}>{statusIcon[step]}</span>
                    </div>
                    <p style={{ ...s.stepLabel, fontWeight: active ? 700 : 400, color: done ? "#0f172a" : "#94a3b8" }}>
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Items */}
            {order.items && order.items.length > 0 && (
              <>
                <h3 style={{ ...s.statusTitle, marginTop: 24 }}>Items Ordered</h3>
                <div style={s.itemsList}>
                  {order.items.map((it, i) => (
                    <div key={i} style={s.itemRow}>
                      <span>🍽️ {it.name}</span>
                      <span style={s.qtyBadge}>× {it.qty}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Address */}
            {order.address && (
              <div style={s.addressBox}>
                <span style={{ color: "#ff5733" }}>📍</span> {order.address}
              </div>
            )}
          </div>
        )}

        {/* Previous Orders Section */}
        {previousOrders.length > 0 && (
          <div style={{ ...s.resultCard, marginTop: 40, borderTop: '4px solid #ff5733' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#0f172a' }}>📋 Previous Orders</h3>
              <span style={{ fontSize: 13, color: '#64748b', background: '#f1f5f9', padding: '4px 12px', borderRadius: 20 }}>{previousOrders.length} Orders</span>
            </div>
            <div style={s.orderListScroll}>
              {previousOrders.map((prev) => {
                const isHovered = hoveredId === prev._id;
                return (
                  <div 
                    key={prev._id} 
                    style={{ 
                      ...s.prevOrderCard, 
                      borderColor: isHovered ? '#ff5733' : '#e2e8f0',
                      transform: isHovered ? 'translateY(-2px)' : 'none',
                      boxShadow: isHovered ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                    }} 
                    onClick={() => trackOrder(prev.orderId)}
                    onMouseEnter={() => setHoveredId(prev._id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                      <div>
                        <span style={s.prevId}>#{prev.orderId}</span>
                        <p style={s.prevDate}>{new Date(prev.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div style={{ 
                        ...s.prevBadge, 
                        background: ['Delivered', 'Paid Successfully'].includes(prev.status) ? '#dcfce7' : '#fff7ed', 
                        color: ['Delivered', 'Paid Successfully'].includes(prev.status) ? '#166534' : '#9a3412' 
                      }}>
                        {prev.status}
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <div style={s.prevItems}>
                        {prev.items.slice(0, 2).map((it, i) => (
                          <span key={i}>{it.name}{i < 1 && prev.items.length > 1 ? ', ' : ''}</span>
                        ))}
                        {prev.items.length > 2 && <span> +{prev.items.length - 2} more</span>}
                      </div>
                      <div style={s.prevTotal}>₹{prev.total}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {localStorage.getItem("mytoken") && previousOrders.length === 0 && (
          <div style={{ ...s.tip, marginTop: 40 }}>
            <p style={{ margin: 0, color: "#64748b", fontSize: 14 }}>
              🍔 You haven't made any orders yet. <span style={{ color: '#ff5733', fontWeight: 600, cursor: 'pointer' }} onClick={() => window.location.href = '/browse'}>Order something delicious!</span>
            </p>
          </div>
        )}

        {!localStorage.getItem("mytoken") && (
          <div style={{ ...s.tip, marginTop: 20 }}>
            <p style={{ margin: 0, color: "#64748b", fontSize: 14 }}>
              🔑 <span style={{ color: '#ff5733', fontWeight: 600, cursor: 'pointer' }} onClick={() => window.location.href = '/mylogin'}>Login</span> to see your complete order history.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "40px 16px",
    fontFamily: "'Inter','Segoe UI',sans-serif",
  },
  container: {
    maxWidth: 720,
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: 36,
  },
  title: { fontSize: 32, fontWeight: 800, color: "#0f172a", margin: "0 0 8px" },
  subtitle: { color: "#64748b", fontSize: 16, margin: 0 },
  searchBox: {
    display: "flex",
    gap: 12,
    background: "#fff",
    borderRadius: 16,
    padding: 8,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: "14px 18px",
    border: "2px solid #e2e8f0",
    borderRadius: 10,
    fontSize: 16,
    outline: "none",
    fontFamily: "inherit",
    letterSpacing: 1,
  },
  trackBtn: {
    padding: "14px 28px",
    background: "linear-gradient(135deg,#ff5733,#c0392b)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 16,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  errorBox: {
    background: "#fef2f2",
    border: "1.5px solid #fca5a5",
    borderRadius: 12,
    padding: "14px 18px",
    color: "#dc2626",
    fontSize: 15,
    marginBottom: 20,
  },
  resultCard: {
    background: "#fff",
    borderRadius: 20,
    padding: 28,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
  },
  orderMeta: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))",
    gap: 16,
    background: "#f8fafc",
    borderRadius: 12,
    padding: 20,
    marginBottom: 28,
  },
  metaLabel: { margin: "0 0 4px", fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 },
  metaValue: { margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" },
  statusTitle: { margin: "0 0 24px", fontSize: 17, fontWeight: 700, color: "#0f172a" },
  stepper: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    position: "relative",
    marginBottom: 8,
    gap: 4,
  },
  stepWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    flex: 1,
  },
  connector: {
    position: "absolute",
    top: 22,
    right: "-50%",
    width: "100%",
    height: 3,
    zIndex: 0,
    transition: "background 0.3s",
  },
  stepCircle: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    transition: "all 0.3s",
    marginBottom: 8,
  },
  stepLabel: {
    fontSize: 11,
    textAlign: "center",
    lineHeight: 1.3,
    maxWidth: 80,
  },
  itemsList: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    background: "#f8fafc",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 14,
    color: "#0f172a",
  },
  qtyBadge: {
    background: "#e2e8f0",
    borderRadius: 6,
    padding: "2px 10px",
    fontWeight: 700,
    fontSize: 13,
  },
  addressBox: {
    background: "#f8fafc",
    borderRadius: 10,
    padding: "12px 16px",
    color: "#475569",
    fontSize: 14,
    marginTop: 8,
  },
  tip: {
    textAlign: "center",
    background: "#fff",
    borderRadius: 16,
    padding: "28px 24px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
  },
  orderListScroll: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    maxHeight: 400,
    overflowY: "auto",
    paddingRight: 8,
  },
  prevOrderCard: {
    padding: 18,
    borderRadius: 16,
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    background: '#fff',
  },
  prevId: { fontSize: 15, fontWeight: 700, color: '#0f172a' },
  prevDate: { margin: '2px 0 0', fontSize: 12, color: '#94a3b8' },
  prevBadge: {
    padding: '4px 10px',
    borderRadius: 8,
    fontSize: 11,
    fontWeight: 700,
    height: 'fit-content'
  },
  prevItems: { fontSize: 13, color: '#64748b', maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  prevTotal: { fontSize: 16, fontWeight: 800, color: '#ff5733' }
};
