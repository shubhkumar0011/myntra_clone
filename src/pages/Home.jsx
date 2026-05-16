import React from "react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import CategorySection from "../components/CategorySection";
import ProductGrid from "../components/ProductGrid";
import { newArrivals, trendingProducts, dealsOfTheDay } from "../services/mockData";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Category Section */}
      <CategorySection />

      {/* New Arrivals Section */}
      <section className="product-section">
        <div className="section-container">
          <div className="section-header">
            <h2>NEW ARRIVALS</h2>
            <Link to="/products?sort=newest" className="view-all-link">
              View All →
            </Link>
          </div>
          <ProductGrid products={newArrivals} isLoading={false} />
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="product-section trending-section">
        <div className="section-container">
          <div className="section-header">
            <h2>TRENDING NOW</h2>
            <Link to="/products?sort=popularity" className="view-all-link">
              View All →
            </Link>
          </div>
          <ProductGrid products={trendingProducts} isLoading={false} />
        </div>
      </section>

      {/* Top Brands Section */}
      <section className="brands-section">
        <div className="section-container">
          <div className="section-header">
            <h2>TOP BRANDS</h2>
          </div>
          <div className="brands-grid">
            {["Nike", "Adidas", "Zara", "H&M", "Puma", "Tommy Hilfiger"].map((brand) => (
              <Link
                key={brand}
                to={`/products?brand=${brand}`}
                className="brand-item"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deals of the Day Section */}
      <section className="product-section deals-section">
        <div className="section-container">
          <div className="section-header">
            <h2>DEALS OF THE DAY ⚡</h2>
            <Link to="/products?sort=discount" className="view-all-link">
              View All →
            </Link>
          </div>
          <ProductGrid products={dealsOfTheDay} isLoading={false} />
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>GET FLAT 30% OFF</h2>
          <p>On your first order with code: MYNTRA30</p>
          <Link to="/products" className="promo-btn">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
