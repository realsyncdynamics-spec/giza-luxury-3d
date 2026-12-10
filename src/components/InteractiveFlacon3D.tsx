import React, { useEffect, useRef, useState } from 'react';
import { PRODUCTS, type FragranceProduct } from '../data/products';

export type LightingPreset = 'led-gala' | 'sapphire-night' | 'moonlight';
export type StageViewMode = 'vitrine' | 'serpent-story';

interface InteractiveFlacon3DProps {
  product: FragranceProduct;
  engraving: string;
  lighting: LightingPreset;
  serpentTrance: boolean;
  viewMode?: StageViewMode;
  zoomed?: boolean;
}

interface SmokeWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  driftPhase: number;
}

export const InteractiveFlacon3D: React.FC<InteractiveFlacon3DProps> = ({
  product,
  engraving,
  lighting,
  serpentTrance,
  viewMode = 'vitrine',
  zoomed = false,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wispsRef = useRef<SmokeWisp[]>([]);

  // Damped 3D pointer perspective state (zero bright cursor sun!)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isDraggingRef = useRef(false);

  const stateRef = useRef({
    palette: product.palette,
    trance: serpentTrance,
    lighting,
    viewMode,
  });

  useEffect(() => {
    const prevTrance = stateRef.current.trance;
    stateRef.current = {
      palette: product.palette,
      trance: serpentTrance,
      lighting,
      viewMode,
    };

    if (serpentTrance && !prevTrance) {
      spawnMistBurst(24);
    } else {
      spawnMistBurst(12);
    }
  }, [product, serpentTrance, lighting, viewMode]);

  const spawnMistBurst = (count: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 620;
    const pal = stateRef.current.palette;
    const colors = [pal.primary, pal.secondary, pal.accent];

    // Strictly positioned at the perfume bottle atomizer nozzle (right of cobra's nose, NEVER covering her head!)
    const originX = stateRef.current.viewMode === 'serpent-story' ? w * 0.69 : w * 0.5;
    const originY = stateRef.current.viewMode === 'serpent-story' ? h * 0.37 : h * 0.4;

    for (let i = 0; i < count; i++) {
      wispsRef.current.push({
        x: originX + (Math.random() - 0.5) * 18,
        y: originY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.35) * 0.65,
        vy: -(0.55 + Math.random() * 1.15),
        radius: 10 + Math.random() * 14,
        maxRadius: 46 + Math.random() * 48,
        alpha: 0.14 + Math.random() * 0.11,
        life: 0,
        maxLife: 105 + Math.random() * 70,
        color: colors[i % colors.length],
        driftPhase: Math.random() * Math.PI * 2,
      });
    }
  };

  // Delicate, sheer perfume scent wisps rising strictly from atomizer — NEVER obscuring the cobra's head!
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 620;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (time: number) => {
      rafId = requestAnimationFrame(render);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 620;
      const { palette, trance, viewMode: currMode } = stateRef.current;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';

      // Delicate rising aroma strands straight from the bottle nozzle (x ~ 69%, y ~ 37%)
      const spawnRate = trance ? 0.36 : 0.1;
      if (Math.random() < spawnRate && wispsRef.current.length < 75) {
        const originX = currMode === 'serpent-story' ? w * 0.69 : w * 0.5;
        const originY = currMode === 'serpent-story' ? h * 0.37 : h * 0.38;
        const colors = [palette.primary, palette.secondary, palette.accent];
        wispsRef.current.push({
          x: originX + (Math.random() - 0.5) * 14,
          y: originY,
          vx: (Math.random() - 0.42) * 0.35,
          vy: -(0.45 + Math.random() * 0.7),
          radius: 8 + Math.random() * 11,
          maxRadius: trance ? 48 + Math.random() * 44 : 30 + Math.random() * 24,
          alpha: trance ? 0.13 : 0.07,
          life: 0,
          maxLife: 110 + Math.random() * 65,
          color: colors[Math.floor(Math.random() * colors.length)],
          driftPhase: Math.random() * Math.PI * 2,
        });
      }

      const alive: SmokeWisp[] = [];
      for (const p of wispsRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;

        const progress = p.life / p.maxLife;
        p.x += p.vx + Math.sin(time * 0.0016 + p.driftPhase) * 0.32;
        p.y += p.vy;
        p.vx *= 0.992;

        const currR = p.radius + (p.maxRadius - p.radius) * Math.pow(progress, 0.72);
        const fade = Math.sin(progress * Math.PI);
        const aHex = Math.round(Math.min(1, p.alpha * fade) * 255)
          .toString(16)
          .padStart(2, '0');

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currR);
        grad.addColorStop(0, `${p.color}${aHex}`);
        grad.addColorStop(0.6, `${p.color}0B`);
        grad.addColorStop(1, `${p.color}00`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currR, 0, Math.PI * 2);
        ctx.fill();
        alive.push(p);
      }
      wispsRef.current = alive;
      ctx.globalCompositeOperation = 'source-over';
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const strength = isDraggingRef.current ? 12 : 7;
    setTilt({
      rx: (0.5 - py) * strength,
      ry: (px - 0.5) * strength,
    });
  };

  // Subtle realistic color grading (NO bright center sun overlay!)
  const lightingFilter =
    lighting === 'sapphire-night'
      ? 'contrast(1.06) saturate(1.08) hue-rotate(-10deg) brightness(0.96)'
      : lighting === 'moonlight'
        ? 'contrast(1.04) saturate(0.86) brightness(1.0)'
        : 'contrast(1.05) saturate(1.08) brightness(1.0)';

  const lightingTintOverlay =
    lighting === 'sapphire-night'
      ? 'linear-gradient(180deg, rgba(36, 71, 143, 0.16) 0%, rgba(7, 7, 12, 0.08) 100%)'
      : lighting === 'moonlight'
        ? 'linear-gradient(180deg, rgba(168, 200, 255, 0.1) 0%, rgba(10, 14, 24, 0.12) 100%)'
        : 'linear-gradient(180deg, rgba(10, 8, 12, 0.08) 0%, rgba(10, 8, 12, 0.02) 100%)';

  const displayEngraving = engraving.trim().toUpperCase().slice(0, 10) || 'GIZA NUIT';
  const showPopoutSerpent = viewMode === 'serpent-story' && serpentTrance;

  return (
    <div
      ref={stageRef}
      className="photo-3d-stage"
      onPointerDown={(e) => {
        isDraggingRef.current = true;
        updateTiltFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => updateTiltFromClient(e.clientX, e.clientY)}
      onPointerUp={() => {
        isDraggingRef.current = false;
      }}
      onPointerLeave={() => {
        isDraggingRef.current = false;
        setTilt({ rx: 0, ry: 0 });
      }}
      aria-label="Fotorealistische 3D-Vitrine mit heraustretender Kobra und Duftnebel"
    >
      {/* RECESSED ARCHITECTURAL CINEMA FRAME (background lives inside this window) */}
      <div
        className="recessed-cinema-window"
        style={{
          transform: `rotateX(${tilt.rx * 0.7}deg) rotateY(${tilt.ry * 0.7}deg)`,
        }}
      >
        <div
          className="photo-3d-plane"
          style={{
            transform: `translate3d(${tilt.ry * -1.4}px, ${tilt.rx * 1.1}px, 0) scale(${
              zoomed ? 1.15 : 1.03
            })`,
          }}
        >
          {/* All 3 Photorealistic Vitrine Photos for slow 1.35s crossfade */}
          {PRODUCTS.map((p) => (
            <img
              key={p.id}
              src={p.image}
              alt={`${p.name} in beleuchteter Glasvitrine`}
              className={`photo-3d-img ${viewMode === 'vitrine' && product.id === p.id ? 'active' : ''}`}
              style={{ filter: lightingFilter, objectPosition: 'center 42%' }}
            />
          ))}

          {/* Alert Cobra Emerging from Natural Pyramids */}
          <img
            src="./images/serpent-pyramids-night.jpg"
            alt="Giftige Wüstenschlange kommt bei Nacht aus den Pyramiden zur Vitrine"
            className={`photo-3d-img ${
              viewMode === 'serpent-story' && !serpentTrance ? 'active' : ''
            }`}
            style={{ filter: lightingFilter, objectPosition: 'center center' }}
          />

          {/* Entranced Cobra Background (Pyramids + Glowing Glass Vitrine + Perfume with cinema f/1.4 bokeh) */}
          <img
            src="./images/serpent-trance-vitrine.jpg"
            alt="Glasvitrine mit Parfüm vor den nächtlichen Pyramiden von Gizeh"
            className={`photo-3d-img ${showPopoutSerpent ? 'active' : ''}`}
            style={{
              filter: `${lightingFilter} brightness(${showPopoutSerpent ? 0.78 : 1}) blur(${
                showPopoutSerpent ? '2.2px' : '0px'
              })`,
              objectPosition: 'center center',
            }}
          />

          {/* Subtle Atmospheric Grade (NEVER covers cobra head) */}
          <div
            className="photo-3d-tint"
            style={{ background: lightingTintOverlay }}
            aria-hidden="true"
          />
        </div>

        {/* Sheer Perfume Vapor Wisps rising strictly from atomizer, BEHIND the foreground pop-out cobra */}
        <canvas ref={canvasRef} className="photo-3d-mist-canvas" aria-hidden="true" />
      </div>

      {/* FOREGROUND 3D BREAK-OUT-OF-THE-SCREEN COBRA LAYER (Crosses OVER the frame borders toward viewer!) */}
      <div
        className={`serpent-breakout-layer ${showPopoutSerpent ? 'active' : ''}`}
        style={{
          transform: `translate3d(${tilt.ry * 2.6}px, ${tilt.rx * -2.0}px, 80px) scale(${
            zoomed ? 1.18 : 1.075
          })`,
        }}
        aria-hidden={!showPopoutSerpent}
      >
        <img
          src="./images/serpent-popout.png"
          alt="Giftige ägyptische Kobra tritt 3D aus dem Bildschirm hervor, positiv benommen vom Duft"
          className="serpent-breakout-img"
          style={{ filter: `${lightingFilter} drop-shadow(0 28px 34px rgba(0, 0, 0, 0.92))` }}
        />
      </div>

      {/* Live Engraved Metallic Atelier Plaque on Limestone Plinth */}
      {viewMode === 'vitrine' && (
        <div
          className="photo-engraving-plaque"
          style={{
            transform: `translate3d(${tilt.ry * -1.4}px, ${tilt.rx * 1.2}px, 35px)`,
            borderColor: product.palette.primary,
          }}
        >
          <span className="plaque-maison">MAISON KHEPRI · {product.name}</span>
          <span className="plaque-monogram">{displayEngraving}</span>
        </div>
      )}
    </div>
  );
};
