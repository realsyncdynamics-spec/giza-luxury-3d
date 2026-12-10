import React, { useEffect, useRef, useState } from 'react';
import { Wind } from 'lucide-react';
import type { FragranceProduct } from '../data/products';
import { Reveal } from './Reveal';

interface ScentSynesthesiaSectionProps {
  products: FragranceProduct[];
  selectedProduct: FragranceProduct;
  onSelectProduct: (product: FragranceProduct) => void;
}

interface VaporPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  maxR: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

type DetailTab = 'skin' | 'pyramid';

const SENSORY_WORDS: Record<
  string,
  { temperature: string; texture: string; sillage: string; signature: string }
> = {
  'solis-giza': {
    temperature: 'Glühend warm · wie sonnengeheizter Sandstein',
    texture: 'Dickflüssig-samtig · harziger Nektar',
    sillage: 'Raumfüllend · 14 Stunden Nachhall',
    signature: 'Venetianisches Safran-Karmin & Rauch',
  },
  'nocturne-obelisk': {
    temperature: 'Kühl-elektrisch · dann tiefe Mitternachtsglut',
    texture: 'Schwere dunkle Seide & rauer Basalt',
    sillage: 'Magnetisch · bleibt bis zum Morgen',
    signature: 'Nacht-Pflaume, Saphir & Purpurrose',
  },
  'nefer-alabaster': {
    temperature: 'Taufrisch · kühler Morgen am Nil',
    texture: 'Pudrige Iris-Seide auf nackter Haut',
    sillage: 'Intim & schwebend · 10 Stunden Präsenz',
    signature: 'Smaragd-Lotus & Alabaster-Koralle',
  },
};

export const ScentSynesthesiaSection: React.FC<ScentSynesthesiaSectionProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
}) => {
  const [detailTab, setDetailTab] = useState<DetailTab>('skin');
  const [stageIdx, setStageIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const puffsRef = useRef<VaporPuff[]>([]);
  const paletteRef = useRef(selectedProduct.palette);

  useEffect(() => {
    paletteRef.current = selectedProduct.palette;
    setStageIdx(0);
    triggerSprayBurst(26);
  }, [selectedProduct]);

  const triggerSprayBurst = (amount = 44) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth || 600;
    const h = canvas.clientHeight || 560;
    const pal = paletteRef.current;
    const colors = [pal.primary, pal.secondary, pal.accent];

    for (let i = 0; i < amount; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.15 - Math.PI * 0.5;
      const speed = 0.95 + Math.random() * 3.3;
      puffsRef.current.push({
        x: w * 0.5 + (Math.random() - 0.5) * 38,
        y: h * 0.68 + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed * 1.2,
        vy: Math.sin(angle) * speed - 0.6,
        r: 20 + Math.random() * 24,
        maxR: 115 + Math.random() * 125,
        alpha: 0.38 + Math.random() * 0.28,
        life: 0,
        maxLife: 110 + Math.random() * 80,
        color: colors[i % colors.length],
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 560;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 560;
      const pal = paletteRef.current;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';

      const t = time * 0.00045;
      const orbs = [
        { x: w * (0.36 + Math.sin(t) * 0.14), y: h * (0.44 + Math.cos(t * 1.1) * 0.1), r: w * 0.45, c: pal.primary },
        { x: w * (0.64 + Math.cos(t * 0.85) * 0.14), y: h * (0.5 + Math.sin(t) * 0.12), r: w * 0.42, c: pal.secondary },
      ];
      orbs.forEach((orb) => {
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `${orb.c}4D`);
        g.addColorStop(0.55, `${orb.c}14`);
        g.addColorStop(1, `${orb.c}00`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (Math.random() < 0.22 && puffsRef.current.length < 140) {
        const colors = [pal.primary, pal.secondary, pal.accent];
        puffsRef.current.push({
          x: w * 0.5 + (Math.random() - 0.5) * 130,
          y: h * 0.8,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -(0.5 + Math.random() * 0.85),
          r: 22 + Math.random() * 18,
          maxR: 115 + Math.random() * 95,
          alpha: 0.22,
          life: 0,
          maxLife: 120 + Math.random() * 60,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      const alive: VaporPuff[] = [];
      for (const p of puffsRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        const progress = p.life / p.maxLife;
        p.x += p.vx + Math.sin(time * 0.0016 + p.r) * 0.28;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.993;

        const currR = p.r + (p.maxR - p.r) * Math.pow(progress, 0.72);
        const fade = Math.sin(progress * Math.PI);
        const aHex = Math.round(Math.min(1, p.alpha * fade) * 255)
          .toString(16)
          .padStart(2, '0');

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currR);
        grad.addColorStop(0, `${p.color}${aHex}`);
        grad.addColorStop(0.55, `${p.color}12`);
        grad.addColorStop(1, `${p.color}00`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currR, 0, Math.PI * 2);
        ctx.fill();
        alive.push(p);
      }
      puffsRef.current = alive;
      ctx.globalCompositeOperation = 'source-over';
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const currentStage = selectedProduct.skinTimeline[stageIdx] ?? selectedProduct.skinTimeline[0];
  const words = SENSORY_WORDS[selectedProduct.id] ?? SENSORY_WORDS['solis-giza'];

  return (
    <section
      id="duft-erleben"
      className="gallery-section-ivory"
      style={{ '--scent-primary': selectedProduct.palette.primary } as React.CSSProperties}
    >
      <div className="container">
        <Reveal>
          <div className="editorial-section-head">
            <div>
              <p className="editorial-kicker-dark">Kapitel II · Duft &amp; Komposition</p>
              <h2 className="editorial-display-dark">
                Wie der Duft auf deiner Haut <em>atmet.</em>
              </h2>
            </div>

            <div className="editorial-index-tabs" role="tablist" aria-label="Duft wählen">
              {products.map((prod, i) => {
                const active = prod.id === selectedProduct.id;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`editorial-index-btn ${active ? 'active' : ''}`}
                    style={active ? { borderBottomColor: prod.palette.primary } : undefined}
                    onClick={() => onSelectProduct(prod)}
                  >
                    <span className="editorial-index-num">0{i + 1}</span>
                    <span>{prod.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="lookbook-spread-grid">
          {/* Left: Seamless Crossfading Vitrine & Live Spray Canvas */}
          <Reveal variant="dolly">
            <div className="lookbook-vapor-frame">
              {products.map((prod) => (
                <img
                  key={prod.id}
                  src={prod.image}
                  alt={prod.name}
                  className={`lookbook-vapor-bg ${prod.id === selectedProduct.id ? 'active' : ''}`}
                />
              ))}
              <div className="lookbook-vapor-scrim" />
              <canvas ref={canvasRef} className="vapor-canvas" aria-hidden="true" />

              <div className="lookbook-vapor-overlay">
                <span className="lookbook-concentration">{selectedProduct.concentration}</span>
                <button
                  type="button"
                  className="spray-medallion-btn"
                  onClick={() => triggerSprayBurst(56)}
                >
                  <Wind size={15} />
                  <span>Sprühen</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Unified Editorial Column (Skin Evolution + Olfactory Pyramid Ledger) */}
          <Reveal delay={160}>
            <div key={selectedProduct.id} className="lookbook-editorial-col smooth-swap">
              <p className="lookbook-family" style={{ color: selectedProduct.palette.primary }}>
                {selectedProduct.family}
              </p>
              <blockquote className="lookbook-pullquote">
                „{selectedProduct.scentTagline}“
              </blockquote>
              <p className="lookbook-story">{selectedProduct.visceralStory}</p>

              {/* Unified View Switcher: Hautverlauf vs. Duftpyramide (eliminates redundant section!) */}
              <div className="hairline-timeline">
                <div className="editorial-subswitch" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={detailTab === 'skin'}
                    className={`hairline-time-btn ${detailTab === 'skin' ? 'active' : ''}`}
                    style={
                      detailTab === 'skin'
                        ? { color: selectedProduct.palette.primary, borderBottomColor: selectedProduct.palette.primary }
                        : undefined
                    }
                    onClick={() => setDetailTab('skin')}
                  >
                    Hautverlauf
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={detailTab === 'pyramid'}
                    className={`hairline-time-btn ${detailTab === 'pyramid' ? 'active' : ''}`}
                    style={
                      detailTab === 'pyramid'
                        ? { color: selectedProduct.palette.primary, borderBottomColor: selectedProduct.palette.primary }
                        : undefined
                    }
                    onClick={() => setDetailTab('pyramid')}
                  >
                    Duftpyramide (Kopf · Herz · Basis)
                  </button>
                </div>

                {detailTab === 'skin' ? (
                  <div key="skin-view" className="smooth-swap" style={{ paddingTop: '1.35rem' }}>
                    <div className="skin-step-row" role="tablist">
                      {selectedProduct.skinTimeline.map((st, idx) => (
                        <button
                          key={st.timeLabel}
                          type="button"
                          role="tab"
                          aria-selected={stageIdx === idx}
                          className={`skin-step-link ${stageIdx === idx ? 'active' : ''}`}
                          onClick={() => {
                            setStageIdx(idx);
                            triggerSprayBurst(30);
                          }}
                        >
                          {st.timeLabel}
                        </button>
                      ))}
                    </div>

                    {currentStage && (
                      <div key={currentStage.timeLabel} className="hairline-time-body smooth-swap">
                        <div className="hairline-time-phase">{currentStage.phase}</div>
                        <p className="hairline-time-text">{currentStage.feeling}</p>
                      </div>
                    )}

                    <dl className="formula-ledger">
                      <div className="ledger-row">
                        <dt>Temperatur</dt>
                        <dd>{words.temperature}</dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Textur</dt>
                        <dd>{words.texture}</dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Sillage</dt>
                        <dd>{words.sillage}</dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Farbklang</dt>
                        <dd style={{ color: selectedProduct.palette.primary, fontWeight: 600 }}>
                          {words.signature}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div key="pyramid-view" className="smooth-swap" style={{ paddingTop: '1.35rem' }}>
                    <dl className="formula-ledger" style={{ marginTop: 0 }}>
                      <div className="ledger-row">
                        <dt>Kopfnote</dt>
                        <dd>
                          <strong>{selectedProduct.notes.top.map((n) => n.name).join(' · ')}</strong>
                          <span className="ledger-sub">
                            {selectedProduct.notes.top[0].sensory}
                          </span>
                        </dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Herznote</dt>
                        <dd>
                          <strong>{selectedProduct.notes.heart.map((n) => n.name).join(' · ')}</strong>
                          <span className="ledger-sub">
                            {selectedProduct.notes.heart[0].sensory}
                          </span>
                        </dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Basisnote</dt>
                        <dd>
                          <strong>{selectedProduct.notes.base.map((n) => n.name).join(' · ')}</strong>
                          <span className="ledger-sub">
                            {selectedProduct.notes.base[0].sensory}
                          </span>
                        </dd>
                      </div>
                      <div className="ledger-row">
                        <dt>Reifung</dt>
                        <dd>{selectedProduct.maceration}</dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
