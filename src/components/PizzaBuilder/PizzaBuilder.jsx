import React, { useMemo, useState } from 'react';
import { Check, Plus, RefreshCw, ShoppingCart } from 'lucide-react';
import './PizzaBuilder.css';

const SIZES = [
  { id: '28', label: '28 cm', price: 20 },
  { id: '32', label: '32 cm', price: 26 },
  { id: '40', label: '40 cm', price: 39 },
];

const SAUCES = [
  { id: 'tomato', name: 'San Marzano', price: 4 },
  { id: 'cream', name: 'Krem truflowy', price: 7 },
  { id: 'bianca', name: 'Bianca', price: 5 },
];

const TOPPINGS = [
  { id: 'mozzarella', name: 'Mozzarella', price: 6 },
  { id: 'pepperoni', name: 'Spianata piccante', price: 8 },
  { id: 'mushrooms', name: 'Pieczarki', price: 5 },
  { id: 'basil', name: 'Bazylia', price: 3 },
  { id: 'prosciutto', name: 'Prosciutto', price: 10 },
  { id: 'olives', name: 'Oliwki', price: 4 },
];

const DEFAULT_TOPPINGS = {
  mozzarella: true,
  pepperoni: false,
  mushrooms: false,
  basil: true,
  prosciutto: false,
  olives: false,
};

function OrderNote({ size, sauce, selectedToppingItems, total }) {
  return (
    <div className="order-note">
      <h3 id="builder-order-title">Twoja pizza</h3>

      <dl className="order-note-details">
        <div>
          <dt>Rozmiar</dt>
          <dd>{size.label}</dd>
        </div>
        <div>
          <dt>Sos</dt>
          <dd>{sauce.name}</dd>
        </div>
        <div>
          <dt>Dodatki</dt>
          <dd>
            {selectedToppingItems.length ? (
              <ul>
                {selectedToppingItems.map((topping) => (
                  <li key={topping.id}>{topping.name}</li>
                ))}
              </ul>
            ) : 'Bez dodatków'}
          </dd>
        </div>
      </dl>

      <div className="order-note-footer">
        <span>Razem</span>
        <output aria-label="Cena pizzy" aria-live="polite" aria-atomic="true">{total} PLN</output>
      </div>
    </div>
  );
}

export default function PizzaBuilder({ onAddCustomPizza }) {
  const [selectedSize, setSelectedSize] = useState('32');
  const [selectedSauce, setSelectedSauce] = useState('tomato');
  const [selectedToppings, setSelectedToppings] = useState(DEFAULT_TOPPINGS);

  const size = SIZES.find((item) => item.id === selectedSize);
  const sauce = SAUCES.find((item) => item.id === selectedSauce);

  const selectedToppingItems = useMemo(
    () => TOPPINGS.filter((topping) => selectedToppings[topping.id]),
    [selectedToppings],
  );

  const total = useMemo(() => {
    const toppingsTotal = selectedToppingItems.reduce((sum, topping) => sum + topping.price, 0);
    return size.price + sauce.price + toppingsTotal;
  }, [sauce.price, selectedToppingItems, size.price]);

  const toggleTopping = (toppingId) => {
    setSelectedToppings((prev) => ({
      ...prev,
      [toppingId]: !prev[toppingId],
    }));
  };

  const resetPizza = () => {
    setSelectedSize('32');
    setSelectedSauce('tomato');
    setSelectedToppings(DEFAULT_TOPPINGS);
  };

  const handleAddToCart = () => {
    const toppingNames = selectedToppingItems.map((topping) => topping.name);

    onAddCustomPizza({
      id: `custom-${Date.now()}`,
      name: `Własna pizza ${size.label}`,
      price: total,
      quantity: 1,
      isCustom: true,
      toppings: [sauce.name, ...toppingNames],
    });
  };

  return (
    <section id="builder" className="builder-section" aria-labelledby="builder-title">
      <div className="container">
        <div className="builder-heading">
          <h2 id="builder-title">Złóż własną pizzę</h2>
        </div>

        <div className="builder-grid">
          <div className="builder-controls">
            <fieldset className="builder-group">
              <legend>Rozmiar</legend>
              <div className="builder-options">
                {SIZES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedSize === item.id}
                    onClick={() => setSelectedSize(item.id)}
                  >
                    <span>{item.label}</span>
                    <small>{item.price} PLN</small>
                    {selectedSize === item.id && <Check className="builder-selection" size={14} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="builder-group">
              <legend>Sos</legend>
              <div className="builder-options builder-options--sauces">
                {SAUCES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedSauce === item.id}
                    onClick={() => setSelectedSauce(item.id)}
                  >
                    <span>{item.name}</span>
                    <small>+{item.price} PLN</small>
                    {selectedSauce === item.id && <Check className="builder-selection" size={14} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="builder-group">
              <legend>Dodatki</legend>
              <div className="builder-toppings">
                {TOPPINGS.map((topping) => (
                  <button
                    key={topping.id}
                    type="button"
                    aria-pressed={selectedToppings[topping.id]}
                    onClick={() => toggleTopping(topping.id)}
                  >
                    <span className="builder-topping-mark" aria-hidden="true">
                      {selectedToppings[topping.id] ? <Check size={14} /> : <Plus size={14} />}
                    </span>
                    <strong>{topping.name}</strong>
                    <small>+{topping.price} PLN</small>
                  </button>
                ))}
              </div>
            </fieldset>

            <button type="button" className="builder-reset" onClick={resetPizza}>
              <RefreshCw size={15} aria-hidden="true" /> Resetuj pizzę
            </button>
          </div>

          <aside className="builder-summary" aria-labelledby="builder-order-title">
            <OrderNote size={size} sauce={sauce} selectedToppingItems={selectedToppingItems} total={total} />
            <button type="button" className="builder-add" onClick={handleAddToCart}>
              <ShoppingCart size={18} aria-hidden="true" /> Dodaj do zamówienia
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
