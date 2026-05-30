import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

function Stars({ rate }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < Math.round(rate) ? 'star star--on' : 'star star--off'}>★</span>
      ))}
    </div>
  );
}

function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added,   setAdded]   = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  if (loading) return (
    <div className="detail__state">
      <div className="detail__spinner" />
      <p>Chargement...</p>
    </div>
  );

  if (!product) return (
    <div className="detail__state">
      <p>Produit introuvable.</p>
      <button className="detail__back" onClick={() => navigate(-1)}>← Retour</button>
    </div>
  );

  return (
    <div className="detail fade-up">
      <button className="detail__back" onClick={() => navigate(-1)}>← Retour</button>

      <div className="detail__card">
        <div className="detail__img-wrap">
          <img className="detail__img" src={product.image} alt={product.title} />
        </div>

        <div className="detail__info">
          <span className="detail__category">{product.category}</span>
          <h1 className="detail__title">{product.title}</h1>

          <div className="detail__rating">
            <Stars rate={product.rating.rate} />
            <span className="detail__reviews">{product.rating.rate} / 5 ({product.rating.count} avis)</span>
          </div>

          <p className="detail__desc">{product.description}</p>

          <div className="detail__footer">
            <span className="detail__price">${product.price.toFixed(2)}</span>
            <button className={`detail__btn ${added ? 'detail__btn--added' : ''}`} onClick={handleAdd}>
              {added ? '✓ Ajouté au panier' : '🛒 Ajouter au panier'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
