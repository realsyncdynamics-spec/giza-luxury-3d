export type CapStyle = 'pyramid' | 'prism' | 'sundisc';

export interface FragranceSize {
  ml: number;
  label: string;
  price: number;
  tag?: string;
}

export interface OlfactoryNote {
  name: string;
  origin: string;
  sensory: string;
  color: string;
}

export interface SkinTimelineStage {
  timeLabel: string;
  phase: string;
  feeling: string;
  dominantNotes: string;
  glowColor: string;
}

export interface FragranceProduct {
  id: string;
  name: string;
  editionNumber: string;
  vitrineCode: string;
  subtitle: string;
  family: string;
  scentTagline: string;
  visceralStory: string;
  skinFeeling: string;
  image: string;
  concentration: string;
  maceration: string;
  // Vivid Chromatic Scent Identity (NO monochrome gold!)
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    glowRgba: string;
    gradient: string;
  };
  sensoryProfile: {
    warmth: number;
    smoke: number;
    sweetness: number;
    freshness: number;
    sillage: number;
  };
  skinTimeline: SkinTimelineStage[];
  sizes: FragranceSize[];
  notes: {
    top: OlfactoryNote[];
    heart: OlfactoryNote[];
    base: OlfactoryNote[];
  };
  model3D: {
    glassColor: string;
    liquidColor: string;
    liquidEmissive: string;
    capColor: string;
    capStyle: CapStyle;
    pedestalColor: string;
    mistColorPrimary: string;
    mistColorSecondary: string;
    ledBeamColor: string;
  };
}

export const PRODUCTS: FragranceProduct[] = [
  {
    id: 'solis-giza',
    name: 'SOLIS GIZA',
    editionNumber: 'VITRINE N° 01 · EXTRAIT',
    vitrineCode: 'SAFRAN · FEUER · BERNSTEIN',
    subtitle: 'Glühender Niltal-Safran, Harz & Flüssiger Bernstein',
    family: 'Würzig-Rot · Harzig · Magnetisch',
    scentTagline: 'Heißer roter Safran auf kühlem Stein – wie ein elektrischer Funke auf warmer Haut.',
    visceralStory:
      'Im ersten Atemzug explodiert tiefroter Niltal-Safran mit spritziger Bitterorange. Nach wenigen Minuten schmilzt brennender Hojari-Weihrauch in dickflüssigen, sinnlichen Wüsten-Bernstein – warm, betörend und unmöglich zu vergessen.',
    skinFeeling: 'Samtig-heiß, elektrisierend, hinterlässt eine 14-Stunden-Spur im Raum',
    image: './images/vitrine-solis.jpg',
    concentration: '38 % Extrait de Parfum',
    maceration: '12 Wochen in Kalkstein-Amphoren',
    palette: {
      primary: '#A8242C',
      secondary: '#C95B2B',
      accent: '#D98A4E',
      glowRgba: 'rgba(168, 36, 44, 0.34)',
      gradient: 'linear-gradient(135deg, #8A1C24 0%, #B8422A 55%, #D98A4E 100%)',
    },
    sensoryProfile: {
      warmth: 96,
      smoke: 74,
      sweetness: 68,
      freshness: 38,
      sillage: 95,
    },
    skinTimeline: [
      {
        timeLabel: '00:01 MIN',
        phase: 'Der Erste Funke',
        feeling: 'Scharf-leuchtender roter Safran und zerdrückte Bitterorangenschale knistern kühl auf der Haut.',
        dominantNotes: 'Roter Safran · Bitterorange · Rosa Pfeffer',
        glowColor: '#E63946',
      },
      {
        timeLabel: '00:25 MIN',
        phase: 'Flüssige Glut',
        feeling: 'Heiliger Weihrauch steigt wie seidiger Rauch auf, umarmt von nachtblühendem ägyptischem Jasmin.',
        dominantNotes: 'Hojari-Weihrauch · Nacht-Jasmin · Labdanum',
        glowColor: '#FF7A1A',
      },
      {
        timeLabel: '04:00 STD',
        phase: 'Die Hypnotische Spur',
        feeling: 'Tiefer, fast likörartiger Bernstein verschmilzt mit rauchiger Vanille und warmem Sandelholz zu purer Haut-Magie.',
        dominantNotes: 'Wüsten-Bernstein · Sandelholz · Geräucherte Vanille',
        glowColor: '#FFBE55',
      },
    ],
    sizes: [
      { ml: 50, label: '50 ml', price: 340 },
      { ml: 100, label: '100 ml', price: 490, tag: 'Bestseller' },
      { ml: 250, label: '250 ml', price: 980 },
    ],
    notes: {
      top: [
        { name: 'Roter Niltal-Safran', origin: 'Oberägypten', sensory: 'Feurig, ledrig, leuchtend', color: '#E63946' },
        { name: 'Kalabrische Bergamotte', origin: 'Süditalien', sensory: 'Funkelnd, klar, belebend', color: '#FF9F1C' },
        { name: 'Bitterorangen-Zeste', origin: 'Fayoum-Oase', sensory: 'Spritzig, herb-sonnig', color: '#FF6B35' },
      ],
      heart: [
        { name: 'Heiliger Hojari-Weihrauch', origin: 'Dhofar & Sinai', sensory: 'Mystischer weißer Rauch', color: '#FFBE55' },
        { name: 'Labdanum-Träne', origin: 'Mittelmeer-Harz', sensory: 'Balsamisch, samtig-tief', color: '#D95D39' },
        { name: 'Nacht-Jasmin Absolue', origin: 'Nildelta', sensory: 'Opulent, narkotisch, weiß', color: '#F7EDE2' },
      ],
      base: [
        { name: 'Fossiler Wüsten-Bernstein', origin: '12 Wochen mazeriert', sensory: 'Schmelzend, golden, endlos', color: '#F48C06' },
        { name: 'Mysore Sandelholz', origin: 'Reserve', sensory: 'Cremig, milchig-holzig', color: '#C87D55' },
        { name: 'Geräucherte Bourbon-Vanille', origin: 'Madagaskar', sensory: 'Dunkel, samtig, nicht klebrig', color: '#9D4EDD' },
      ],
    },
    model3D: {
      glassColor: '#ffd9c7',
      liquidColor: '#e6511c',
      liquidEmissive: '#8a1414',
      capColor: '#e0b354',
      capStyle: 'pyramid',
      pedestalColor: '#5c524b',
      mistColorPrimary: '#ff4d5a',
      mistColorSecondary: '#ff9e2c',
      ledBeamColor: '#ff5238',
    },
  },
  {
    id: 'nocturne-obelisk',
    name: 'NOCTURNE OBELISK',
    editionNumber: 'VITRINE N° 02 · EXTRAIT',
    vitrineCode: 'VIOLETT · SAPHIR · OUD',
    subtitle: 'Schwarze Myrrhe, Purpur-Rose & Elektrisches Oud',
    family: 'Dunkel-Violett · Rauchig · Narkotisch',
    scentTagline: 'Kühler Nacht-Basalt trifft auf purpurne Rosenblätter und rauchigen Samt.',
    visceralStory:
      'Ein Duft wie Mitternacht in schwarzer Seide: Eiskalter schwarzer Kardamom schneidet durch die Dunkelheit, bevor eine tief-purpurne Nachtrose in dunkle Myrrhe und kostbares Assam-Oud eintaucht. Kompromisslos, gefährlich elegant.',
    skinFeeling: 'Kühl-metallisch im Auftakt, dann tief, samtig und unwiderstehlich dunkel',
    image: './images/vitrine-nocturne.jpg',
    concentration: '42 % Extrait de Parfum',
    maceration: '16 Wochen in dunklem Eichenholz',
    palette: {
      primary: '#4E2A75',
      secondary: '#24478F',
      accent: '#9E3A63',
      glowRgba: 'rgba(78, 42, 117, 0.38)',
      gradient: 'linear-gradient(135deg, #24478F 0%, #4E2A75 52%, #8F2D56 100%)',
    },
    sensoryProfile: {
      warmth: 72,
      smoke: 94,
      sweetness: 44,
      freshness: 52,
      sillage: 98,
    },
    skinTimeline: [
      {
        timeLabel: '00:01 MIN',
        phase: 'Elektrische Kälte',
        feeling: 'Frisch gerösteter schwarzer Kardamom und kühler Wacholder senden einen kristallinen Schauer.',
        dominantNotes: 'Schwarzer Kardamom · Elemi-Harz · Wacholder',
        glowColor: '#3A86FF',
      },
      {
        timeLabel: '00:30 MIN',
        phase: 'Purpur in der Nacht',
        feeling: 'Samtige Damaszener Nachtrose blüht inmitten dunkler nubischer Myrrhe auf – hypnotisch und sinnlich.',
        dominantNotes: 'Purpur-Nachtrose · Schwarze Myrrhe · Papyrus',
        glowColor: '#FF006E',
      },
      {
        timeLabel: '06:00 STD',
        phase: 'Obsidian-Signatur',
        feeling: 'Gereiftes Assam-Oud und mineralischer Basalt verschmelzen zu einer rauchigen Aura, die bis zum Morgen bleibt.',
        dominantNotes: 'Assam-Oud · Basalt-Akkord · Guajakholz',
        glowColor: '#9D4EDD',
      },
    ],
    sizes: [
      { ml: 50, label: '50 ml', price: 380 },
      { ml: 100, label: '100 ml', price: 540, tag: 'Couture Wahl' },
      { ml: 250, label: '250 ml', price: 1120 },
    ],
    notes: {
      top: [
        { name: 'Schwarzer Kardamom', origin: 'Handgeröstet', sensory: 'Würzig-kühl, elektrisierend', color: '#3A86FF' },
        { name: 'Rauchiger Elemi-Balsam', origin: 'Rotes Meer', sensory: 'Harzig-zitronig, klar', color: '#56CFE1' },
        { name: 'Wacholder-Kaltpressung', origin: 'Atlas-Gebirge', sensory: 'Eisklar, aromatisch', color: '#4895EF' },
      ],
      heart: [
        { name: 'Purpur-Damaszener Rose', origin: 'Mitternachtslese', sensory: 'Tiefrot, fleischig, betörend', color: '#FF006E' },
        { name: 'Schwarze Wüsten-Myrrhe', origin: 'Nubische Route', sensory: 'Dunkel, balsamisch, geheimnisvoll', color: '#9D4EDD' },
        { name: 'Papyrus-Wurzel', origin: 'Niltal-Extrakt', sensory: 'Trocken, erdig, edel', color: '#7B2CBF' },
      ],
      base: [
        { name: 'Gereiftes Assam-Oud', origin: 'Reserve-Jahrgang', sensory: 'Tiefholzig, rauchig, majestätisch', color: '#5A189A' },
        { name: 'Basalt-Mineral-Akkord', origin: 'Signatur-Molekül', sensory: 'Nachtstein nach Regen', color: '#4361EE' },
        { name: 'Geräuchertes Guajakholz', origin: 'Trockendestillation', sensory: 'Samtige Glut im Hintergrund', color: '#C77DFF' },
      ],
    },
    model3D: {
      glassColor: '#483b5c',
      liquidColor: '#43146e',
      liquidEmissive: '#38095c',
      capColor: '#d9c2ff',
      capStyle: 'prism',
      pedestalColor: '#1f202c',
      mistColorPrimary: '#b55cff',
      mistColorSecondary: '#3a86ff',
      ledBeamColor: '#6f42ff',
    },
  },
  {
    id: 'nefer-alabaster',
    name: 'NEFER ALABASTER',
    editionNumber: 'VITRINE N° 03 · EXTRAIT',
    vitrineCode: 'SMARAGD · LOTUS · KORALLE',
    subtitle: 'Blauer Niltal-Lotus, Florentiner Iris & Korallen-Moschus',
    family: 'Smaragd-Floral · Luftig · Euphorisierend',
    scentTagline: 'Taufrischer blauer Lotus auf nackter Haut – seidig, schwerelos und berauschend.',
    visceralStory:
      'In der Antike war der Blaue Lotus das heilige Elixier friedlicher Euphorie. Kühle weiße Teeblätter und rosa Pfeffer öffnen sich zu einer schwebenden Wolke aus pudriger Iris-Butter und seidigem Hautmoschus – rein, modern und süchtig machend.',
    skinFeeling: 'Schwerelos wie kalte Seide, strahlend, nah an der Haut und doch magnetisch',
    image: './images/vitrine-nefer.jpg',
    concentration: '35 % Extrait de Parfum',
    maceration: '10 Wochen in Kristall-Ballons',
    palette: {
      primary: '#196B5E',
      secondary: '#A65363',
      accent: '#5FA89E',
      glowRgba: 'rgba(25, 107, 94, 0.32)',
      gradient: 'linear-gradient(135deg, #14544A 0%, #2C7A70 50%, #A65363 100%)',
    },
    sensoryProfile: {
      warmth: 58,
      smoke: 22,
      sweetness: 62,
      freshness: 92,
      sillage: 84,
    },
    skinTimeline: [
      {
        timeLabel: '00:01 MIN',
        phase: 'Morgentau am Nil',
        feeling: 'Kühler weißer Silber-Tee und spritzige grüne Mandarine fluten die Sinne mit kristalliner Frische.',
        dominantNotes: 'Weißer Silber-Tee · Grüne Mandarine · Rosa Pfeffer',
        glowColor: '#00C2A8',
      },
      {
        timeLabel: '00:20 MIN',
        phase: 'Die Lotus-Trance',
        feeling: 'Blauer Niltal-Lotus und 3 Jahre gereifte Iris-Butter legen sich wie kühle Seide auf den Puls.',
        dominantNotes: 'Blauer Niltal-Lotus · Iris-Butter · Orangenblüte',
        glowColor: '#72EFDD',
      },
      {
        timeLabel: '05:00 STD',
        phase: 'Zweite Haut',
        feeling: 'Korallen-Ambrette und seidiger Alabaster-Moschus verschmelzen mit dem eigenen Hautduft zu purer Anziehung.',
        dominantNotes: 'Alabaster-Moschus · Ambrette · Helle Zeder',
        glowColor: '#FF6B9D',
      },
    ],
    sizes: [
      { ml: 50, label: '50 ml', price: 320 },
      { ml: 100, label: '100 ml', price: 460, tag: 'Signatur' },
      { ml: 250, label: '250 ml', price: 920 },
    ],
    notes: {
      top: [
        { name: 'Weißer Silber-Tee', origin: 'Erste Pflückung', sensory: 'Kristallin, rein, seidig', color: '#72EFDD' },
        { name: 'Grüne Mandarine', origin: 'Nildelta', sensory: 'Lebendig, kühl-fruchtig', color: '#00C2A8' },
        { name: 'Rosa Pfefferbeere', origin: 'CO₂-Extrakt', sensory: 'Prickelnd, modern, hell', color: '#FF6B9D' },
      ],
      heart: [
        { name: 'Blauer Niltal-Lotus', origin: 'Mondlicht-Infusion', sensory: 'Aquatisch, euphorisierend, rar', color: '#00B4D8' },
        { name: 'Florentiner Iris-Butter', origin: '3 Jahre gereift', sensory: 'Pudrig-kühl, Couture-Seide', color: '#C8B6FF' },
        { name: 'Weiße Orangenblüte', origin: 'Dampfdestillation', sensory: 'Strahlend, honigzart', color: '#FFB3C6' },
      ],
      base: [
        { name: 'Alabaster-Hautmoschus', origin: 'Maison-Signatur', sensory: 'Nackte Haut, rein, magnetisch', color: '#FFD6E0' },
        { name: 'Ambrette-Samen Absolue', origin: 'Botanischer Moschus', sensory: 'Warm-birnig, sinnlich', color: '#FF6B9D' },
        { name: 'Helles Atlas-Zedernholz', origin: 'Wüstennacht', sensory: 'Klar, architektonisch', color: '#48BFE3' },
      ],
    },
    model3D: {
      glassColor: '#e6fffb',
      liquidColor: '#ff7fa6',
      liquidEmissive: '#4d142c',
      capColor: '#e8d2c3',
      capStyle: 'sundisc',
      pedestalColor: '#485258',
      mistColorPrimary: '#00e5c3',
      mistColorSecondary: '#ff6b9d',
      ledBeamColor: '#00d9b8',
    },
  },
];

export const DISCOVERY_COFFRET: FragranceProduct = {
  id: 'discovery-coffret',
  name: 'DISCOVERY COFFRET',
  editionNumber: 'TEST-SET · 3 × 5 ML',
  vitrineCode: 'ZUHAUSE AUF DER HAUT TESTEN',
  subtitle: 'Alle 3 Extraits + 45 € Gutschein für deinen Flakon',
  family: 'Solis · Nocturne · Nefer',
  scentTagline: 'Erst auf deiner Haut riechen – dann 100 % anrechnen lassen.',
  visceralStory:
    'Niemand kauft ein Extrait blind. Erlebe alle drei Gizeh-Nuit-Kreationen sieben Tage lang auf deiner eigenen Haut. Der volle Kaufpreis von 45 € wird automatisch auf deinen Wunsch-Flakon angerechnet.',
  skinFeeling: 'Inkl. 3 handbedufteter Duftkarten & persönlichem Gutschein-Code',
  image: './images/vitrine-solis.jpg',
  concentration: '3 × 5 ml Extrait de Parfum',
  maceration: 'Sofort versandfertig',
  palette: {
    primary: '#FF006E',
    secondary: '#9D4EDD',
    accent: '#00C2A8',
    glowRgba: 'rgba(255, 0, 110, 0.35)',
    gradient: 'linear-gradient(135deg, #E63946 0%, #9D4EDD 50%, #00C2A8 100%)',
  },
  sensoryProfile: { warmth: 80, smoke: 70, sweetness: 60, freshness: 70, sillage: 92 },
  skinTimeline: [],
  sizes: [{ ml: 15, label: '3 × 5 ml', price: 45, tag: '100 % Anrechnung' }],
  notes: { top: [], heart: [], base: [] },
  model3D: PRODUCTS[0].model3D,
};

export interface CartItem {
  key: string;
  product: FragranceProduct;
  size: FragranceSize;
  quantity: number;
  engraving?: string;
}

export function formatEUR(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
