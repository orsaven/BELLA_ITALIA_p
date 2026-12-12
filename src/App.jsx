import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Menu from './components/Menu/Menu';
import PizzaBuilder from './components/PizzaBuilder/PizzaBuilder';
import Gallery from './components/Gallery/Gallery';
import Reservation from './components/Reservation/Reservation';
import Cart from './components/Cart/Cart';
import Footer from './components/Footer/Footer';
import pizzeriaInterior from './assets/pizzeria_interior.jpg';
import './App.css';

import { CheckCircle2, ShoppingBag, X } from 'lucide-react';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartToast, setCartToast] = useState(null);
  const cartTriggerRef = useRef(null);

  useEffect(() => {
    if (!cartToast) return undefined;
    const timer = window.setTimeout(() => setCartToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [cartToast]);

  const handleAddToCart = (item) => {
    const quantityToAdd = item.quantity || 1;
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantityToAdd }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: quantityToAdd }];
    });
    setCartToast({ name: item.name, price: item.price });
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const openCart = () => {
    setCartToast(null);
    setIsCartOpen(true);
  };

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <a className="skip-link" href="#main-content">Przejdź do treści</a>
      <Navbar cartCount={totalCartCount} onCartClick={openCart} cartTriggerRef={cartTriggerRef} />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="container">
            <header className="about-heading">
              <h2 id="about-title">Neapol w Warszawie</h2>
              <p>
                Ręcznie wyrobione ciasto dojrzewa przez dwa dni, zanim trafi do pieca
                rozgrzanego do 450&nbsp;°C. W Marghericie łączymy pomidory San Marzano,
                mozzarellę di bufala i świeżą bazylię.
              </p>
            </header>

            <img
              className="about-photo"
              src={pizzeriaInterior}
              alt="Goście przy stolikach w pizzerii Bella Italia"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <Menu onAddToCart={handleAddToCart} />

        <PizzaBuilder onAddCustomPizza={handleAddToCart} />

        <Gallery />

        <Reservation />
      </main>
      <Footer />

      {cartToast && (
        <div className="cart-added-popup" role="status" aria-live="polite">
          <button
            type="button"
            className="cart-added-close"
            onClick={() => setCartToast(null)}
            aria-label="Zamknij potwierdzenie"
          >
            <X size={17} />
          </button>
          <div className="cart-toast-icon-wrapper">
            <CheckCircle2 size={18} />
          </div>
          <div className="cart-added-copy">
            <strong>Dodano do koszyka</strong>
            <span>{cartToast.name}</span>
          </div>
          <button
            className="cart-added-action"
            type="button"
            onClick={() => {
              cartTriggerRef.current?.focus({ preventScroll: true });
              openCart();
            }}
          >
            <ShoppingBag size={16} />
            Koszyk
          </button>
        </div>
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </>
  );
}

export default App;
