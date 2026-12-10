import React, { useEffect, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { id: 'duft-erleben', label: 'Duft & Noten' },
  { id: 'atelier-3d', label: 'Schlange & Atelier' },
  { id: 'kollektion', label: 'Vitrinen' },
  { id: 'maison', label: 'Modenschau' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  activeSection,
  onNavigate,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand-mark"
          aria-label="Maison Khepri Startseite"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
        >
          <span className="brand-name">MAISON KHEPRI</span>
          <span className="brand-sub">Gizeh · Paris</span>
        </a>

        <nav aria-label="Hauptnavigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button type="button" className="nav-bag-link" onClick={onOpenCart}>
          <span>Warenkorb</span>
          <span className="nav-bag-count">({cartCount})</span>
        </button>
      </div>
    </header>
  );
};
