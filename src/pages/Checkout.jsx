import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, getTotalDiscount, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "card",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        alert("Please fill in all required fields");
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.address || !formData.city || !formData.state || !formData.zipCode) {
        alert("Please fill in all address fields");
        return;
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handlePlaceOrder = () => {
    if (!formData.paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    // Clear cart and navigate to success page
    clearCart();
    navigate("/order-success", {
      state: { orderData: formData },
    });
  };

  const subtotal = getCartTotal();
  const discount = getTotalDiscount();
  const deliveryFee = 0;
  const total = subtotal - discount + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/products")}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        {/* Steps Indicator */}
        <div className="checkout-steps">
          <div className={`step ${currentStep >= 1 ? "active" : ""}`}>
            <span>1</span>
            <p>Personal Info</p>
          </div>
          <div className={`step ${currentStep >= 2 ? "active" : ""}`}>
            <span>2</span>
            <p>Address</p>
          </div>
          <div className={`step ${currentStep >= 3 ? "active" : ""}`}>
            <span>3</span>
            <p>Payment</p>
          </div>
          <div className={`step ${currentStep >= 4 ? "active" : ""}`}>
            <span>4</span>
            <p>Review</p>
          </div>
        </div>

        <div className="checkout-content">
          {/* Left Side - Form */}
          <div className="checkout-form">
            {currentStep === 1 && (
              <div className="form-step">
                <h2>Personal Information</h2>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="form-step">
                <h2>Delivery Address</h2>
                <div className="form-group">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter city"
                    />
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="Enter state"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Zip Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="Enter zip code"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="form-step">
                <h2>Payment Method</h2>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleInputChange}
                    />
                    <span>Credit/Debit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleInputChange}
                    />
                    <span>UPI</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="wallet"
                      checked={formData.paymentMethod === "wallet"}
                      onChange={handleInputChange}
                    />
                    <span>Digital Wallet</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="emi"
                      checked={formData.paymentMethod === "emi"}
                      onChange={handleInputChange}
                    />
                    <span>EMI</span>
                  </label>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="form-step">
                <h2>Review Your Order</h2>
                <div className="review-section">
                  <h3>Delivery Details</h3>
                  <p>
                    <strong>Name:</strong> {formData.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {formData.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {formData.phone}
                  </p>
                  <p>
                    <strong>Address:</strong> {formData.address}, {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                </div>
                <div className="review-section">
                  <h3>Payment Method</h3>
                  <p className="text-capitalize">{formData.paymentMethod}</p>
                </div>
                <div className="review-section">
                  <h3>Estimated Delivery</h3>
                  <p>3-5 business days</p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="form-buttons">
              <button
                className="btn-secondary"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={currentStep === 1}
              >
                Previous
              </button>

              {currentStep < 4 ? (
                <button className="btn-primary" onClick={handleNext}>
                  Next
                </button>
              ) : (
                <button className="btn-primary" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              )}
            </div>
          </div>

          {/* Right Side - Order Summary */}
          <aside className="order-summary-checkout">
            <h2>Order Summary</h2>

            <div className="order-items">
              {cart.map((item) => (
                <div key={item.cartItemId} className="summary-item">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <p className="item-title">{item.title}</p>
                    <p className="item-quantity">Qty: {item.quantity}</p>
                  </div>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <hr />

            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Discount</span>
                <span>-₹{discount.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span className="free">FREE</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
