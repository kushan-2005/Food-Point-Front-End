import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

  const allTags = ["All", "Popular", "Trending", "Meals", "Quick Bites", "Desserts", "Drinks", "Healthy"];

export default function BrowseCategory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:9000/api/categories/all")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.data || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const filtered = categories.filter((cat) => {
    const matchSearch = cat.name.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === "All" || cat.tag === activeTag || !cat.tag;
    return matchSearch && matchTag;
  });

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <h1 style={s.title}>🍽️ Browse Categories</h1>
        <p style={s.subtitle}>Explore our wide range of delicious food categories</p>

        {/* Search Bar */}
        <div style={s.searchWrap}>
          <span style={s.searchIcon}>🔍</span>
          <input
            style={s.searchInput}
            type="text"
            placeholder="Search for food categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button style={s.clearBtn} onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Filter Tags */}
        <div style={s.tagRow}>
          {allTags.map((tag) => (
            <button
              key={tag}
              style={{ ...s.tag, ...(activeTag === tag ? s.tagActive : {}) }}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p style={s.resultCount}>
        Showing <strong>{filtered.length}</strong> categories
      </p>

      {/* Category Grid */}
      {filtered.length === 0 ? (
        <div style={s.noResult}>
          <p style={{ fontSize: 48 }}>🤔</p>
          <p style={{ color: "#555", fontSize: 18 }}>No categories found for "<strong>{search}</strong>"</p>
          <button style={s.resetBtn} onClick={() => { setSearch(""); setActiveTag("All"); }}>Reset Filters</button>
        </div>
      ) : (
        <div style={s.grid}>
          {filtered.map((cat, index) => (
            <div
              key={index}
              style={s.card}
              onClick={() => navigate(`/makeorder?category=${cat.name}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
              }}
            >
              <div style={s.imgWrap}>
                <img src={cat.image || cat.img} alt={cat.name} style={s.img} />
                <span style={s.badge}>{cat.tag || "New"}</span>
              </div>
              <div style={s.cardBody}>
                <h3 style={s.catName}>{cat.name}</h3>
                <p style={s.catDesc}>{cat.desc || "Explore delicious items in this category."}</p>
                <button style={s.orderBtn}>Order Now →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    paddingBottom: 60,
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  header: {
    background: "linear-gradient(135deg, #ff5733 0%, #c0392b 100%)",
    padding: "48px 24px 32px",
    textAlign: "center",
  },
  title: { color: "#fff", fontSize: 36, fontWeight: 800, margin: "0 0 8px" },
  subtitle: { color: "rgba(255,255,255,0.85)", fontSize: 16, margin: "0 0 28px" },
  searchWrap: {
    maxWidth: 560,
    margin: "0 auto 20px",
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 16,
    fontSize: 18,
    pointerEvents: "none",
  },
  searchInput: {
    width: "100%",
    padding: "16px 48px 16px 48px",
    borderRadius: 14,
    border: "none",
    fontSize: 16,
    outline: "none",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
    boxSizing: "border-box",
  },
  clearBtn: {
    position: "absolute",
    right: 14,
    background: "#ddd",
    border: "none",
    borderRadius: "50%",
    width: 26,
    height: 26,
    cursor: "pointer",
    fontSize: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  tagRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 4,
  },
  tag: {
    padding: "8px 18px",
    borderRadius: 20,
    border: "2px solid rgba(255,255,255,0.5)",
    background: "transparent",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13,
    transition: "all 0.2s",
  },
  tagActive: {
    background: "#fff",
    color: "#ff5733",
    border: "2px solid #fff",
  },
  resultCount: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 14,
    margin: "20px 0 0",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 24,
    maxWidth: 1200,
    margin: "20px auto 0",
    padding: "0 24px",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  imgWrap: { position: "relative" },
  img: { width: "100%", height: 180, objectFit: "cover", display: "block" },
  badge: {
    position: "absolute",
    top: 12,
    left: 12,
    background: "#ff5733",
    color: "#fff",
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 0.5,
  },
  cardBody: { padding: "16px 18px 18px" },
  catName: { margin: "0 0 6px", fontSize: 17, fontWeight: 700, color: "#0f172a" },
  catDesc: { margin: "0 0 14px", fontSize: 13, color: "#64748b", lineHeight: 1.5 },
  orderBtn: {
    padding: "9px 20px",
    background: "linear-gradient(135deg, #ff5733, #c0392b)",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 13,
    width: "100%",
  },
  noResult: { textAlign: "center", padding: "60px 20px" },
  resetBtn: {
    marginTop: 16,
    padding: "12px 28px",
    background: "#ff5733",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 15,
  },
};