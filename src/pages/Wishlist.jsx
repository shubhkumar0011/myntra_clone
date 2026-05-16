import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import ProductGrid from "../components/ProductGrid";
import "../styles/Wishlist.css";

const Wishlist = () => {
  const { wishlist, clearWishlist } = useWishlist();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-content">
          <h2>Your Wishlist is Empty</h2>
          <p>Add items to your wishlist to save them for later</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        <div className="wishlist-actions">
          <p className="item-count">{wishlist.length} items</p>
          <button className="clear-wishlist-btn" onClick={clearWishlist}>
            Clear Wishlist
          </button>
        </div>
      </div>

      <div className="wishlist-container">
        <ProductGrid products={wishlist} isLoading={false} />
      </div>

      <div className="wishlist-footer">
        <Link to="/products" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Wishlist;
