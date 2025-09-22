import React from 'react';

const FilterSidebar = () => {
  return (
    <aside className="filter-sidebar">
      <div className="filter-section">
        <h3>Hot Deals</h3>
        <div className="hot-deals">
          <div className="deal-item">
            <span className="deal-name">Nike</span>
            <span className="deal-dot">•</span>
          </div>
          <div className="deal-item">
            <span className="deal-name airmax">Airmax</span>
            <span className="deal-count">48</span>
          </div>
          <div className="deal-item">
            <span className="deal-name">Nike</span>
            <span className="deal-count">14</span>
          </div>
          <div className="deal-item">
            <span className="deal-name">Adidas</span>
            <span className="deal-count">15</span>
          </div>
          <div className="deal-item">
            <span className="deal-name">Vans</span>
            <span className="deal-count">23</span>
          </div>
          <div className="deal-item">
            <span className="deal-name">All Stars</span>
            <span className="deal-count">1</span>
          </div>
          <div className="deal-item">
            <span className="deal-name">Adidas</span>
            <span className="deal-count">95</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h3>PRICES</h3>
        <div className="price-range">
          <p className="price-text">Ranger: <span className="price-values">$13.99 - $25.99</span></p>
          <div className="price-slider-container">
            <div className="price-slider">
              <div className="slider-track"></div>
              <div className="slider-range"></div>
              <div className="slider-thumb slider-thumb-left"></div>
              <div className="slider-thumb slider-thumb-right"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h3>COLOR</h3>
        <div className="color-options">
          <div className="color-dot blue active"></div>
          <div className="color-dot red"></div>
          <div className="color-dot black"></div>
          <div className="color-dot yellow"></div>
          <div className="color-dot pink"></div>
          <div className="color-dot gray"></div>
        </div>
      </div>

      <div className="filter-section">
        <h3>BRAND</h3>
        <div className="brand-list">
          <div className="brand-item">
            <span className="brand-name">Nike</span>
            <span className="brand-count">99</span>
          </div>
          <div className="brand-item">
            <span className="brand-name nike-blue">Nike</span>
            <span className="brand-count">99</span>
          </div>
          <div className="brand-item">
            <span className="brand-name">Adidas</span>
            <span className="brand-count">99</span>
          </div>
          <div className="brand-item">
            <span className="brand-name">Siemens</span>
            <span className="brand-count">99</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h3>MORE</h3>
      </div>
    </aside>
  );
};

export default FilterSidebar;
