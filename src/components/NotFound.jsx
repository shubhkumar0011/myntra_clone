import React from "react";
import { Link } from "react-router-dom";
import "../styles/NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <h1>404</h1>
        <p>Page Not Found</p>
        <p className="not-found-message">
          Sorry, the page you're looking for doesn't exist.
        </p>
        <Link to="/" className="not-found-btn">
          Go Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
