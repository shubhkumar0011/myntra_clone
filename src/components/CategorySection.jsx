import React from "react";
import { Link } from "react-router-dom";
import { mockCategories } from "../services/mockData";
import "../styles/CategorySection.css";

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="section-header">
        <h2>EXPLORE CATEGORIES</h2>
      </div>

      <div className="categories-grid">
        {mockCategories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.name}`}
            className="category-card"
          >
            <div className="category-icon">{category.icon}</div>
            <h3 className="category-name">{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
