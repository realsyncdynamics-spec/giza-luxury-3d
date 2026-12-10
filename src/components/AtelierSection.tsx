import React, { useState } from 'react';
import { Wind } from 'lucide-react';
import { formatEUR, type FragranceProduct, type FragranceSize } from '../data/products';
import {
  InteractiveFlacon3D,
  type LightingPreset,
  type StageViewMode,
} from './InteractiveFlacon3D';
import { Reveal } from './Reveal';

interface AtelierSectionProps {
  products: FragranceProduct[];
  selectedProduct: FragranceProduct;
  onSelectProduct: (product: FragranceProduct) => void;
  engraving: string;
  onChangeEngraving: (val: string) => void;
  serpentTrance: boolean;
  onSetSerpentTrance: (val: boolean) => void;
  onAddToCart: (product: FragranceProduct, size: FragranceSize, engraving?: string) => void;
}

type AtelierAct = 'emergence' | 'trance' | 'vitrine';

const ACT_COPY: Record<AtelierAct, { numeral: string; title: string; text: string }> = {
  emergence: {
    numeral: 'Akt I · Aus den Pyramiden',
    title: 'Die Hüterin im Kalkstein',
    text: 'Im fahlen Licht der nächtlichen LED-Säulen gleitet die smaragd-goldene Wüstenkobra aus dem jahrtausendealten Stein der Pyramide – wachsam, schön und tödlich giftig.',
  },
  trance: {
    numeral: 'Akt II · Positiv Benommen',
    title: 'Wenn Gift der Ruhe weicht',
    text: 'Ein feiner Schleier aus Safran, Weihrauch und blauem Niltal-Lotus steigt aus der Glasvitrine auf. Ihr Nackenschild senkt sich, ihre Augen schließen sich halb in friedlicher, verzauberter Benommenheit.',
  },
  vitrine: {
    numeral: 'Akt III · Flakon & Gravur',
    title: 'Deine persönliche Vitrine',
    text: 'Prüfe die Lichtbrechung des handgeschliffenen Kristalls im nächtlichen Galerie-Licht und lass dein persönliches Monogramm direkt auf der Sockel-Plakette erscheinen.',
  },
};

export const AtelierSection: React.FC<AtelierSectionProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  engraving,
  onChangeEngraving,
  serpentTrance,
  onSetSerpentTrance,
  onAddToCart,
}) => {
  const [lighting, setLighting] = useState<LightingPreset>('led-gala');
  const [viewMode, setViewMode] = useState<StageViewMode>('serpent-story');
  const [zoomed, setZoomed] = useState(false);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);

  const currentSize = selectedProduct.sizes[selectedSizeIndex] ?? selectedProduct.sizes[1];

  const activeAct: AtelierAct =
    viewMode === 'vitrine' ? 'vitrine' : serpentTrance ? 'trance' : 'emergence';
  const copy = ACT_COPY[activeAct];

  const selectAct = (act: AtelierAct) => {
    if (act === 'emergence') {
      setViewMode('serpent-story');
      onSetSerpentTrance(false);
    } else if (act === 'trance') {
      setViewMode('serpent-story');
      onSetSerpentTrance(true);
    } else {
      setViewMode('vitrine');
    }
  };

  return (
    <section id="atelier-3d" className="cinema-section-noir">
      <div className="container">
        <Reveal>
          <div className="editorial-section-head">
            <div>
              <p className="editorial-kicker">Kapitel III · Die Schlange &amp; Das Atelier</p>
              <h2 className="editorial-display-light">
                Schön, giftig &amp; vom Duft <em>verzaubert.</em>
              </h2>
            </div>

            <div className="cinema-act-nav" role="tablist" aria-label="Szene wählen">
              <button
                type="button"
                role="tab"
                aria-selected={activeAct === 'emergence'}
                className={`cinema-act-link ${activeAct === 'emergence' ? 'active' : ''}`}
                onClick={() => selectAct('emergence')}
              >
                <span className="chapter-roman">I</span>
                <span>Aus den Pyramiden</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeAct === 'trance'}
                className={`cinema-act-link ${activeAct === 'trance' ? 'active' : ''}`}
                onClick={() => selectAct('trance')}
              >
                <span className="chapter-roman">II</span>
                <span>Positiv Benommen</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeAct === 'vitrine'}
                className={`cinema-act-link ${activeAct === 'vitrine' ? 'active' : ''}`}
                onClick={() => selectAct('vitrine')}
              >
                <span className="chapter-roman">III</span>
                <span>Flakon &amp; Gravur</span>
              </button>
              <button
                type="button"
                className={`cinema-act-link ${zoomed ? 'active' : ''}`}
                onClick={() => setZoomed((z) => !z)}
              >
                <span>{zoomed ? 'Distanz' : 'Makro'}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="atelier-editorial-grid">
          <Reveal variant="dolly">
            <div className="atelier-stage-clean">
              <InteractiveFlacon3D
                product={selectedProduct}
                engraving={engraving}
                lighting={lighting}
                serpentTrance={serpentTrance}
                viewMode={viewMode}
                zoomed={zoomed}
              />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="atelier-console-clean">
              {/* Literary Act Description + Live Scent Trigger */}
              <div className="console-group">
                <div key={activeAct} className="smooth-swap">
                  <span className="console-label">{copy.numeral}</span>
                  <h3 className="console-act-title">{copy.title}</h3>
                  <p className="console-note">{copy.text}</p>
                </div>

                <button
                  type="button"
                  className={`btn-trance-editorial ${activeAct === 'trance' ? 'active' : ''}`}
                  onClick={() => selectAct(activeAct === 'trance' ? 'emergence' : 'trance')}
                >
                  <Wind size={14} />
                  <span>
                    {activeAct === 'trance'
                      ? 'Duft-Trance aktiv · Zurück zum Stein'
                      : 'Duftnebel freisetzen & Schlange betören'}
                  </span>
                </button>
              </div>

              {/* Night Lighting */}
              <div className="console-group">
                <span className="console-label">Nachtlicht</span>
                <div className="console-inline-links">
                  {(
                    [
                      { id: 'led-gala', label: 'LED Gala' },
                      { id: 'sapphire-night', label: 'Saphir-Nacht' },
                      { id: 'moonlight', label: 'Mondlicht' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`console-text-tab ${lighting === item.id ? 'active' : ''}`}
                      onClick={() => setLighting(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fragrance Edition + Engraving */}
              <div className="console-group">
                <span className="console-label">Kreation &amp; Plaketten-Gravur</span>
                <div className="console-edition-list">
                  {products.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      className={`console-edition-row ${selectedProduct.id === prod.id ? 'active' : ''}`}
                      onClick={() => {
                        onSelectProduct(prod);
                        setViewMode('vitrine');
                      }}
                    >
                      <span className="console-edition-name">{prod.name}</span>
                      <span className="console-edition-price">
                        {formatEUR(prod.sizes[selectedSizeIndex]?.price ?? prod.sizes[1].price)}
                      </span>
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  maxLength={10}
                  value={engraving}
                  onFocus={() => setViewMode('vitrine')}
                  onChange={(e) => {
                    setViewMode('vitrine');
                    onChangeEngraving(e.target.value);
                  }}
                  placeholder="MONOGRAMM · M · K"
                  className="console-engraving-input"
                  style={{ marginTop: '0.85rem' }}
                  aria-label="Monogramm-Gravur"
                />

                <div className="console-inline-links" style={{ marginTop: '0.95rem' }}>
                  {selectedProduct.sizes.map((sz, idx) => (
                    <button
                      key={sz.ml}
                      type="button"
                      className={`console-text-tab ${selectedSizeIndex === idx ? 'active' : ''}`}
                      onClick={() => setSelectedSizeIndex(idx)}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="console-checkout">
                <div className="console-price-row">
                  <span>Gesamt inkl. Gravur</span>
                  <strong>{formatEUR(currentSize.price)}</strong>
                </div>
                <button
                  type="button"
                  className="btn-maison-ivory"
                  style={{ width: '100%' }}
                  onClick={() =>
                    onAddToCart(
                      selectedProduct,
                      currentSize,
                      engraving.trim() ? engraving.trim().toUpperCase() : undefined
                    )
                  }
                >
                  Personalisierten Flakon reservieren
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
