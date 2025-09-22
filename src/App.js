import React from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import ProductSection from './components/ProductSection';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="App">
      <Header />
      <div className="main-content">
        <FilterSidebar />
        <ProductSection />
      </div>
      <Footer />
    </div>
  );
};

export default App;
