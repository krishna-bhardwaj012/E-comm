import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <span className="logo-icon">E</span>
        <span className="logo-text">E-Comm</span>
      </div>
      <nav className="nav">
        <a href="#home">HOME</a>
        <a href="#bag">BAG</a>
        <a href="#sneakers">SNEAKERS</a>
        <a href="#belt">BELT</a>
        <a href="#contact">CONTACT</a>
      </nav>
      <div className="cart">
        🛒 Items $0.00
      </div>
    </header>
  );
};

export default Header;