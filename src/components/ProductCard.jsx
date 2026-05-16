import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [showQuickAdd, setShowQuickAdd] = React.useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    // Show notification (you can add toast notification here)
    alert("Added to cart!");
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div
        className="product-image-container"
        onMouseEnter={() => setShowQuickAdd(true)}
        onMouseLeave={() => setShowQuickAdd(false)}
      >
        <img src={product.image} alt={product.title} className="product-image" />

        {/* Discount Badge */}
        <div className="discount-badge">{product.discount}% OFF</div>

        {/* Wishlist Button */}
        <button
          className="wishlist-btn"
          onClick={handleToggleWishlist}
          title={isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          {isInWishlist(product.id) ? (
            <FaHeart className="heart-filled" />
          ) : (
            <FiHeart className="heart-empty" />
          )}
        </button>

        {/* Quick Add to Cart on Hover */}
        {showQuickAdd && (
          <div className="quick-add-overlay">
            <button className="quick-add-btn" onClick={handleAddToCart}>
              <FiShoppingCart className="cart-icon" /> ADD TO CART
            </button>
          </div>
        )}
      </div>

      <div className="product-details">
        <h3 className="product-brand">{product.brand}</h3>
        <p className="product-title">{product.title}</p>

        <div className="product-price">
          <span className="price">₹{product.price}</span>
          <span className="original-price">₹{product.originalPrice}</span>
        </div>

        <div className="product-rating">
          <span className="stars">★★★★★</span>
          <span className="rating-value">{product.rating}</span>
          <span className="review-count">({product.reviews} reviews)</span>
        </div>

        <p className="product-in-stock">
          {product.inStock ? (
            <span className="in-stock">In Stock</span>
          ) : (
            <span className="out-of-stock">Out of Stock</span>
          )}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
