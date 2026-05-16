import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import FilterPanel from "../components/FilterPanel";
import ProductGrid from "../components/ProductGrid";
import { useFilter } from "../context/FilterContext";
import { getProducts, filterProducts, sortProducts, searchProducts } from "../services/api";
import "../styles/Products.css";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { filters, sortBy } = useFilter();

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        let result;
        const searchQuery = searchParams.get("search");

        if (searchQuery) {
          result = await searchProducts(searchQuery);
        } else {
          result = await filterProducts(filters);
        }

        let productsData = result.data;
        productsData = await sortProducts(productsData, sortBy);

        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [filters, sortBy, searchParams]);

  return (
    <div className="products-page">
      <div className="products-container">
        {/* Filter Panel */}
        <aside className="filter-sidebar">
          <FilterPanel />
        </aside>

        {/* Products Display */}
        <main className="products-main">
          <div className="products-header">
            <h1>
              {searchParams.get("search")
                ? `Search Results for "${searchParams.get("search")}"`
                : "All Products"}
            </h1>
            <p className="product-count">
              Showing {products.length} products
            </p>
          </div>

          {/* Sort Options */}
          <div className="products-sort">
            <label htmlFor="sort">Sort by:</label>
            <select id="sort" className="sort-select">
              <option value="popularity">Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Discount</option>
            </select>
          </div>

          {/* Product Grid */}
          <ProductGrid products={products} isLoading={isLoading} />
        </main>
      </div>
    </div>
  );
};

export default Products;
