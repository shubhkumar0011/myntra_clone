import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiTrash2, FiArrowLeft } from "react-icons/fi";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getTotalDiscount, getTotalOriginalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const handleApplyCoupon = () => {
    if (couponCode === "MYNTRA30") {
      setDiscount(0.3);
      alert("Coupon applied! 30% discount");
    } else if (couponCode === "SAVE10") {
      setDiscount(0.1);
      alert("Coupon applied! 10% discount");
    } else {
      alert("Invalid coupon code");
      setDiscount(0);
    }
  };

  const subtotal = getCartTotal();
  const totalDiscount = getTotalDiscount();
  const discountedAmount = subtotal * discount;
  const finalTotal = subtotal - discountedAmount;

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-content">
          <h2>Your Cart is Empty</h2>
          <p>Add items to your cart to proceed with checkout</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>
        <h1>My Cart</h1>
      </div>

      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.cartItemId} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="item-details">
                  <h3>{item.title}</h3>
                  <p className="brand">{item.brand}</p>
                  {item.selectedSize && <p className="size">Size: {item.selectedSize}</p>}
                  {item.selectedColor && <p className="color">Color: {item.selectedColor}</p>}

                  <div className="item-price">
                    <span className="current-price">₹{item.price}</span>
                    <span className="original-price">₹{item.originalPrice}</span>
                  </div>
                </div>

                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}>-</button>
                  <input type="number" value={item.quantity} readOnly />
                  <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}>+</button>
                </div>

                <div className="item-total">
                  <p>₹{item.price * item.quantity}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.cartItemId)}
                  title="Remove from cart"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <div className="coupon-section">
            <input
              type="text"
              placeholder="Enter coupon code (e.g., MYNTRA30)"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="coupon-input"
            />
            <button onClick={handleApplyCoupon} className="apply-coupon-btn">
              Apply Coupon
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="order-summary">
          <div className="summary-card">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Product Discount</span>
              <span className="discount-value">-₹{totalDiscount.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="summary-row">
                <span>Coupon Discount ({(discount * 100).toFixed(0)}%)</span>
                <span className="discount-value">-₹{discountedAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Total</span>
              <span>₹{finalTotal.toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
              PROCEED TO CHECKOUT
            </button>

            <Link to="/products" className="continue-shopping-link">
              Continue Shopping
            </Link>
          </div>

          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
