import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, loading, error, onAddToCart }) {
  if (loading) {
    return (
      <div className="productlist__state">
        <div className="productlist__spinner" />
        <p>Chargement des produits...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="productlist__state productlist__state--error">
        <p>❌ Erreur : {error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="productlist__state">
        <p>Aucun produit trouvé.</p>
      </div>
    );
  }

  return (
    <div className="productlist__grid">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          style={{ animationDelay: `${index * 0.04}s` }}
        />
      ))}
    </div>
  );
}

export default ProductList;
