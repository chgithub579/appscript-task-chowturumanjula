import React from "react";
import "./Header.css";

const Header = ({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  cartCount,
  onCartClick,
}) => {
  return (
    <header className="header">
      <h1>🛍️ Product Listing</h1>
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Furniture">Furniture</option>
          <option value="Lighting">Lighting</option>
          <option value="Living Room">Living Room</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className="cart" onClick={onCartClick}>
        🛒 <span className="cart-count">{cartCount}</span>
      </div>
    </header>
  );
};

export default Header;
