import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>ONLINE SHOPPING</h4>
          <ul>
            <li>
              <Link to="/products">Men</Link>
            </li>
            <li>
              <Link to="/products">Women</Link>
            </li>
            <li>
              <Link to="/products">Kids</Link>
            </li>
            <li>
              <Link to="/products">Accessories</Link>
            </li>
            <li>
              <Link to="/products">Gift Cards</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>CUSTOMER POLICIES</h4>
          <ul>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#shipping">Shipping Info</a>
            </li>
            <li>
              <a href="#returns">Returns & Exchanges</a>
            </li>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>COMPANY</h4>
          <ul>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#careers">Careers</a>
            </li>
            <li>
              <a href="#blog">Blog</a>
            </li>
            <li>
              <a href="#press">Press</a>
            </li>
            <li>
              <a href="#investors">Investors</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>FOLLOW US</h4>
          <div className="social-links">
            <a href="#facebook" className="social-link">
              Facebook
            </a>
            <a href="#twitter" className="social-link">
              Twitter
            </a>
            <a href="#instagram" className="social-link">
              Instagram
            </a>
            <a href="#youtube" className="social-link">
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-info">
          <p>&copy; 2024 Myntra Clone. All rights reserved.</p>
        </div>

        <div className="footer-payment">
          <p>Secure Payment Methods</p>
          <div className="payment-methods">
            <span className="method">Credit/Debit Card</span>
            <span className="method">UPI</span>
            <span className="method">Wallet</span>
            <span className="method">EMI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
