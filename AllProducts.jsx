import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import FilterBar from '../components/FilterBar';
import ProductList from '../components/ProductList';
import './AllProducts.css';

function AllProducts({ onAddToCart }) {
  const { products, categories, loading, error } = useProducts();
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const displayedProducts = useMemo(() => {
    let list = [...products];
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (sortBy === 'price-asc')   list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc')  list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating-desc') list.sort((a, b) => b.rating.rate - a.rating.rate);
    return list;
  }, [products, activeCategory, sortBy]);

  return (
    <div className="allproducts">
      <h1 className="allproducts__title">Tous les produits</h1>
      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategory={setActiveCategory}
        sortBy={sortBy}
        onSort={setSortBy}
      />
      <ProductList
        products={displayedProducts}
        loading={loading}
        error={error}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}

export default AllProducts;
