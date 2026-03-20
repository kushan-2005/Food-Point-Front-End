import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetch("http://localhost:9000/api/products/all")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleOrder = (cat) => {
    navigate(`/makeorder?category=${cat}`);
  };

  return (
    <div className="home-container">
      {/* HERO SECTION with Overlay */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Delicious Food Delivered Fast</h1>
          <p>Order your favorite meals anytime, anywhere.</p>
          <button className="cta-btn" onClick={() => navigate("/browse")}>
            Explore Menu →
          </button>
        </div>
      </div>

      {/* FOOD ITEMS SECTION */}
      <div className="food-section">
        <h2 className="food-title">Popular Dishes</h2>
        <div className="food-grid">
          {foods.map((food, index) => (
            <div key={index} className="food-card">
              <div className="food-img-container">
                <img src={food.image} alt={food.name} />
                <div className="food-badge">{food.brand}</div>
              </div>
              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.description}</p>
                <div className="food-card-bottom">
                  <span className="food-price">₹{food.price}</span>
                  <button className="order-btn" onClick={() => handleOrder(food.category)}>
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}