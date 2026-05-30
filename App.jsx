import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AllProducts from './pages/AllProducts';
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './pages/ShoppingCart';
import Checkout from './pages/Checkout';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  function updateQty(id, qty) {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty } : item));
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />
      <main className="app__main">
        <Routes>
          <Route path="/"              element={<AllProducts onAddToCart={addToCart} />} />
          <Route path="/all-products"  element={<AllProducts onAddToCart={addToCart} />} />
          <Route path="/product/:id"   element={<ProductDetail onAddToCart={addToCart} />} />
          <Route path="/shopping-cart" element={<ShoppingCart cart={cart} onRemove={removeFromCart} onUpdateQty={updateQty} />} />
          <Route path="/checkout"      element={<Checkout cart={cart} onClear={clearCart} />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
