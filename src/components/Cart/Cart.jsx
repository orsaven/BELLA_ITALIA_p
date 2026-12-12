import React, { useEffect, useRef, useState } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, ArrowLeft, ReceiptText, CreditCard, Landmark, Truck, Store } from 'lucide-react';
import useModal from '../../hooks/useModal.js';
import './Cart.css';

const EMPTY_FORM = { name: '', phone: '', street: '', city: '', zip: '', notes: '' };
const DELIVERY_FEE = 10;
const DELIVERY_TIMES = { delivery: '35–45 min', pickup: '15–20 min' };
const PAYMENT_LABELS = { blik: 'BLIK', card: 'Karta lub przelew', cash: 'Przy odbiorze' };

export default function Cart({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [receiptTotal, setReceiptTotal] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('blik');
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const focusTarget = useRef(null);
  const checkoutSuccess = receiptTotal !== null;

  const closeCart = () => {
    setIsCheckoutMode(false);
    setReceiptTotal(null);
    setFormValues(EMPTY_FORM);
    setFormErrors({});
    focusTarget.current = null;
    onClose();
  };
  const dialogRef = useModal(isOpen, closeCart);

  useEffect(() => {
    if (!focusTarget.current) return;
    dialogRef.current?.querySelector(`#${focusTarget.current}`)?.focus();
    focusTarget.current = null;
  }, [dialogRef, isCheckoutMode, checkoutSuccess, formErrors, cartItems]);

  if (!isOpen) return null;

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getDeliveryFee = () => {
    return deliveryMethod === 'delivery' ? DELIVERY_FEE : 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + getDeliveryFee();
  };

  const handleCheckoutClick = (event) => {
    event.preventDefault();
    if (cartItems.length > 0) {
      focusTarget.current = 'checkout-delivery-heading';
      setIsCheckoutMode(true);
    }
  };

  const handleBackToCart = () => {
    focusTarget.current = 'cart-checkout-start';
    setIsCheckoutMode(false);
    setFormErrors({});
  };

  const handleRemoveItem = (itemId, index) => {
    const neighbor = cartItems[index + 1] ?? cartItems[index - 1];
    focusTarget.current = neighbor ? `cart-remove-${neighbor.id}` : 'cart-return-to-menu';
    onRemoveItem(itemId);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0 || checkoutSuccess) return;
    const errors = {};

    const nameTrimmed = formValues.name.trim();
    const nameParts = nameTrimmed.split(/\s+/);
    if (!nameTrimmed) {
      errors.name = 'Imię i nazwisko są wymagane';
    } else if (nameParts.length < 2 || nameParts.some(p => p.length < 2)) {
      errors.name = 'Podaj pełne imię i nazwisko (np. Jan Kowalski)';
    }

    const phoneClean = formValues.phone.replace(/[\s-]/g, '');
    const phoneRegex = /^(?:\+48)?[0-9]{9}$/;
    if (!formValues.phone.trim()) {
      errors.phone = 'Numer telefonu jest wymagany';
    } else if (!phoneRegex.test(phoneClean)) {
      errors.phone = 'Podaj poprawny 9-cyfrowy numer telefonu';
    }
    
    if (deliveryMethod === 'delivery') {
      const streetTrimmed = formValues.street.trim();
      if (!streetTrimmed) {
        errors.street = 'Adres dostawy jest wymagany';
      } else if (!/\d/.test(streetTrimmed)) {
        errors.street = 'Podaj ulicę wraz z numerem budynku/mieszkania';
      }

      const zipTrimmed = formValues.zip.trim();
      const zipRegex = /^[0-9]{2}-[0-9]{3}$/;
      if (!zipTrimmed) {
        errors.zip = 'Kod pocztowy jest wymagany';
      } else if (!zipRegex.test(zipTrimmed)) {
        errors.zip = 'Wpisz kod pocztowy w formacie 00-000';
      }
      const cityTrimmed = formValues.city.trim();
      if (!cityTrimmed) {
        errors.city = 'Miejscowość jest wymagana';
      } else if (cityTrimmed.length < 2) {
        errors.city = 'Podaj poprawną nazwę miejscowości';
      }
    }

    if (Object.keys(errors).length > 0) {
      focusTarget.current = `checkout-${Object.keys(errors)[0]}`;
      setFormErrors(errors);
      return;
    }

    focusTarget.current = 'cart-receipt-title';
    setReceiptTotal(calculateTotal());
    onClearCart();
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        ref={dialogRef}
        className={`cart-sidebar ${isCheckoutMode ? 'checkout-mode' : ''}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Koszyk i kasa"
        tabIndex={-1}
      >
        <div className="cart-header">
          <div className="cart-title">
            {isCheckoutMode && !checkoutSuccess ? (
              <button type="button" onClick={handleBackToCart} className="cart-back-btn" aria-label="Wróć do koszyka">
                <ArrowLeft size={20} />
                <span>Kasa</span>
              </button>
            ) : (
              <>
                <ShoppingBag size={20} className="text-primary" aria-hidden="true" />
                <h2>Twoje zamówienie</h2>
              </>
            )}
          </div>
          <button type="button" onClick={closeCart} className="cart-close-btn" aria-label="Zamknij koszyk">
            <X size={20} />
          </button>
        </div>

        {checkoutSuccess ? (
          <div className="cart-checkout-success text-center">
            <div className="success-icon-container">
              <ReceiptText size={54} aria-hidden="true" />
            </div>
            <h3 id="cart-receipt-title" tabIndex={-1}>Podsumowanie zamówienia</h3>
            
            <div className="checkout-receipt">
              <div className="receipt-header">
                <span className="receipt-logo">BELLA ITALIA</span>
                <span className="receipt-tagline">AUTENTICA PIZZA NAPOLETANA</span>
              </div>
              <div className="receipt-divider"></div>
              <div className="receipt-body">
                <div className="receipt-row">
                  <span>Metoda:</span>
                  <strong>{deliveryMethod === 'delivery' ? 'Dostawa do domu' : 'Odbiór osobisty'}</strong>
                </div>
                <div className="receipt-row">
                  <span>Metoda płatności:</span>
                  <strong>{PAYMENT_LABELS[paymentMethod]}</strong>
                </div>
                {deliveryMethod === 'delivery' && (
                  <div className="receipt-row address-row">
                    <span>Adres:</span>
                    <strong>{formValues.street}, {formValues.city}</strong>
                  </div>
                )}
                <div className="receipt-row phone-row">
                  <span>Telefon:</span>
                  <strong>{formValues.phone}</strong>
                </div>
              </div>
              <div className="receipt-divider"></div>
              <div className="receipt-footer">
                <div className="receipt-row total-row">
                  <span>Suma całkowita:</span>
                  <strong>{receiptTotal} PLN</strong>
                </div>
              </div>
            </div>

            <p className="checkout-subtext">Szacowany czas realizacji <strong>{DELIVERY_TIMES[deliveryMethod]}</strong>.</p>
            <button type="button" className="cart-checkout-btn cart-receipt-close" onClick={closeCart}>
              Zamknij podsumowanie
            </button>
          </div>
        ) : (
          <div className="cart-content-layout">
            {isCheckoutMode ? (
              <form id="cart-checkout-form" className="checkout-form-container" autoComplete="off" onSubmit={handlePlaceOrder} noValidate>
                <div className="checkout-form-section">
                  <h3 id="checkout-delivery-heading" tabIndex={-1}>Metoda dostawy</h3>
                  <div className="toggle-options-grid">
                    <button
                      type="button"
                      className={`toggle-option-btn ${deliveryMethod === 'delivery' ? 'active' : ''}`}
                      aria-pressed={deliveryMethod === 'delivery'}
                      onClick={() => setDeliveryMethod('delivery')}
                    >
                      <Truck size={18} />
                      <div className="toggle-label-group">
                        <span>Dostawca</span>
                        <small>+{DELIVERY_FEE} PLN · {DELIVERY_TIMES.delivery}</small>
                      </div>
                    </button>
                    <button
                      type="button"
                      className={`toggle-option-btn ${deliveryMethod === 'pickup' ? 'active' : ''}`}
                      aria-pressed={deliveryMethod === 'pickup'}
                      onClick={() => setDeliveryMethod('pickup')}
                    >
                      <Store size={18} />
                      <div className="toggle-label-group">
                        <span>Odbiór osobisty</span>
                        <small>Bezpłatnie · {DELIVERY_TIMES.pickup}</small>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="checkout-form-section">
                  <h3>Dane kontaktowe</h3>
                  <div className="form-fields-grid">
                    <div className="form-input-wrapper">
                      <label htmlFor="checkout-name">Imię i nazwisko *</label>
                      <input
                        id="checkout-name"
                        type="text"
                        name="name"
                        required
                        value={formValues.name}
                        onChange={handleInputChange}
                        placeholder="np. Jan Kowalski"
                        className={formErrors.name ? 'input-error' : ''}
                        aria-invalid={Boolean(formErrors.name)}
                        aria-describedby={formErrors.name ? 'checkout-name-error' : undefined}
                      />
                      {formErrors.name && <span className="field-error-msg" id="checkout-name-error">{formErrors.name}</span>}
                    </div>

                    <div className="form-input-wrapper">
                      <label htmlFor="checkout-phone">Numer telefonu *</label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formValues.phone}
                        onChange={handleInputChange}
                        placeholder="np. 500-600-700"
                        className={formErrors.phone ? 'input-error' : ''}
                        aria-invalid={Boolean(formErrors.phone)}
                        aria-describedby={formErrors.phone ? 'checkout-phone-error' : undefined}
                      />
                      {formErrors.phone && <span className="field-error-msg" id="checkout-phone-error">{formErrors.phone}</span>}
                    </div>
                  </div>
                </div>

                {deliveryMethod === 'delivery' && (
                  <div className="checkout-form-section animation-fade-in">
                    <h3>Adres dostawy</h3>
                    <div className="form-fields-grid">
                      <div className="form-input-wrapper full-width">
                        <label htmlFor="checkout-street">Ulica i numer domu/mieszkania *</label>
                        <input
                          id="checkout-street"
                          type="text"
                          name="street"
                          required
                          value={formValues.street}
                          onChange={handleInputChange}
                          placeholder="np. ul. Bracka 12 m. 4"
                          className={formErrors.street ? 'input-error' : ''}
                          aria-invalid={Boolean(formErrors.street)}
                          aria-describedby={formErrors.street ? 'checkout-street-error' : undefined}
                        />
                        {formErrors.street && <span className="field-error-msg" id="checkout-street-error">{formErrors.street}</span>}
                      </div>

                      <div className="form-input-wrapper">
                        <label htmlFor="checkout-zip">Kod pocztowy *</label>
                        <input
                          id="checkout-zip"
                          type="text"
                          name="zip"
                          required
                          value={formValues.zip}
                          onChange={handleInputChange}
                          placeholder="np. 00-502"
                          className={formErrors.zip ? 'input-error' : ''}
                          aria-invalid={Boolean(formErrors.zip)}
                          aria-describedby={formErrors.zip ? 'checkout-zip-error' : undefined}
                        />
                        {formErrors.zip && <span className="field-error-msg" id="checkout-zip-error">{formErrors.zip}</span>}
                      </div>

                      <div className="form-input-wrapper">
                        <label htmlFor="checkout-city">Miejscowość *</label>
                        <input
                          id="checkout-city"
                          type="text"
                          name="city"
                          required
                          value={formValues.city}
                          onChange={handleInputChange}
                          placeholder="np. Warszawa"
                          className={formErrors.city ? 'input-error' : ''}
                          aria-invalid={Boolean(formErrors.city)}
                          aria-describedby={formErrors.city ? 'checkout-city-error' : undefined}
                        />
                        {formErrors.city && <span className="field-error-msg" id="checkout-city-error">{formErrors.city}</span>}
                      </div>
                    </div>
                  </div>
                )}

                <div className="checkout-form-section">
                  <h3><label htmlFor="checkout-notes">Uwagi do zamówienia</label></h3>
                  <div className="form-input-wrapper full-width">
                    <textarea
                      id="checkout-notes"
                      name="notes"
                      value={formValues.notes}
                      onChange={handleInputChange}
                      placeholder="Np. instrukcje dla dostawcy…"
                      rows="2"
                    />
                  </div>
                </div>

                <div className="checkout-form-section">
                  <h3>Metoda płatności</h3>
                  <div className="payment-options-grid">
                    <button
                      type="button"
                      className={`payment-option-btn ${paymentMethod === 'blik' ? 'active' : ''}`}
                      aria-pressed={paymentMethod === 'blik'}
                      onClick={() => setPaymentMethod('blik')}
                    >
                      <span className="blik-logo-styled">BLIK</span>
                    </button>
                    <button
                      type="button"
                      className={`payment-option-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                      aria-pressed={paymentMethod === 'card'}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <CreditCard size={18} />
                      <span>{PAYMENT_LABELS.card}</span>
                    </button>
                    <button
                      type="button"
                      className={`payment-option-btn ${paymentMethod === 'cash' ? 'active' : ''}`}
                      aria-pressed={paymentMethod === 'cash'}
                      onClick={() => setPaymentMethod('cash')}
                    >
                      <Landmark size={18} />
                      <span>{PAYMENT_LABELS.cash}</span>
                    </button>
                  </div>

                </div>
              </form>
            ) : (
              <div className="cart-items-container">
                {cartItems.length === 0 ? (
                  <div className="cart-empty text-center">
                    <ShoppingBag size={48} className="empty-cart-icon" />
                    <p>Twój koszyk jest pusty.</p>
                    <a id="cart-return-to-menu" href="#menu" onClick={closeCart} className="cart-empty-action">
                      Wróć do menu
                    </a>
                  </div>
                ) : (
                  cartItems.map((item, index) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        {item.isCustom && item.toppings?.length > 0 && (
                          <p className="cart-item-toppings">Dodatki: {item.toppings.join(', ')}</p>
                        )}
                        <span className="cart-item-price">{item.price} PLN</span>
                      </div>

                      <div className="cart-item-actions">
                        <div className="quantity-controls">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="qty-btn"
                            disabled={item.quantity <= 1}
                            aria-label={`Zmniejsz liczbę sztuk: ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="qty-btn"
                            aria-label={`Zwiększ liczbę sztuk: ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          id={`cart-remove-${item.id}`}
                          type="button"
                          onClick={() => handleRemoveItem(item.id, index)}
                          className="btn-remove"
                          aria-label={`Usuń z koszyka: ${item.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {cartItems.length > 0 && (
              <div className="cart-summary-panel">
                {isCheckoutMode && (
                  <div className="checkout-summary-items">
                    <h4>Podsumowanie zamówienia</h4>
                    <div className="checkout-items-mini-list">
                      {cartItems.map((item) => (
                        <div key={item.id} className="checkout-mini-item">
                          <span>{item.quantity}x {item.name}</span>
                          <span>{item.price * item.quantity} PLN</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="cart-summary-billing-container">
                  <div className="summary-billing-details">
                    {isCheckoutMode ? (
                      <>
                        <div className="summary-row">
                          <span>Wartość dań:</span>
                          <span>{calculateSubtotal()} PLN</span>
                        </div>
                        <div className="summary-row">
                          <span>Metoda dostawy ({deliveryMethod === 'delivery' ? 'Dostawca' : 'Odbiór'}):</span>
                          <span>{getDeliveryFee() === 0 ? 'Bezpłatnie' : `${getDeliveryFee()} PLN`}</span>
                        </div>
                        <div className="summary-row summary-total-row">
                          <span>Suma całkowita:</span>
                          <span className="summary-total">{calculateTotal()} PLN</span>
                        </div>
                      </>
                    ) : (
                      <div className="summary-row summary-total-row">
                        <span>Wartość dań:</span>
                        <span className="summary-total">{calculateSubtotal()} PLN</span>
                      </div>
                    )}
                  </div>

                  {isCheckoutMode ? (
                    <button
                      type="submit"
                      form="cart-checkout-form"
                      className="cart-checkout-btn place-order-btn"
                    >
                      {paymentMethod === 'cash' ? 'Zamów' : 'Zapłać'} <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  ) : (
                    <button id="cart-checkout-start" type="button" onClick={handleCheckoutClick} className="cart-checkout-btn">
                      Przejdź do kasy <ArrowRight size={18} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
