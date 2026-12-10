import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { FragranceProduct } from '../data/products';

type HeroScene = 'night-led' | 'runway' | 'serpent' | 'trance';

interface HeroGiza3DProps {
  activeProduct: FragranceProduct;
  onNavigate: (id: string) => void;
  onJumpToTrance: () => void;
}

interface HeroBurst {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

const SCENES: Array<{ id: HeroScene; roman: string; label: string }> = [
  { id: 'night-led', roman: 'I', label: 'Nacht & LED' },
  { id: 'runway', roman: 'II', label: 'Modenschau' },
  { id: 'serpent', roman: 'III', label: 'Die Kobra' },
  { id: 'trance', roman: 'IV', label: 'Duft-Trance' },
];

export const HeroGiza3D: React.FC<HeroGiza3DProps> = ({
  activeProduct,
  onNavigate,
  onJumpToTrance,
}) => {
  const [scene, setScene] = useState<HeroScene>('night-led');
  const sceneRef = useRef<HeroScene>('night-led');
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstsRef = useRef<HeroBurst[]>([]);
  const paletteRef = useRef(activeProduct.palette);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    paletteRef.current = activeProduct.palette;
  }, [activeProduct]);

  const fireHeroScentWave = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pal = paletteRef.current;
    const cols = [pal.primary, pal.secondary, pal.accent];
    for (let i = 0; i < 36; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4;
      const spd = 1.0 + Math.random() * 3.0;
      burstsRef.current.push({
        x: w * 0.48 + (Math.random() - 0.5) * 90,
        y: h * 0.56 + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 0.45,
        r: 60 + Math.random() * 115,
        life: 0,
        maxLife: 105 + Math.random() * 65,
        color: cols[i % cols.length],
      });
    }
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      pointerTargetRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Silky 60/120fps damped pointer + continuous scroll parallax + atmospheric vapor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 44 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.5,
      vx: Math.random() * 0.16 + 0.03,
      vy: -(Math.random() * 0.24 + 0.05),
      alpha: Math.random() * 0.38 + 0.1,
      phase: Math.random() * Math.PI * 2,
      slot: i % 3,
    }));

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const pal = paletteRef.current;
      const palColors = [pal.primary, pal.secondary, pal.accent];

      // Ultra-smooth damped inertia for hero backdrop parallax + scroll depth
      pointerCurrRef.current.x += (pointerTargetRef.current.x - pointerCurrRef.current.x) * 0.045;
      pointerCurrRef.current.y += (pointerTargetRef.current.y - pointerCurrRef.current.y) * 0.045;
      if (backdropRef.current) {
        const scrollShift = Math.min(window.scrollY, h) * 0.18;
        const px = pointerCurrRef.current.x * -14;
        const py = pointerCurrRef.current.y * -8 + scrollShift;
        backdropRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1.05)`;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';

      // Keep LED beams strictly subtle in night-led/runway scenes; NEVER cover the cobra's head!
      if (sceneRef.current === 'night-led' || sceneRef.current === 'runway') {
        const beams = [
          { x: w * 0.58, angle: -0.2 + Math.sin(time * 0.00038) * 0.07, color: pal.primary },
          { x: w * 0.74, angle: 0.14 + Math.cos(time * 0.00032) * 0.08, color: pal.secondary },
        ];
        beams.forEach((b) => {
          ctx.save();
          ctx.translate(b.x, h * 0.75);
          ctx.rotate(b.angle);
          const g = ctx.createLinearGradient(0, 0, 0, -h * 0.92);
          g.addColorStop(0, `${b.color}18`);
          g.addColorStop(1, `${b.color}00`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(-14, 0);
          ctx.lineTo(14, 0);
          ctx.lineTo(100, -h * 0.92);
          ctx.lineTo(-100, -h * 0.92);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      }

      const aliveBursts: HeroBurst[] = [];
      for (const b of burstsRef.current) {
        b.life += 1;
        if (b.life >= b.maxLife) continue;
        const p = b.life / b.maxLife;
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.986;
        b.vy *= 0.986;
        const rad = b.r * (0.55 + p * 1.35);
        const fade = Math.sin(p * Math.PI) * 0.24;
        const hexA = Math.round(fade * 255)
          .toString(16)
          .padStart(2, '0');
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
        g.addColorStop(0, `${b.color}${hexA}`);
        g.addColorStop(1, `${b.color}00`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
        ctx.fill();
        aliveBursts.push(b);
      }
      burstsRef.current = aliveBursts;

      for (const m of motes) {
        m.x += m.vx + Math.sin(time * 0.0006 + m.phase) * 0.12;
        m.y += m.vy;
        if (m.x > w + 10) m.x = -10;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        const c = palColors[m.slot];
        const twinkle = 0.5 + 0.5 * Math.sin(time * 0.0015 + m.phase);
        const aHex = Math.round(m.alpha * twinkle * 180)
          .toString(16)
          .padStart(2, '0');
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4.2);
        grad.addColorStop(0, `${c}${aHex}`);
        grad.addColorStop(1, `${c}00`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="top" className="hero-section">
      {/* Full-Bleed Authentic 35mm Night Photography with Smooth Damped Parallax */}
      <div ref={backdropRef} className="hero-backdrop-wrap">
        <img
          src="./images/hero-giza-night.jpg"
          alt="Natürliche Pyramiden von Gizeh bei Nacht mit LED-Lichtshow und Luxus-Laufsteg"
          className={`hero-backdrop-img ${scene === 'night-led' ? 'active' : ''}`}
        />
        <img
          src="./images/runway-couture-night.jpg"
          alt="Haute Couture Modenschau bei Nacht vor den Pyramiden von Gizeh mit Parfümvitrinen"
          className={`hero-backdrop-img ${scene === 'runway' ? 'active' : ''}`}
        />
        <img
          src="./images/serpent-pyramids-night.jpg"
          alt="Giftige ägyptische Kobra gleitet bei Nacht aus dem Kalkstein der Pyramide zur Glasvitrine"
          className={`hero-backdrop-img ${scene === 'serpent' ? 'active' : ''}`}
        />
        <img
          src="./images/serpent-trance-vitrine.jpg"
          alt="Giftige Schlange positiv benommen vom Parfümnebel an der Glasvitrine"
          className={`hero-backdrop-img ${scene === 'trance' ? 'active' : ''}`}
        />
      </div>

      <div className="hero-vignette" />
      <canvas ref={canvasRef} className="hero-particles-canvas" aria-hidden="true" />

      {/* Pure Parisian Cinema Poster Typography */}
      <div className="container hero-editorial-wrap">
        <div className="hero-editorial-copy">
          <p className="editorial-kicker">Gizeh Nuit · Haute Couture &amp; Parfumerie · MMXXVI</p>

          <h1 className="hero-poster-title">
            Der Duft der <em>Nacht.</em>
          </h1>

          <p className="hero-poster-lead">
            {activeProduct.scentTagline} Präsentiert in beleuchteten Glasvitrinen auf dem
            nächtlichen Laufsteg vor den Pyramiden von Gizeh.
          </p>

          <div className="hero-editorial-actions">
            <a
              href="#duft-erleben"
              className="btn-maison-ivory"
              onClick={(e) => {
                e.preventDefault();
                fireHeroScentWave();
                onNavigate('duft-erleben');
              }}
            >
              <span>Duft sichtbar erleben</span>
              <ArrowRight size={14} />
            </a>
            <button
              type="button"
              className="btn-editorial-link"
              onClick={() => {
                fireHeroScentWave();
                setScene('trance');
                onJumpToTrance();
              }}
            >
              Die betörte Kobra ansehen
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Film-Chapter Index Bar along bottom hairline */}
      <div className="container hero-chapter-footer">
        <div className="hero-chapter-bar" role="tablist" aria-label="Nachtkapitel wechseln">
          {SCENES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={scene === item.id}
              className={`hero-chapter-item ${scene === item.id ? 'active' : ''}`}
              onClick={() => {
                setScene(item.id);
                if (item.id === 'trance') fireHeroScentWave();
              }}
            >
              <span className="chapter-roman">{item.roman}</span>
              <span className="chapter-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
