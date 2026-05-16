import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getProductById } from "../services/api";
import { FiHeart, FiShoppingCart, FiTruck, FiRefreshCw } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import "../styles/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await getProductById(id);
        setProduct(result.data);
        if (result.data.sizes.length > 0) {
          setSelectedSize(result.data.sizes[0]);
        }
        if (result.data.colors.length > 0) {
          setSelectedColor(result.data.colors[0]);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      alert("Please select a size");
      return;
    }
    if (!selectedColor && product.colors.length > 0) {
      alert("Please select a color");
      return;
    }

    addToCart(product, quantity, selectedSize, selectedColor);
    alert("Added to cart!");
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!product) {
    return <div className="not-found">Product not found</div>;
  }

  return (
    <div className="product-details">
      <div className="details-container">
        {/* Product Image */}
        <div className="details-image-section">
          <div className="main-image">
            <img src={product.image} alt={product.title} />
            <div className="discount-badge-large">{product.discount}% OFF</div>
          </div>

          <div className="product-images-thumbnail">
            <img src={product.image} alt={product.title} className="thumbnail active" />
          </div>
        </div>

        {/* Product Information */}
        <div className="details-info-section">
          <div className="product-header">
            <h1 className="product-title-large">{product.title}</h1>
            <p className="product-brand-large">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="product-rating-large">
            <span className="stars">★★★★★</span>
            <span className="rating">{product.rating}</span>
            <span className="reviews">({product.reviews} reviews)</span>
          </div>

          {/* Price Section */}
          <div className="price-section">
            <div className="price-row">
              <span className="current-price">₹{product.price}</span>
              <span className="original-price">₹{product.originalPrice}</span>
              <span className="discount-percent">{product.discount}% OFF</span>
            </div>
            <p className="inclusive-tax">Inclusive of all taxes</p>
          </div>

          {/* Size Selection */}
          {product.sizes.length > 0 && (
            <div className="selection-group">
              <label>Select Size:</label>
              <div className="size-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-option ${selectedSize === size ? "active" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors.length > 0 && (
            <div className="selection-group">
              <label>Select Color:</label>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={`color-option ${selectedColor === color ? "active" : ""}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selection */}
          <div className="quantity-section">
            <label>Quantity:</label>
            <div className="quantity-input">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              <FiShoppingCart /> ADD TO CART
            </button>
            <button
              className={`wishlist-btn-large ${isInWishlist(product.id) ? "active" : ""}`}
              onClick={handleToggleWishlist}
            >
              {isInWishlist(product.id) ? (
                <FaHeart />
              ) : (
                <FiHeart />
              )}
              WISHLIST
            </button>
          </div>

          {/* Delivery Information */}
          <div className="delivery-info">
            <div className="info-item">
              <FiTruck className="info-icon" />
              <div>
                <h4>Free Delivery</h4>
                <p>On orders above ₹500</p>
              </div>
            </div>
            <div className="info-item">
              <FiRefreshCw className="info-icon" />
              <div>
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="description-section">
            <h3>About this Product</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
