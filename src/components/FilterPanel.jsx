import React, { useState } from "react";
import { useFilter } from "../context/FilterContext";
import { mockBrands, priceRanges, ratingOptions, discountOptions, mockCategories } from "../services/mockData";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import "../styles/FilterPanel.css";

const FilterPanel = () => {
  const { filters, updateFilters, toggleFilterValue, clearAllFilters } = useFilter();
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    brand: false,
    rating: false,
    discount: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>FILTERS</h3>
        <button className="clear-filters-btn" onClick={clearAllFilters}>
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="filter-section">
        <button
          className="filter-title"
          onClick={() => toggleSection("category")}
        >
          <span>CATEGORY</span>
          {expandedSections.category ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expandedSections.category && (
          <div className="filter-options">
            {mockCategories.map((cat) => (
              <label key={cat.id} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.category.includes(cat.name)}
                  onChange={() => toggleFilterValue("category", cat.name)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <button
          className="filter-title"
          onClick={() => toggleSection("price")}
        >
          <span>PRICE</span>
          {expandedSections.price ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expandedSections.price && (
          <div className="filter-options">
            {priceRanges.map((range) => (
              <label key={range.id} className="filter-option">
                <input
                  type="checkbox"
                  checked={
                    filters.minPrice === range.min &&
                    filters.maxPrice === range.max
                  }
                  onChange={() =>
                    updateFilters({
                      minPrice: range.min,
                      maxPrice: range.max,
                    })
                  }
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="filter-section">
        <button
          className="filter-title"
          onClick={() => toggleSection("brand")}
        >
          <span>BRAND</span>
          {expandedSections.brand ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expandedSections.brand && (
          <div className="filter-options">
            {mockBrands.slice(0, 6).map((brand) => (
              <label key={brand} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.brand.includes(brand)}
                  onChange={() => toggleFilterValue("brand", brand)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className="filter-section">
        <button
          className="filter-title"
          onClick={() => toggleSection("rating")}
        >
          <span>RATING</span>
          {expandedSections.rating ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expandedSections.rating && (
          <div className="filter-options">
            {ratingOptions.map((rating) => (
              <label key={rating.id} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.minRating === rating.rating}
                  onChange={() =>
                    updateFilters({ minRating: rating.rating })
                  }
                />
                <span>{rating.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Discount Filter */}
      <div className="filter-section">
        <button
          className="filter-title"
          onClick={() => toggleSection("discount")}
        >
          <span>DISCOUNT</span>
          {expandedSections.discount ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expandedSections.discount && (
          <div className="filter-options">
            {discountOptions.map((discount) => (
              <label key={discount.id} className="filter-option">
                <input
                  type="checkbox"
                  onChange={() => {
                    const discountValue = parseInt(discount.label);
                    updateFilters({ minDiscount: discountValue });
                  }}
                />
                <span>{discount.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;
