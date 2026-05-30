import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout({ cart, onClear }) {
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleConfirm() {
    onClear();
    setConfirmed(true);
  }

  if (confirmed) return (
    <div className="checkout__success fade-up">
      <div className="checkout__success-icon">✅</div>
      <h2>Commande confirmée !</h2>
      <p>Merci pour ton achat. Tu recevras une confirmation par email.</p>
      <button className="checkout__home" onClick={() => navigate('/all-products')}>
        Retour aux produits
      </button>
    </div>
  );

  if (cart.length === 0) return (
    <div className="checkout__empty">
      <p>🛒 Ton panier est vide.</p>
      <Link to="/all-products" className="checkout__link">Voir les produits →</Link>
    </div>
  );

  return (
    <div className="checkout fade-up">
      <h1 className="checkout__title">Finaliser la commande</h1>

      <div className="checkout__layout">
        {/* Récapitulatif */}
        <div className="checkout__recap">
          <h2 className="checkout__section-title">Récapitulatif</h2>
          {cart.map(item => (
            <div key={item.id} className="checkout__item">
              <img className="checkout__item-img" src={item.image} alt={item.title} />
              <div className="checkout__item-info">
                <p className="checkout__item-title">{item.title}</p>
                <p className="checkout__item-meta">${item.price.toFixed(2)} × {item.qty}</p>
              </div>
              <p className="checkout__item-total">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
          <div className="checkout__total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Formulaire */}
        <div className="checkout__form">
          <h2 className="checkout__section-title">Informations de livraison</h2>
          <div className="checkout__fields">
            <input className="checkout__input" type="text" placeholder="Nom complet" />
            <input className="checkout__input" type="email" placeholder="Email" />
            <input className="checkout__input" type="text" placeholder="Adresse" />
            <div className="checkout__row">
              <input className="checkout__input" type="text" placeholder="Ville" />
              <input className="checkout__input" type="text" placeholder="Code postal" />
            </div>
          </div>

          <h2 className="checkout__section-title" style={{marginTop:'1.5rem'}}>Paiement</h2>
          <div className="checkout__fields">
            <input className="checkout__input" type="text" placeholder="Numéro de carte" />
            <div className="checkout__row">
              <input className="checkout__input" type="text" placeholder="MM/AA" />
              <input className="checkout__input" type="text" placeholder="CVV" />
            </div>
          </div>

          <button className="checkout__confirm" onClick={handleConfirm}>
            ✓ Confirmer la commande — ${total.toFixed(2)}
          </button>
          <Link to="/shopping-cart" className="checkout__back">← Retour au panier</Link>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
