import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

function Stars({ rate }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < Math.round(rate) ? 'star star--on' : 'star star--off'}>★</span>
      ))}
    </div>
  );
}

function ProductCard({ product, onAddToCart, style }) {
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  function handleAdd(e) {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="card fade-up" style={style} onClick={() => navigate(`/product/${product.id}`)}>
      <div className="card__img-wrap">
        <img className="card__img" src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="card__body">
        <p className="card__category">{product.category}</p>
        <h3 className="card__title">{product.title}</h3>
        <div className="card__meta">
          <Stars rate={product.rating.rate} />
          <span className="card__reviews">({product.rating.count})</span>
        </div>
        <div className="card__footer">
          <span className="card__price">${product.price.toFixed(2)}</span>
          <button className={`card__btn ${added ? 'card__btn--added' : ''}`} onClick={handleAdd}>
            {added ? '✓ Ajouté' : '+ Panier'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
