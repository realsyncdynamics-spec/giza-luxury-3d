# MAISON KHEPRI — Gizeh Nuit Luxury Landingpage-Vorlage

Verkaufsfähige High-End-Landingpage-Vorlage für Luxusmarken (Parfumerie, Schmuck, Haute Couture, Hospitality) von **RealSync Dynamics AI**.

**Ziel-Domain:** `https://vorlagen-landingpage.realsyncdynamicsai.de`

## Highlights der Vorlage
- **5-Kapitel Editorial-Architektur** im Wechsel aus tiefem Seidenschwarz (`#070709`) und Pariser Galerie-Alabaster (`#F4F0EA`)
- **Inertial Smooth Scroll (`Lenis`)** mit langsamen, stufenlosen Übergängen (`1.25s–1.8s`), Dolly-Scroll-Reveals und römischer Kapitel-Leiste (`I–V`)
- **Duft-Synästhesie & Zerstäuber** (Live-Canvas-Duftwolken, Haut-Zeitverlauf, Duftpyramide & Discovery-Coffret-Upsell)
- **3D Pop-Out Kobra & Vitrinen-Atelier** (Fotorealistische 8K-Tiefe, heraustretende Vordergrund-Ebene, Live-Monogramm-Gravur & Nachtlicht-Presets)
- **Voll funktionaler Boutique-Warenkorb** inkl. Größenwahl, Gravur-Übernahme & Demo-Checkout

## Schnellstart & Anpassung für Kunden
```bash
npm install
npm run dev
npm run build
```

Alle Produkte, Preise, Farbwelten, Duftnoten und Bildpfade sind zentral in `src/data/products.ts` gepflegt und lassen sich in wenigen Minuten auf jede beliebige Kundenmarke umstellen.

## Vorlagenübersicht

Die Startseite ist die Übersicht von Sync & AI. Die bestehende Maison-Khepri-Anwendung und ihre Komponenten bleiben als separate Demo erhalten.

| Pfad | Inhalt |
| --- | --- |
| `/` | Vorlagenübersicht mit Suche und Kategorie-Filtern |
| `/maison-khepri.html` | Bestehende interaktive Maison-Khepri-Demo |
| `/demos/handwerker/` | Branchenvorschau Handwerksbetrieb |
| `/demos/dienstleister/` | Branchenvorschau Dienstleistungen |
| `/demos/einzelunternehmer/` | Branchenvorschau Einzelunternehmer / Portfolio |
| `/demos/tattoo-studio/` | Branchenvorschau Tattoo Studio |

Die vier Branchenvorschauen orientieren sich am vorhandenen Vorlagenkatalog `RealSyncDynamics.AI/src/config/website-templates.ts`. Sie verwenden gekennzeichnete Beispielinhalte und führen keine Anfragen, Buchungen oder Zahlungen aus. Der Maison-Khepri-Warenkorb bleibt ein Demo-Warenkorb.

Die Übersicht nutzt `src/gallery.css` und `src/gallery.ts`. Die Vorschauen liegen unter `public/demos/`; alle internen Vorschauwege funktionieren ohne SPA-Rewrite. Ohne JavaScript bleiben sämtliche Vorlagen und Links sichtbar. Suche und Filter werden erst bei erfolgreicher Initialisierung eingeblendet.

`npm run build` erstellt beide HTML-Einstiegspunkte und kopiert die Vorschauen, Bilder, `.nojekyll` und `CNAME` nach `dist/`. Für GitHub Pages wird der **vollständige Inhalt** von `dist/` im bestehenden Veröffentlichungsbranch `gh-pages` bereitgestellt. Bestehende Bilddateien bleiben erhalten. Die Domain wird beibehalten; eine DNS-Umstellung ist nicht nötig.
