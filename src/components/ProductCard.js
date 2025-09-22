// src/components/ProductCard.js
import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <span className="hot-badge">HOT</span>

        {/* If product.image is provided, render the image. Otherwise fallback to emoji */}
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{
              maxWidth: '220px',
              maxHeight: '160px',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        ) : (
          <div style={{ fontSize: 48, color: product.color }}>{product.icon}</div>
        )}
      </div>

      <div className="product-info">
        <h4>{product.name}</h4>

        <div className="rating">
          <span className="stars">★★★★★</span>
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="price">
          <span className="current-price">${product.price}</span>
          <span className="original-price">${product.originalPrice}</span>
          <span className="discount">{product.discount}% off</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
