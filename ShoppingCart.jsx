import React from 'react';
import { Link } from 'react-router-dom';
import './ShoppingCart.css';

function ShoppingCart({ cart, onRemove, onUpdateQty }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) return (
    <div className="cart-page__empty">
      <p>🛒 Ton panier est vide.</p>
      <Link to="/all-products" className="cart-page__link">Voir les produits →</Link>
    </div>
  );

  return (
    <div className="cart-page fade-up">
      <h1 className="cart-page__title">Mon Panier</h1>

      <div className="cart-page__layout">
        <div className="cart-page__items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img className="cart-item__img" src={item.image} alt={item.title} />
              <div className="cart-item__info">
                <p className="cart-item__title">{item.title}</p>
                <p className="cart-item__price">${item.price.toFixed(2)}</p>
              </div>
              <div className="cart-item__qty">
                <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
              </div>
              <p className="cart-item__subtotal">${(item.price * item.qty).toFixed(2)}</p>
              <button className="cart-item__remove" onClick={() => onRemove(item.id)}>🗑️</button>
            </div>
          ))}
        </div>

        <div className="cart-page__summary">
          <h2 className="cart-page__summary-title">Récapitulatif</h2>
          <div className="cart-page__summary-row">
            <span>Articles ({cart.reduce((s, i) => s + i.qty, 0)})</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="cart-page__summary-row cart-page__summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="cart-page__checkout">Commander →</Link>
          <Link to="/all-products" className="cart-page__continue">← Continuer mes achats</Link>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
