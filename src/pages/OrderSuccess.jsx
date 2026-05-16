import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import "../styles/OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state?.orderData;

  // Generate a random order number
  const orderNumber = "MYN" + Math.random().toString(36).substr(2, 9).toUpperCase();
  const currentDate = new Date();
  const estimatedDelivery = new Date(currentDate.getTime() + 5 * 24 * 60 * 60 * 1000);

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon">
          <FiCheckCircle size={80} />
        </div>

        <h1>Order Placed Successfully!</h1>
        <p className="success-message">Thank you for your purchase.</p>

        <div className="order-details-card">
          <div className="detail-row">
            <span className="label">Order Number:</span>
            <span className="value">{orderNumber}</span>
          </div>
          <div className="detail-row">
            <span className="label">Order Date:</span>
            <span className="value">{currentDate.toLocaleDateString()}</span>
          </div>
          {orderData && (
            <>
              <div className="detail-row">
                <span className="label">Delivery To:</span>
                <span className="value">{orderData.fullName}</span>
              </div>
              <div className="detail-row">
                <span className="label">Email:</span>
                <span className="value">{orderData.email}</span>
              </div>
            </>
          )}
          <div className="detail-row">
            <span className="label">Estimated Delivery:</span>
            <span className="value">{estimatedDelivery.toLocaleDateString()}</span>
          </div>
          {orderData && (
            <div className="detail-row">
              <span className="label">Payment Method:</span>
              <span className="value text-capitalize">{orderData.paymentMethod}</span>
            </div>
          )}
        </div>

        <div className="success-message-text">
          <p>
            A confirmation email has been sent to your registered email address.
          </p>
          <p>
            You can track your order using the order number provided above.
          </p>
        </div>

        <div className="action-buttons">
          <Link to="/" className="btn-primary">
            Continue Shopping
          </Link>
          <button className="btn-secondary" onClick={() => navigate("/products")}>
            View Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
