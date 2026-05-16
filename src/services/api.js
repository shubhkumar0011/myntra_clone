import axios from "axios";
import { mockProducts, mockCategories } from "./mockData";

// Fake Store API
const API_BASE_URL = "https://fakestoreapi.com";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Mock API functions for products
export const getProducts = async () => {
  try {
    // Using mock data for more consistent results
    return { data: mockProducts };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { data: mockProducts };
  }
};

export const getProductById = async (id) => {
  try {
    const product = mockProducts.find((p) => p.id === parseInt(id));
    if (product) {
      return { data: product };
    }
    throw new Error("Product not found");
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
};

export const searchProducts = async (keyword) => {
  try {
    const filtered = mockProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(keyword.toLowerCase()) ||
        product.brand.toLowerCase().includes(keyword.toLowerCase()) ||
        product.category.toLowerCase().includes(keyword.toLowerCase())
    );
    return { data: filtered };
  } catch (error) {
    console.error("Error searching products:", error);
    throw error;
  }
};

export const filterProducts = async (filters) => {
  try {
    let filtered = [...mockProducts];

    // Category filter
    if (filters.category && filters.category.length > 0) {
      filtered = filtered.filter((p) =>
        filters.category.includes(p.category)
      );
    }

    // Gender filter
    if (filters.gender && filters.gender.length > 0) {
      filtered = filtered.filter((p) => filters.gender.includes(p.gender));
    }

    // Brand filter
    if (filters.brand && filters.brand.length > 0) {
      filtered = filtered.filter((p) => filters.brand.includes(p.brand));
    }

    // Price range filter
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice || 0;
      const max = filters.maxPrice || Infinity;
      filtered = filtered.filter((p) => p.price >= min && p.price <= max);
    }

    // Rating filter
    if (filters.minRating) {
      filtered = filtered.filter((p) => p.rating >= filters.minRating);
    }

    // Discount filter
    if (filters.minDiscount) {
      filtered = filtered.filter((p) => p.discount >= filters.minDiscount);
    }

    // Color filter
    if (filters.colors && filters.colors.length > 0) {
      filtered = filtered.filter((p) =>
        p.colors.some((color) => filters.colors.includes(color))
      );
    }

    // Size filter
    if (filters.sizes && filters.sizes.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes.some((size) => filters.sizes.includes(size))
      );
    }

    return { data: filtered };
  } catch (error) {
    console.error("Error filtering products:", error);
    throw error;
  }
};

export const sortProducts = async (products, sortBy) => {
  try {
    let sorted = [...products];

    switch (sortBy) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "popularity":
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        sorted.sort((a, b) => b.id - a.id);
        break;
      case "discount":
        sorted.sort((a, b) => b.discount - a.discount);
        break;
      default:
        break;
    }

    return sorted;
  } catch (error) {
    console.error("Error sorting products:", error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    return { data: mockCategories };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { data: mockCategories };
  }
};

export default {
  getProducts,
  getProductById,
  searchProducts,
  filterProducts,
  sortProducts,
  getCategories,
};
