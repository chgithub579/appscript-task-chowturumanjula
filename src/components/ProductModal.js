import React from "react";
import "./ProductModal.css";

function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="modal-image"
        />
        <h2 className="modal-title">{product.name}</h2>
        <p className="modal-category">Category: {product.category}</p>
        <p className="modal-price">Price: {product.price}</p>
        <p className="modal-desc">
          This is a premium quality {product.name} — crafted with care and
          designed for everyday use. Perfect for anyone who loves comfort and
          style.
        </p>
      </div>
    </div>
  );
}

export default ProductModal;
