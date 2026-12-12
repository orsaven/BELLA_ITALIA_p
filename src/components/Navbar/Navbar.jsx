import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Menu, X, Utensils } from 'lucide-react';
import useModal from '../../hooks/useModal.js';
import './Navbar.css';

const navLinks = [
  { name: 'O nas', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Kreator Pizzy', href: '#builder' },
  { name: 'Galeria', href: '#gallery' },
  { name: 'Rezerwacja', href: '#reservation' },
];

export default function Navbar({ cartCount, onCartClick, cartTriggerRef }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoRef = useRef(null);
  const closeMenu = () => setIsOpen(false);
  const menuRef = useModal(isOpen, closeMenu);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const mobile = window.matchMedia('(max-width: 768px)');
    const handleLayoutChange = (event) => {
      if (event.matches) return;
      setIsOpen(false);
      requestAnimationFrame(() => logoRef.current?.focus({ preventScroll: true }));
    };
    mobile.addEventListener('change', handleLayoutChange);
    return () => mobile.removeEventListener('change', handleLayoutChange);
  }, [isOpen]);

  function followMobileLink(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    closeMenu();
    if (section) {
      requestAnimationFrame(() => {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      });
    }
  }

  return (
    <nav className={`navbar${isScrolled ? ' scrolled' : ''}`} aria-label="Nawigacja główna">
      <div className="container nav-container">
        <a href="#home" className="logo-link" ref={logoRef}>
          <Utensils className="logo-icon" />
          <span>Bella Italia</span>
        </a>

        <div className="nav-menu">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-item">
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button type="button" onClick={onCartClick} ref={cartTriggerRef} className="cart-trigger" aria-label="Koszyk">
            <ShoppingBag className="cart-icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="mobile-toggle"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-controls={isOpen ? 'mobile-navigation' : undefined}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-navigation" className="mobile-menu" ref={menuRef}
          role="dialog" aria-modal="true" aria-label="Nawigacja mobilna" tabIndex={-1}>
          <button
            type="button"
            className="mobile-menu-close"
            onClick={closeMenu}
            aria-label="Zamknij menu"
          >
            <X size={24} aria-hidden="true" />
          </button>
          <div className="mobile-links">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="mobile-nav-item" onClick={followMobileLink}>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
