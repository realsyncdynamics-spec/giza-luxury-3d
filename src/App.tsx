import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PRODUCTS, type CartItem, type FragranceProduct, type FragranceSize } from './data/products';
import { Navbar } from './components/Navbar';
import { ChapterRail, CHAPTERS } from './components/ChapterRail';
import { HeroGiza3D } from './components/HeroGiza3D';
import { ScentSynesthesiaSection } from './components/ScentSynesthesiaSection';
import { AtelierSection } from './components/AtelierSection';
import { CollectionSection } from './components/CollectionSection';
import { HeritageSection } from './components/HeritageSection';
import { CartDrawer } from './components/CartDrawer';

export const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<FragranceProduct>(PRODUCTS[0]);
  const [engraving, setEngraving] = useState<string>('M · K');
  const [serpentTrance, setSerpentTrance] = useState<boolean>(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const lenisRef = useRef<Lenis | null>(null);

  // Mount Lenis for buttery-slow, weighty inertial luxury scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.55,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScrollUpdate = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);

      // Determine active chapter smoothly based on viewport midpoint
      const mid = window.scrollY + window.innerHeight * 0.42;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= mid) {
          current = ch.id;
        }
      }
      setActiveSection(current);
    };

    lenis.on('scroll', onScrollUpdate);
    onScrollUpdate();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while cart drawer is open
  useEffect(() => {
    if (cartOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [cartOpen]);

  const smoothScrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        duration: 1.65,
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: FragranceProduct,
    size: FragranceSize,
    customEngraving?: string
  ) => {
    const cleanEngraving = customEngraving?.trim() || undefined;
    const key = `${product.id}-${size.ml}-${cleanEngraving ?? ''}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          product,
          size,
          quantity: 1,
          engraving: cleanEngraving,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleInspect3D = (product: FragranceProduct) => {
    setSelectedProduct(product);
    smoothScrollTo('atelier-3d');
  };

  const handleFeelScent = (product: FragranceProduct) => {
    setSelectedProduct(product);
    smoothScrollTo('duft-erleben');
  };

  const handleTrigger3DTrance = () => {
    setSerpentTrance(true);
    smoothScrollTo('atelier-3d');
  };

  const isLightChapter = activeSection === 'duft-erleben' || activeSection === 'kollektion';

  return (
    <div className="app-shell">
      <Navbar
        cartCount={totalItems}
        activeSection={activeSection}
        onNavigate={smoothScrollTo}
        onOpenCart={() => setCartOpen(true)}
      />

      <ChapterRail
        activeId={activeSection}
        scrollProgress={scrollProgress}
        isLightSurface={isLightChapter}
        onNavigate={smoothScrollTo}
      />

      <main>
        {/* Kapitel I · Ouvertüre */}
        <HeroGiza3D
          activeProduct={selectedProduct}
          onNavigate={smoothScrollTo}
          onJumpToTrance={handleTrigger3DTrance}
        />

        {/* Kapitel II · Duft & Noten (Synästhesie + Hautverlauf + Duftpyramide) */}
        <ScentSynesthesiaSection
          products={PRODUCTS}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
        />

        {/* Kapitel III · Die Schlange & Das Vitrinen-Atelier (3 Akte + Live 3D Tiefe) */}
        <AtelierSection
          products={PRODUCTS}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          engraving={engraving}
          onChangeEngraving={setEngraving}
          serpentTrance={serpentTrance}
          onSetSerpentTrance={setSerpentTrance}
          onAddToCart={handleAddToCart}
        />

        {/* Kapitel IV · Die Vitrinen-Kollektion & Discovery Coffret */}
        <CollectionSection
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          onInspect3D={handleInspect3D}
          onFeelScent={handleFeelScent}
        />

        {/* Kapitel V · Das Nacht-Defilee */}
        <HeritageSection onNavigate={smoothScrollTo} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-name" style={{ fontSize: '1.45rem' }}>
                MAISON KHEPRI
              </div>
              <span className="brand-sub">Gizeh · Paris</span>
              <p
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--text-light-muted)',
                  marginTop: '1.15rem',
                  maxWidth: 320,
                  lineHeight: 1.75,
                }}
              >
                Sichtbare Duft-Synästhesie, beleuchtete Glasvitrinen und nächtliche Haute Couture
                vor den natürlichen Pyramiden von Gizeh.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Vitrinen</h3>
              <ul className="footer-list">
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <a
                      href="#duft-erleben"
                      onClick={(e) => {
                        e.preventDefault();
                        handleFeelScent(p);
                      }}
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Kapitel</h3>
              <ul className="footer-list">
                {CHAPTERS.map((ch) => (
                  <li key={ch.id}>
                    <a
                      href={`#${ch.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollTo(ch.id);
                      }}
                    >
                      {ch.roman} · {ch.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Salons</h3>
              <ul className="footer-list">
                <li>
                  <a href="#top" onClick={(e) => { e.preventDefault(); smoothScrollTo('top'); }}>
                    Kairo · Gizeh Night Pavilion
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => { e.preventDefault(); smoothScrollTo('top'); }}>
                    Paris · Place Vendôme 18
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => { e.preventDefault(); smoothScrollTo('top'); }}>
                    Zürich · Bahnhofstrasse
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© MMXXVI Maison Khepri · Demo-Vorlage von RealSync Dynamics AI.</span>
            <span>vorlagen-landingpage.realsyncdynamicsai.de · Anpassbar für Marken &amp; Kunden</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />
    </div>
  );
};

export default App;
