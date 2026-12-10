import React from 'react';

export interface ChapterDef {
  id: string;
  roman: string;
  label: string;
}

export const CHAPTERS: ChapterDef[] = [
  { id: 'top', roman: 'I', label: 'Ouvertüre' },
  { id: 'duft-erleben', roman: 'II', label: 'Duft & Noten' },
  { id: 'atelier-3d', roman: 'III', label: 'Schlange & Atelier' },
  { id: 'kollektion', roman: 'IV', label: 'Vitrinen' },
  { id: 'maison', roman: 'V', label: 'Modenschau' },
];

interface ChapterRailProps {
  activeId: string;
  scrollProgress: number;
  isLightSurface: boolean;
  onNavigate: (id: string) => void;
}

export const ChapterRail: React.FC<ChapterRailProps> = ({
  activeId,
  scrollProgress,
  isLightSurface,
  onNavigate,
}) => {
  return (
    <>
      {/* Razor-thin continuous top scroll progress thread */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Discreet right-edge Roman numeral chapter orientation rail */}
      <nav
        className={`chapter-rail ${isLightSurface ? 'on-light' : 'on-dark'}`}
        aria-label="Kapitel-Übersicht"
      >
        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              className={`chapter-rail-btn ${active ? 'active' : ''}`}
              onClick={() => onNavigate(ch.id)}
              aria-current={active ? 'location' : undefined}
            >
              <span className="rail-label">{ch.label}</span>
              <span className="rail-line" />
              <span className="rail-roman">{ch.roman}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
