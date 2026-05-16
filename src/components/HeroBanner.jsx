import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/HeroBanner.css";

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      title: "SUMMER COLLECTION",
      subtitle: "Up to 50% Off",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=400&fit=crop",
    },
    {
      id: 2,
      title: "FESTIVE SALE",
      subtitle: "Best Deals on Fashion",
      image: "https://images.unsplash.com/photo-1571746828191-b2d86e0ea5b1?w=1200&h=400&fit=crop",
    },
    {
      id: 3,
      title: "PREMIUM BRANDS",
      subtitle: "Discover Luxury Fashion",
      image: "https://images.unsplash.com/photo-1617137968427-beebb57dd032?w=1200&h=400&fit=crop",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="hero-banner">
      <div className="carousel-container">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${banner.image})` }}
          >
            <div className="carousel-content">
              <h1 className="banner-title">{banner.title}</h1>
              <p className="banner-subtitle">{banner.subtitle}</p>
              <Link to="/products" className="banner-btn">
                SHOP NOW
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="carousel-btn prev" onClick={prevSlide}>
        ❮
      </button>
      <button className="carousel-btn next" onClick={nextSlide}>
        ❯
      </button>

      {/* Dots */}
      <div className="carousel-dots">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
