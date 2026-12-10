import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface HeritageSectionProps {
  onNavigate: (id: string) => void;
}

export const HeritageSection: React.FC<HeritageSectionProps> = ({ onNavigate }) => {
  return (
    <section id="maison" className="cinema-section-noir">
      <div className="container">
        <Reveal>
          <div className="editorial-section-head">
            <div>
              <p className="editorial-kicker">Kapitel V · Défilé Haute Couture · Gizeh</p>
              <h2 className="editorial-display-light">
                Nacht, Couture &amp; <em>Ewiger Stein.</em>
              </h2>
            </div>
            <p className="editorial-lead-light">
              Einmal im Jahr errichtet Maison Khepri einen 140 Meter langen Obsidian-Laufsteg mitten
              im Wüstensand – gerahmt von natürlichen Pyramiden, präzisen LED-Lichtsäulen und
              achtzehn beleuchteten Parfümvitrinen.
            </p>
          </div>
        </Reveal>

        <Reveal variant="dolly">
          <figure className="runway-finale-figure">
            <img
              src="./images/runway-couture-night.jpg"
              alt="Haute-Couture-Modenschau bei Nacht vor den Pyramiden von Gizeh mit beleuchteten Parfümvitrinen"
              loading="lazy"
            />
          </figure>
        </Reveal>

        <div className="runway-editorial-notes">
          <Reveal delay={0}>
            <div className="runway-note-col">
              <span className="runway-note-num">I · Laufsteg</span>
              <h3>140 Meter Obsidian im Wüstensand</h3>
              <p>
                Nahtlos in die nächtlichen Dünen gebettet, spiegelt der dunkle Laufsteg die
                Silhouetten der Couture-Kleider und das warme Licht der Glasvitrinen.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="runway-note-col">
              <span className="runway-note-num">II · Lichtarchitektur</span>
              <h3>Respektvolle LED-Inszenierung</h3>
              <p>
                Keine Effekthascherei, sondern präzise Lichtsäulen, die den rohen, verwitterten
                Kalkstein der Pyramiden in seiner natürlichen Größe wirken lassen.
              </p>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="runway-note-col">
              <span className="runway-note-num">III · Privater Salon</span>
              <h3>Duft-Zeremonie nach dem Defilee</h3>
              <p>
                Im Anschluss an die Show öffnen sich die Glasvitrinen für 250 geladene Gäste zur
                persönlichen Extrait-Verkostung und Handgravur.
              </p>
              <button
                type="button"
                className="btn-editorial-link"
                style={{ marginTop: '1.4rem' }}
                onClick={() => onNavigate('kollektion')}
              >
                <span>Discovery Coffret sichern</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
