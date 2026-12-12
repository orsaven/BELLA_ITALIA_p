import React, { useCallback, useId, useRef, useState } from 'react';
import { ChevronDown, Flame, Leaf, Plus, Star, X } from 'lucide-react';
import useModal from '../../hooks/useModal.js';
import './Menu.css';

import aranciataRossaImg from '../../assets/menu/aranciata-rossa.jpg';
import bruschettaPomodoroImg from '../../assets/menu/bruschetta-pomodoro.jpg';
import burrataPomodoriniImg from '../../assets/menu/burrata-pomodorini.jpg';
import cannoliSicilianiImg from '../../assets/menu/cannoli-siciliani.jpg';
import diavolaCalabreseImg from '../../assets/menu/diavola-calabrese.jpg';
import focacciaBareseImg from '../../assets/menu/focaccia-barese.jpg';
import lemoniadaSycylijskaImg from '../../assets/menu/lemoniada-sycylijska.jpg';
import margheritaClassicaImg from '../../assets/menu/margherita-classica.jpg';
import pannaCottaLamponeImg from '../../assets/menu/panna-cotta-lampone.jpg';
import prosciuttoRucolaImg from '../../assets/menu/prosciutto-rucola.jpg';
import quattroFormaggiImg from '../../assets/menu/quattro-formaggi.jpg';
import salsicciaFriarielliImg from '../../assets/menu/salsiccia-friarielli.jpg';
import tartufataFunghiImg from '../../assets/menu/tartufata-funghi.jpg';
import tiramisuDellaCasaImg from '../../assets/menu/tiramisu-della-casa.jpg';
import winoDomowePrimitivoImg from '../../assets/menu/wino-domowe-primitivo.jpg';
import aranciataRossaSideImg from '../../assets/menu/sides/aranciata-rossa-side.jpg';
import bruschettaPomodoroSideImg from '../../assets/menu/sides/bruschetta-pomodoro-side.jpg';
import burrataPomodoriniSideImg from '../../assets/menu/sides/burrata-pomodorini-side.jpg';
import cannoliSicilianiSideImg from '../../assets/menu/sides/cannoli-siciliani-side.jpg';
import diavolaCalabreseSideImg from '../../assets/menu/sides/diavola-calabrese-side.jpg';
import focacciaBareseSideImg from '../../assets/menu/sides/focaccia-barese-side.jpg';
import lemoniadaSycylijskaSideImg from '../../assets/menu/sides/lemoniada-sycylijska-side.jpg';
import margheritaClassicaSideImg from '../../assets/menu/sides/margherita-classica-side.jpg';
import pannaCottaLamponeSideImg from '../../assets/menu/sides/panna-cotta-lampone-side.jpg';
import prosciuttoRucolaSideImg from '../../assets/menu/sides/prosciutto-rucola-side.jpg';
import quattroFormaggiSideImg from '../../assets/menu/sides/quattro-formaggi-side.jpg';
import salsicciaFriarielliSideImg from '../../assets/menu/sides/salsiccia-friarielli-side.jpg';
import tartufataFunghiSideImg from '../../assets/menu/sides/tartufata-funghi-side.jpg';
import tiramisuDellaCasaSideImg from '../../assets/menu/sides/tiramisu-della-casa-side.jpg';
import winoDomowePrimitivoSideImg from '../../assets/menu/sides/wino-domowe-primitivo-side.jpg';

const pizzaSizes = (basePrice) => [
  { id: '28', label: '28 cm', price: basePrice - 4 },
  { id: '32', label: '32 cm', price: basePrice },
  { id: '40', label: '40 cm', price: basePrice + 13 },
];

const MENU_ITEMS = [
  {
    id: 'm1',
    name: 'Margherita Classica',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'San Marzano, mozzarella di bufala, bazylia, oliwa extra virgin.',
    longDescription: 'Najprostsza pizza w karcie, ale właśnie dlatego najbardziej wymagająca. Liczy się tu ciasto, dobry pomidor i mleczna mozzarella.',
    price: 32,
    image: margheritaClassicaImg,
    detailImage: margheritaClassicaSideImg,
    tags: ['veggie'],
    allergens: ['gluten', 'mleko'],
    rating: 4.9,
    reviews: 186,
    sizes: pizzaSizes(32),
    similar: ['m4', 'm5', 'm8'],
  },
  {
    id: 'm2',
    name: 'Diavola Calabrese',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'Pomidor, mozzarella fior di latte, spianata piccante, nduja, czerwona cebula.',
    longDescription: 'Wyrazista, pikantna i tłusta dokładnie tam, gdzie powinna. Nduja rozpuszcza się w sosie i daje głębię bez przykrywania ciasta.',
    price: 39,
    image: diavolaCalabreseImg,
    detailImage: diavolaCalabreseSideImg,
    tags: ['spicy'],
    allergens: ['gluten', 'mleko'],
    rating: 4.8,
    reviews: 141,
    sizes: pizzaSizes(39),
    similar: ['m6', 'm4', 'm1'],
  },
  {
    id: 'm3',
    name: 'Tartufata e Funghi',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'Krem truflowy, mozzarella, pieczone pieczarki, rukola, oliwa truflowa.',
    longDescription: 'Ciemniejszy, ziemisty profil smaku. Pieczarki są mocno dopieczone, a trufla zostaje eleganckim tłem, nie perfumą.',
    price: 41,
    image: tartufataFunghiImg,
    detailImage: tartufataFunghiSideImg,
    tags: ['veggie'],
    allergens: ['gluten', 'mleko'],
    rating: 4.7,
    reviews: 98,
    sizes: pizzaSizes(41),
    similar: ['m5', 'm9', 'm1'],
  },
  {
    id: 'm4',
    name: 'Prosciutto e Rucola',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'Pomidor, mozzarella, prosciutto di Parma, rukola, płatki parmezanu.',
    longDescription: 'Ciepły spód i chłodna, świeża góra. Prosciutto trafia na pizzę po wypieku, żeby zachować miękkość i słony aromat.',
    price: 44,
    image: prosciuttoRucolaImg,
    detailImage: prosciuttoRucolaSideImg,
    tags: [],
    allergens: ['gluten', 'mleko'],
    rating: 4.9,
    reviews: 164,
    sizes: pizzaSizes(44),
    similar: ['m1', 'm2', 'm9'],
  },
  {
    id: 'm5',
    name: 'Quattro Formaggi',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'Fior di latte, gorgonzola dolce, taleggio, parmezan, świeżo mielony pieprz.',
    longDescription: 'Kremowa, intensywna pizza serowa bez przypadkowej ciężkości. Pieprz i przypieczony rant trzymają ją w równowadze.',
    price: 42,
    image: quattroFormaggiImg,
    detailImage: quattroFormaggiSideImg,
    tags: ['veggie'],
    allergens: ['gluten', 'mleko'],
    rating: 4.8,
    reviews: 121,
    sizes: pizzaSizes(42),
    similar: ['m3', 'm1', 'm11'],
  },
  {
    id: 'm6',
    name: 'Salsiccia e Friarielli',
    category: 'pizzas',
    categoryLabel: 'Pizza',
    description: 'Mozzarella, włoska salsiccia, friarielli, czosnek, oliwa z peperoncino.',
    longDescription: 'Południowy smak: gorzkawe friarielli, soczysta salsiccia i delikatny ogień peperoncino. Pizza dla tych, którzy lubią konkretny charakter.',
    price: 45,
    image: salsicciaFriarielliImg,
    detailImage: salsicciaFriarielliSideImg,
    tags: ['spicy'],
    allergens: ['gluten', 'mleko'],
    rating: 4.8,
    reviews: 87,
    sizes: pizzaSizes(45),
    similar: ['m2', 'm4', 'm7'],
  },
  {
    id: 'm7',
    name: 'Focaccia Barese',
    category: 'starters',
    categoryLabel: 'Przystawka',
    description: 'Chrupiące pieczywo z oliwą extra virgin, rozmarynem i solą morską.',
    longDescription: 'Prosta focaccia do dzielenia przy stole. Najlepsza na start, z oliwą i kieliszkiem czerwonego wina.',
    price: 19,
    image: focacciaBareseImg,
    detailImage: focacciaBareseSideImg,
    tags: ['veggie'],
    allergens: ['gluten'],
    rating: 4.6,
    reviews: 74,
    similar: ['m8', 'm9', 'm15'],
  },
  {
    id: 'm8',
    name: 'Bruschetta al Pomodoro',
    category: 'starters',
    categoryLabel: 'Przystawka',
    description: 'Grzanka czosnkowa, pomidory, bazylia, oliwa i odrobina morskiej soli.',
    longDescription: 'Grillowana kromka, dojrzały pomidor i dobra oliwa. Lekka przystawka, która dobrze otwiera apetyt przed pizzą.',
    price: 24,
    image: bruschettaPomodoroImg,
    detailImage: bruschettaPomodoroSideImg,
    tags: ['veggie'],
    allergens: ['gluten'],
    rating: 4.7,
    reviews: 68,
    similar: ['m7', 'm9', 'm1'],
  },
  {
    id: 'm9',
    name: 'Burrata con Pomodorini',
    category: 'starters',
    categoryLabel: 'Przystawka',
    description: 'Kremowa burrata, pomidorki, bazylia, pieprz i krople starego balsamico.',
    longDescription: 'Miękka burrata, słodkie pomidorki i balsamico. Spokojna, elegancka przystawka do dzielenia.',
    price: 34,
    image: burrataPomodoriniImg,
    detailImage: burrataPomodoriniSideImg,
    tags: ['veggie'],
    allergens: ['mleko'],
    rating: 4.8,
    reviews: 93,
    similar: ['m8', 'm3', 'm4'],
  },
  {
    id: 'm10',
    name: 'Tiramisu della Casa',
    category: 'desserts',
    categoryLabel: 'Deser',
    description: 'Mascarpone, espresso, amaretto, kakao i biszkopty savoiardi.',
    longDescription: 'Klasyczne tiramisu robione w domu: kremowe, kawowe, z lekką nutą amaretto i gorzkim kakao.',
    price: 22,
    image: tiramisuDellaCasaImg,
    detailImage: tiramisuDellaCasaSideImg,
    tags: ['alcohol'],
    allergens: ['gluten', 'mleko', 'jaja'],
    rating: 4.9,
    reviews: 132,
    similar: ['m11', 'm12', 'm15'],
  },
  {
    id: 'm11',
    name: 'Panna Cotta al Lampone',
    category: 'desserts',
    categoryLabel: 'Deser',
    description: 'Waniliowa panna cotta, mus malinowy, świeża mięta i kruszone pistacje.',
    longDescription: 'Lekka, chłodna panna cotta z kwaśną maliną. Dobra po pikantnej pizzy albo jako spokojne zakończenie kolacji.',
    price: 19,
    image: pannaCottaLamponeImg,
    detailImage: pannaCottaLamponeSideImg,
    tags: [],
    allergens: ['mleko', 'orzechy'],
    rating: 4.7,
    reviews: 83,
    similar: ['m10', 'm12', 'm14'],
  },
  {
    id: 'm12',
    name: 'Cannoli Siciliani',
    category: 'desserts',
    categoryLabel: 'Deser',
    description: 'Kruche rurki, ricotta, skórka pomarańczowa, pistacje i ciemna czekolada.',
    longDescription: 'Sycylijski deser z chrupiącą skorupką i kremową ricottą. Pistacje i pomarańcza robią całą robotę.',
    price: 23,
    image: cannoliSicilianiImg,
    detailImage: cannoliSicilianiSideImg,
    tags: [],
    allergens: ['gluten', 'mleko', 'jaja', 'orzechy'],
    rating: 4.8,
    reviews: 79,
    similar: ['m10', 'm11', 'm13'],
  },
  {
    id: 'm13',
    name: 'Lemoniada Sycylijska',
    category: 'drinks',
    categoryLabel: 'Napój',
    description: 'Cytryny sycylijskie, mięta, miód i mocno schłodzona woda gazowana.',
    longDescription: 'Świeża, kwaśna i lekko słodka. Dobrze czyści podniebienie między kawałkami pizzy.',
    price: 15,
    image: lemoniadaSycylijskaImg,
    detailImage: lemoniadaSycylijskaSideImg,
    tags: ['veggie'],
    allergens: [],
    rating: 4.6,
    reviews: 56,
    similar: ['m14', 'm8', 'm12'],
  },
  {
    id: 'm14',
    name: 'Aranciata Rossa',
    category: 'drinks',
    categoryLabel: 'Napój',
    description: 'Czerwona pomarańcza, rozmaryn, lód i skórka cytrusowa.',
    longDescription: 'Głębsza, bardziej wytrawna oranżada z czerwonej pomarańczy. Pasuje do serowych i pikantnych pizz.',
    price: 16,
    image: aranciataRossaImg,
    detailImage: aranciataRossaSideImg,
    tags: ['veggie'],
    allergens: [],
    rating: 4.6,
    reviews: 49,
    similar: ['m13', 'm2', 'm11'],
  },
  {
    id: 'm15',
    name: 'Wino Domowe Primitivo',
    category: 'drinks',
    categoryLabel: 'Wino',
    description: 'Karafka 250 ml czerwonego wina z Apulii, wytrawnego i pełnego.',
    longDescription: 'Domowe czerwone wino do pizzy: ciemne owoce, lekka przyprawowość i miękki finisz.',
    price: 28,
    image: winoDomowePrimitivoImg,
    detailImage: winoDomowePrimitivoSideImg,
    tags: ['alcohol'],
    allergens: ['siarczyny'],
    rating: 4.7,
    reviews: 61,
    similar: ['m10', 'm7', 'm14'],
  },
];

const CATEGORIES = [
  { id: 'all', name: 'Wszystko' },
  { id: 'pizzas', name: 'Pizze' },
  { id: 'starters', name: 'Przystawki' },
  { id: 'desserts', name: 'Desery' },
  { id: 'drinks', name: 'Napoje' },
];

const TRAIT_FILTERS = [
  { id: 'all', name: 'Wszystkie' },
  { id: 'veggie', name: 'Wege' },
  { id: 'spicy', name: 'Pikantne' },
  { id: 'noAlcohol', name: 'Bez alkoholu' },
];

const formatAllergens = (allergens) => allergens.length ? allergens.join(', ') : 'brak głównych alergenów';

function Rating({ rating, reviews }) {
  return (
    <div className="menu-rating" aria-label={`Ocena ${rating} na 5, ${reviews} opinii`}>
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={15} fill="currentColor" className={star <= Math.round(rating) ? 'star-on' : 'star-off'} />
        ))}
      </div>
      <span>{rating.toFixed(1)} / {reviews} opinii</span>
    </div>
  );
}

function MenuCard({ item, onOpenDetails }) {
  const hasSizes = Boolean(item.sizes?.length);
  const startingPrice = hasSizes ? Math.min(...item.sizes.map((size) => size.price)) : item.price;

  return (
    <article className="menu-card">
      <div className="menu-card-image">
        <img 
          src={item.image} 
          alt={item.name} 
          loading="lazy" 
          width={640}
          height={480}
        />
      </div>

      <div className="menu-card-body">
        <div className="menu-card-meta">
          <span>{item.categoryLabel}</span>
          <div className="menu-item-tags">
            {item.tags.includes('veggie') && (
              <span className="tag tag-veggie" title="Wegetariańskie">
                <Leaf size={13} aria-hidden="true" /> Wegetariańskie
              </span>
            )}
            {item.tags.includes('spicy') && (
              <span className="tag tag-spicy" title="Pikantne">
                <Flame size={13} aria-hidden="true" /> Pikantne
              </span>
            )}
          </div>
        </div>

        <h3>{item.name}</h3>
        <p className="menu-card-description">{item.description}</p>

        <div className="menu-card-footer">
          <span className="menu-item-price">{hasSizes ? 'od ' : ''}{startingPrice} PLN</span>
          <button
            type="button"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onOpenDetails(item);
            }}
            className="btn-add-cart"
            aria-label={`Wybierz ${item.name}`}
            aria-haspopup="dialog"
          >
            <Plus size={15} aria-hidden="true" /> Wybierz
          </button>
        </div>
      </div>
    </article>
  );
}

function MenuModal({ initialItem, allItems, onClose, onAddToCart }) {
  const [item, setItem] = useState(initialItem);
  const [selectedSizeId, setSelectedSizeId] = useState(null);
  const dialogRef = useModal(true, onClose);
  const titleId = useId();

  const selectedSize = item.sizes?.find((size) => size.id === selectedSizeId) ?? item.sizes?.[1] ?? item.sizes?.[0];
  const currentPrice = selectedSize?.price ?? item.price;
  const similarItems = item.similar
    .map((id) => allItems.find((candidate) => candidate.id === id))
    .filter(Boolean);

  const handleAdd = () => {
    if (selectedSize) {
      onAddToCart({
        ...item,
        id: `${item.id}-${selectedSize.id}`,
        name: `${item.name} (${selectedSize.label})`,
        price: selectedSize.price,
        selectedSize: selectedSize.label,
      });
    } else {
      onAddToCart(item);
    }
    onClose();
  };

  const handleSelectSimilar = (similar) => {
    dialogRef.current?.focus({ preventScroll: true });
    setItem(similar);
    setSelectedSizeId(null);
  };

  return (
    <div className="menu-modal-overlay" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        className="menu-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <button type="button" className="menu-modal-close" onClick={onClose} aria-label="Zamknij szczegóły">
          <X size={20} aria-hidden="true" />
        </button>

        <div className="menu-modal-layout">
          <div className="menu-modal-image">
            <img
              src={item.detailImage || item.image}
              alt={item.name}
              width={640}
              height={480}
            />
          </div>

          <div className="menu-modal-content">
            <span className="accent-text">{item.categoryLabel}</span>
            <h3 id={titleId}>{item.name}</h3>
            <Rating rating={item.rating} reviews={item.reviews} />
            <p>{item.longDescription}</p>

            {selectedSize && (
              <div className="pizza-size-picker">
                <span>Rozmiar pizzy</span>
                <div role="group" aria-label="Rozmiar pizzy">
                  {item.sizes.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      className={selectedSize.id === size.id ? 'active' : ''}
                      aria-pressed={selectedSize.id === size.id}
                      onClick={() => setSelectedSizeId(size.id)}
                    >
                      {size.label}
                      <small>{size.price} PLN</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="menu-modal-info">
              <div>
                <span>Alergeny</span>
                <p>{formatAllergens(item.allergens)}</p>
              </div>
              <div>
                <span>Cena</span>
                <p>{currentPrice} PLN</p>
              </div>
            </div>

            <div className="similar-menu">
              <span>Podobne</span>
              <div>
                {similarItems.map((similar) => (
                  <button
                    key={similar.id}
                    type="button"
                    onClick={() => handleSelectSimilar(similar)}
                  >
                    <img
                      src={similar.image}
                      alt=""
                      width={80}
                      height={80}
                    />
                    <span>{similar.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="btn btn-primary menu-modal-add" onClick={handleAdd}>
              <Plus size={16} /> Dodaj do koszyka
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Menu({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTrait, setActiveTrait] = useState('all');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedItem, setSelectedItem] = useState(null);
  const defaultCategoryRef = useRef(null);
  const closeDetails = useCallback(() => setSelectedItem(null), []);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setVisibleCount(6);
  };

  const handleTraitChange = (traitId) => {
    setActiveTrait(traitId);
    setVisibleCount(6);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveTrait('all');
    setVisibleCount(6);
    defaultCategoryRef.current?.focus();
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const categoryMatches = activeCategory === 'all' || item.category === activeCategory;
    const traitMatches =
      activeTrait === 'all'
      || item.tags.includes(activeTrait)
      || (activeTrait === 'noAlcohol' && !item.tags.includes('alcohol'));

    return categoryMatches && traitMatches;
  });

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleItems.length < filteredItems.length;

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="menu-heading">
          <h2>Wybierz Swoje Smaki</h2>
        </div>

        <div className="menu-filter-bar">
          <div className="categories-tabs" role="group" aria-label="Kategorie menu">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                ref={cat.id === 'all' ? defaultCategoryRef : undefined}
                className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                aria-pressed={activeCategory === cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                type="button"
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="trait-tabs" role="group" aria-label="Cechy dań">
            {TRAIT_FILTERS.map((trait) => (
              <button
                key={trait.id}
                className={`tab-btn trait-btn ${activeTrait === trait.id ? 'active' : ''}`}
                aria-pressed={activeTrait === trait.id}
                onClick={() => handleTraitChange(trait.id)}
                type="button"
              >
                {trait.name}
              </button>
            ))}
          </div>
        </div>

        <p className="menu-empty-message" role="status">{visibleItems.length === 0 && 'Brak dań pasujących do wybranych filtrów.'}</p>
        {visibleItems.length === 0 && (
          <button type="button" className="menu-more-btn" onClick={handleResetFilters}>
            Wyczyść filtry
          </button>
        )}

        <div className="menu-grid">
          {visibleItems.map((item) => (
            <MenuCard key={item.id} item={item} onOpenDetails={setSelectedItem} />
          ))}
        </div>

        {hasMore && (
          <div className="menu-more">
            <button
              type="button"
              className="menu-more-btn"
              onClick={() => setVisibleCount((count) => count + 6)}
            >
              Pokaż więcej <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>

      {selectedItem && (
        <MenuModal
          initialItem={selectedItem}
          allItems={MENU_ITEMS}
          onClose={closeDetails}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
}
