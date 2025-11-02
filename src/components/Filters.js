import React, { useState, useEffect } from "react";
import "./Filters.css";

const Filters = ({ onCategoryChange }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetch categories from Fake Store API
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  return (
    <aside className="filters">
      <h2 className="filters-title">Filters</h2>

      <div className="filter-section">
        <h3 className="filter-subtitle">Categories</h3>
        <ul className="filter-list">
          {categories.map((category, index) => (
            <li key={index}>
              <button
                className="filter-btn"
                onClick={() => onCategoryChange(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Filters;
