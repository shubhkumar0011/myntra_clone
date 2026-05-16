import React, { createContext, useContext, useState } from "react";

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    category: [],
    gender: [],
    brand: [],
    minPrice: 0,
    maxPrice: Infinity,
    minRating: 0,
    minDiscount: 0,
    colors: [],
    sizes: [],
  });

  const [sortBy, setSortBy] = useState("popularity");

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const addFilterValue = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: Array.isArray(prev[filterName])
        ? [...prev[filterName], value]
        : [value],
    }));
  };

  const removeFilterValue = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: Array.isArray(prev[filterName])
        ? prev[filterName].filter((item) => item !== value)
        : prev[filterName],
    }));
  };

  const toggleFilterValue = (filterName, value) => {
    setFilters((prev) => {
      const currentValues = Array.isArray(prev[filterName])
        ? prev[filterName]
        : [];
      return {
        ...prev,
        [filterName]: currentValues.includes(value)
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value],
      };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      category: [],
      gender: [],
      brand: [],
      minPrice: 0,
      maxPrice: Infinity,
      minRating: 0,
      minDiscount: 0,
      colors: [],
      sizes: [],
    });
    setSortBy("popularity");
  };

  const value = {
    filters,
    sortBy,
    setSortBy,
    updateFilters,
    addFilterValue,
    removeFilterValue,
    toggleFilterValue,
    clearAllFilters,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilter must be used within FilterProvider");
  }
  return context;
};
