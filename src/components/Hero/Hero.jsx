import React from 'react';
import { ArrowRight } from 'lucide-react';
import pizzaHero from '../../assets/pizza_hero.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-wrapper">
        <img 
          src={pizzaHero} 
          alt="Wnętrze pizzerii Bella Italia z chrupiącą pizzą" 
          className="hero-bg-img" 
          width={1600}
          height={900}
        />
        <div className="hero-bg-overlay"></div>
      </div>
      
      <div className="hero-content-container">
        <div className="container">
          <div className="hero-content-wrapper">
            <h1 className="hero-title">
              <span className="hero-title-main">Pizza z pieca.</span>
              <span className="italic-serif">Prosto na stół.</span>
            </h1>
            <p className="hero-description">
              Ciasto dojrzewa dwa dni, sos robimy z San Marzano, a piec robi swoje. Wpadnij na klasykę albo złóż pizzę po swojemu.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="btn btn-primary">
                Zobacz menu <ArrowRight size={16} className="arrow-icon" />
              </a>
              <a href="#builder" className="btn btn-link">
                Złóż własną
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
