import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigation.js';
import { siteInfo } from '../../data/site.js';
import Container from '../common/Container.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 8);
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <Container className="site-header__inner">
        <NavLink
          aria-label={`${siteInfo.name} home`}
          className="brand-mark"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          <img
            alt=""
            aria-hidden="true"
            className="brand-mark__logo"
            decoding="async"
            height={40}
            src={siteInfo.logoSrc}
            width={40}
          />
          <span className="brand-mark__text">
            <span className="brand-mark__name">DUROGUARD</span>
            <span className="brand-mark__descriptor">DURABLE ✦ STRONG ✦ SECURE</span>
          </span>
        </NavLink>

        <nav
          aria-label="Primary navigation"
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="primary-navigation"
        >
          {navigationItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
              }
              end={item.to === '/'}
              key={item.to}
              onClick={() => {
                setMenuOpen(false);
                if (
                  item.to === '/features#confirmed-features' &&
                  location.pathname === '/features' &&
                  location.hash === '#confirmed-features'
                ) {
                  window.requestAnimationFrame(() => {
                    document
                      .getElementById('confirmed-features')
                      ?.scrollIntoView({ block: 'start' });
                  });
                }
              }}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="menu-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={22} />
            ) : (
              <Menu aria-hidden="true" size={22} />
            )}
          </button>
        </div>
      </Container>
    </header>
  );
}
