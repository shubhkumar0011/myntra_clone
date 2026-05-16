import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useSearch } from "../context/SearchContext";
import { searchProducts } from "../services/api";
import { FiShoppingCart, FiHeart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const { updateSearchQuery, updateSearchResults } = useSearch();
  const [searchInput, setSearchInput] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);

  const handleSearch = async (value) => {
    setSearchInput(value);
    updateSearchQuery(value);

    if (value.trim()) {
      try {
        const result = await searchProducts(value);
        updateSearchResults(result.data);
        setShowSearchSuggestions(true);
      } catch (error) {
        console.error("Search error:", error);
      }
    } else {
      updateSearchResults([]);
      setShowSearchSuggestions(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/products?search=${searchInput}`);
      setShowSearchSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchInput(suggestion.title);
    navigate(`/products?search=${suggestion.title}`);
    setShowSearchSuggestions(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">Myntra</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu desktop-menu">
          <Link to="/" className="nav-link">
            HOME
          </Link>
          <Link to="/products" className="nav-link">
            PRODUCTS
          </Link>
          <Link to="/" className="nav-link">
            SALE
          </Link>
          <Link to="/" className="nav-link">
            BRANDS
          </Link>
        </div>

        {/* Search Bar */}
        <form className="search-container" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search for products, brands, and more"
            value={searchInput}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            <FiSearch />
          </button>

          {/* Search Suggestions */}
          {showSearchSuggestions && updateSearchResults.length > 0 && (
            <div className="search-suggestions">
              {updateSearchResults.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(product)}
                >
                  {product.title}
                </div>
              ))}
            </div>
          )}
        </form>

        {/* Right Icons */}
        <div className="navbar-icons desktop-icons">
          <Link to="/profile" className="nav-icon" title="Profile">
            <span className="icon-label">Profile</span>
          </Link>
          <Link to="/wishlist" className="nav-icon" title="Wishlist">
            <FiHeart className="icon" />
            <span className="badge">{getWishlistCount()}</span>
          </Link>
          <Link to="/cart" className="nav-icon" title="Cart">
            <FiShoppingCart className="icon" />
            <span className="badge">{getCartCount()}</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle mobile-only"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            HOME
          </Link>
          <Link to="/products" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            PRODUCTS
          </Link>
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            SALE
          </Link>
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            BRANDS
          </Link>
          <hr />
          <Link to="/wishlist" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            WISHLIST ({getWishlistCount()})
          </Link>
          <Link to="/cart" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            CART ({getCartCount()})
          </Link>
          <Link to="/profile" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            PROFILE
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
