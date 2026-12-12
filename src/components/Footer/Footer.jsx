import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { OPENING_HOURS, formatClock } from '../../openingHours.js';
import './Footer.css';

const ADDRESS = 'ul. Włoska 12, 00-001 Warszawa';
const MAP_QUERY = encodeURIComponent(`${ADDRESS}, Polska`);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-grid-compact">
          
          <div className="footer-col-brand">
            <span className="footer-logo">Bella Italia</span>
            <p className="footer-tagline">Tradycyjna pizza neapolitańska z pieca opalanego drewnem.</p>
            <p className="footer-copyright">&copy; {new Date().getFullYear()} Bella Italia. Wszystkie prawa zastrzeżone.</p>
          </div>
          
          <div className="footer-col-info">
            <h3>Adres i kontakt</h3>
            <div className="footer-info-item">
              <MapPin size={14} />
              <span>{ADDRESS}</span>
            </div>
            <div className="footer-info-item">
              <Phone size={14} />
              <a href="tel:+48221234567">+48 22 123 45 67</a>
            </div>
            <div className="footer-info-item">
              <Mail size={14} />
              <a href="mailto:ciao@bellaitalia.pl">ciao@bellaitalia.pl</a>
            </div>
          </div>

          <div className="footer-col-hours">
            <h3>Godziny otwarcia</h3>
            {OPENING_HOURS.map(({ label, opensAt, closesAt }) => (
              <p key={label}>{label}: {formatClock(opensAt)}–{formatClock(closesAt)}</p>
            ))}
          </div>

          <div className="footer-col-map">
            <div className="footer-mini-map">
              <iframe
                title="Mini mapa dojazdu do Bella Italia"
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-hidden="true"
                tabIndex={-1}
              />
              <a className="map-overlay-hint" href={MAP_LINK} target="_blank" rel="noopener noreferrer"
                aria-label="Otwórz trasę do Bella Italia w Google Maps">Otwórz mapę</a>
            </div>
          </div>

        </div>
        <small className="footer-demo-note">
          Bella Italia to projekt demonstracyjny wykonany przez ORSAVEN. Zamówienia, płatności i rezerwacje mają charakter symulacyjny.
        </small>
      </div>
    </footer>
  );
}
