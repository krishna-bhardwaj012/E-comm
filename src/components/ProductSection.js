import React from 'react';
import ProductCard from './ProductCard';
import heroShoe from '../assets/hero-shoe.png';

import product1 from '../assets/image Product(1).png';
import product2 from '../assets/image Product (2).png';
import product3 from '../assets/image Product (3).png';
import product4 from '../assets/Product Picture(4).png';
import product5 from '../assets/Product Picture(5).png';
import product6 from '../assets/Product Picture(6).png';

const ProductSection = () => {
  const products = [
    {
      id: 1,
      name: "Nike Air Max 270 React",
      price: "299.43",
      originalPrice: "534.33",
      discount: 24,
      reviews: 4,
      icon: "👟",
      color: "#333",
      image: product1,
    },
    {
      id: 2,
      name: "Nike Air Max 270 React", 
      price: "299.43",
      originalPrice: "534.33",
      discount: 24,
      reviews: 4,
      icon: "👜",
      color: "#8B0000",
      image: product2,
    },
    {
      id: 3,
      name: "Nike Air Max 270 React",
      price: "299.43", 
      originalPrice: "534.33",
      discount: 24,
      reviews: 4,
      icon: "👜",
      color: "#DBC4A4",
      image: product3,
    },
    {
      id: 4,
      name: "Nike Air Max 270 React",
      price: "299.43",
      originalPrice: "534.33", 
      discount: 24,
      reviews: 4,
      icon: "👟",
      color: "#4A90E2",
      image: product4,
    },
    {
      id: 5,
      name: "Nike Air Max 270 React",
      price: "299.43",
      originalPrice: "534.33",
      discount: 24,
      reviews: 4,
      icon: "👟", 
      color: "#FFEB3B",
      image: product5,
    },
    {
      id: 6,
      name: "Nike Air Max 270 React",
      price: "299.43",
      originalPrice: "534.33",
      discount: 24,
      reviews: 4,
      icon: "👟",
      color: "#FF4757",
      image: product6,
    },
  ];

  return (
    <main className="product-section">
      {/* HERO */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>
            Adidas Men Running
            <br />
            Sneakers
          </h1>
          <p className="hero-sub">Performance and design. Taken right to the edge.</p>
          <button className="shop-now-btn" aria-label="shop now">
            SHOP NOW
          </button>
        </div>
        <div className="hero-image">
          <img src={heroShoe} alt="hero shoe" className="hero-shoe" />
        </div>
      </div>

      {/* Controls */}
      <div className="controls-bar">
        <div className="items-count">13 Items</div>
        <div className="sort-controls">
          <div className="sort-by">
            Sort By
            <select>
              <option>Name</option>
              <option>Price</option>
              <option>Rating</option>
            </select>
          </div>
          <div className="show-count">
            Show
            <select>
              <option>12</option>
              <option>24</option>
              <option>48</option>
            </select>
          </div>
        </div>
        <div className="view-toggle">
          <button className="grid-view active" aria-label="grid view">
            ⊞
          </button>
          <button className="list-view" aria-label="list view">
            ☰
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button>1</button>
        <button>2</button>
        <button className="active">3</button>
        <button>4</button>
        <button>5</button>
      </div>
    </main>
  );
};

export default ProductSection;
