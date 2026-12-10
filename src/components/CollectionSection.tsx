import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  DISCOVERY_COFFRET,
  formatEUR,
  type FragranceProduct,
  type FragranceSize,
} from '../data/products';
import { Reveal } from './Reveal';

interface CollectionSectionProps {
  products: FragranceProduct[];
  onAddToCart: (product: FragranceProduct, size: FragranceSize) => void;
  onInspect3D: (product: FragranceProduct) => void;
  onFeelScent: (product: FragranceProduct) => void;
}

interface BoutiquePlinthProps {
  product: FragranceProduct;
  index: number;
  onAddToCart: (product: FragranceProduct, size: FragranceSize) => void;
  onInspect3D: (product: FragranceProduct) => void;
  onFeelScent: (product: FragranceProduct) => void;
}

const BoutiquePlinth: React.FC<BoutiquePlinthProps> = ({
  product,
  index,
  onAddToCart,
  onInspect3D,
  onFeelScent,
}) => {
  const [selectedSize, setSelectedSize] = useState<FragranceSize>(product.sizes[1]);
  const [addedFlash, setAddedFlash] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1200);
  };

  return (
    <Reveal delay={index * 160}>
      <article className="boutique-plinth">
        <div className="boutique-plinth-index">
          <span>N° 0{index + 1}</span>
          <span>{product.concentration}</span>
        </div>

        <div
          className="boutique-media"
          onClick={() => onInspect3D(product)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onInspect3D(product);
          }}
          title="Im Vitrinen-Atelier betrachten"
        >
          <img
            src={product.image}
            alt={`${product.name} in beleuchteter Glasvitrine — ${product.subtitle}`}
            loading="lazy"
          />
        </div>

        <div className="boutique-meta">
          <div className="boutique-title-row">
            <h3 className="boutique-name">{product.name}</h3>
            <span className="boutique-price">{formatEUR(selectedSize.price)}</span>
          </div>

          <p className="boutique-family" style={{ color: product.palette.primary }}>
            {product.subtitle}
          </p>

          <p className="boutique-poem">„{product.scentTagline}“</p>

          <div className="boutique-sizes" role="group" aria-label={`Größe für ${product.name}`}>
            {product.sizes.map((sz) => (
              <button
                key={sz.ml}
                type="button"
                className={`boutique-size-link ${selectedSize.ml === sz.ml ? 'active' : ''}`}
                onClick={() => setSelectedSize(sz)}
              >
                {sz.label}
              </button>
            ))}
          </div>

          <div className="boutique-actions">
            <button
              type="button"
              className="btn-maison-noir"
              style={{ width: '100%' }}
              onClick={handleAdd}
            >
              {addedFlash ? (
                <>
                  <Check size={14} />
                  <span>Reserviert</span>
                </>
              ) : (
                <span>In den Warenkorb — {selectedSize.label}</span>
              )}
            </button>

            <div className="boutique-sub-links">
              <button
                type="button"
                className="boutique-text-link"
                onClick={() => onFeelScent(product)}
              >
                Duft &amp; Noten
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                className="boutique-text-link"
                onClick={() => onInspect3D(product)}
              >
                Im Atelier öffnen
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  onAddToCart,
  onInspect3D,
  onFeelScent,
}) => {
  const [discoveryAdded, setDiscoveryAdded] = useState(false);

  const handleOrderDiscovery = () => {
    onAddToCart(DISCOVERY_COFFRET, DISCOVERY_COFFRET.sizes[0]);
    setDiscoveryAdded(true);
    window.setTimeout(() => setDiscoveryAdded(false), 1600);
  };

  return (
    <section id="kollektion" className="gallery-section-ivory">
      <div className="container">
        <Reveal>
          <div className="editorial-section-head">
            <div>
              <p className="editorial-kicker-dark">Kapitel IV · Galerie des Vitrines</p>
              <h2 className="editorial-display-dark">
                Die <em>Vitrinen</em> Kollektion
              </h2>
            </div>
            <p className="editorial-lead-dark">
              Drei nummerierte Extraits de Parfum, präsentiert in mundgeblasenem Kristall unter
              entspiegeltem Museumsglas auf rohem Gizeh-Kalkstein.
            </p>
          </div>
        </Reveal>

        <div className="boutique-grid">
          {products.map((product, idx) => (
            <BoutiquePlinth
              key={product.id}
              product={product}
              index={idx}
              onAddToCart={onAddToCart}
              onInspect3D={onInspect3D}
              onFeelScent={onFeelScent}
            />
          ))}
        </div>

        {/* Discovery Coffret Invitation anchored directly below the collection */}
        <Reveal delay={180}>
          <div className="discovery-editorial-strip">
            <div>
              <p className="editorial-kicker-dark" style={{ color: '#A8242C' }}>
                L’Invitation · Erst auf deiner Haut testen
              </p>
              <h3 className="discovery-editorial-title">
                Gizeh Nuit Discovery Coffret — 3 × 5 ml
              </h3>
              <p className="discovery-editorial-copy">
                Teste alle drei Extraits sieben Tage lang in Ruhe auf deiner eigenen Haut. Der volle
                Betrag von 45 € wird automatisch auf deinen Wunsch-Flakon angerechnet.
              </p>
            </div>

            <div className="discovery-editorial-action">
              <span className="discovery-editorial-price">{formatEUR(45)}</span>
              <button type="button" className="btn-maison-noir" onClick={handleOrderDiscovery}>
                {discoveryAdded ? (
                  <>
                    <Check size={14} />
                    <span>Im Warenkorb</span>
                  </>
                ) : (
                  <span>Test-Set bestellen</span>
                )}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
