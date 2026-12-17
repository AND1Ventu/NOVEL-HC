# NOVEL HAIR CARE — Luxury 3D Homepage Architecture & Specification

> **Brand Slogan:** *"Bellezza, forza, luminosità in ogni ciocca"*
> **Positioning:** Alta cosmesi capillare professionale Made in Italy — Luxury Editorial E-Commerce & Interactive 3D Experience
> **Core Lineup:** Shampoo · Balsamo · Maschera Capelli · Olio Capelli

---

## 1. Competitive Benchmark Analysis — Best Hair Care E-Commerce Websites

Before designing the NOVEL HAIR CARE homepage, we analyzed six benchmark leaders across global prestige haircare and Italian professional hair e-commerce selling **Shampoo, Balsamo (Conditioner), Maschere (Masks), and Hair Oils**.

| Brand | Market Tier | Key Homepage Strengths | Conversion & UX Takeaways for NOVEL |
| :--- | :--- | :--- | :--- |
| **Oribe** (`oribe.com`) | Ultra-Luxury Prestige | Moody obsidian-and-gold editorial photography (*Gold Lust* aesthetic), spacious typography, ritual-driven storytelling without clutter. | Mirror dark lacquer luxury with high-contrast serif headlines, generous breathing room, and tactile metallic highlights. |
| **Kérastase** (`kerastase.com`) | Luxury Professional Salon | Guided **Hair Diagnosis Quiz**, clear clinical proof metrics (`+94% shine`, `-87% breakage`), and multi-step routine bundling. | Embed a fast 3-step interactive **"Trova il Tuo Rituale"** diagnosis on the homepage that builds a personalized Shampoo + Balsamo + Maschera + Olio bundle. |
| **Davines** (`davines.com`) | Artisanal Made-in-Italy | Authentic Italian craftsmanship, ingredient provenance storytelling, clean category navigation, and transparent sensorial textures. | Elevate Made-in-Italy formulation prestige with an interactive **Alchimia degli Ingredienti** showcase. |
| **Rossano Ferretti Parma** (`rossanoferretti.com`) | Designer Italian Haircare | Salon-at-home authority, high-AOV luxury gift sets & complete routines, elegant editorial pacing. | Feature a flagship **"Il Rituale Completo — 4 Passi"** bundle with automatic 15% savings to boost Average Order Value (AOV). |
| **Olaplex** (`olaplex.com`) | Science-Led Bestseller | Ultra-clear numbered routine steps (`Step 01 → 04`), instant Quick-Add buttons, slide-out cart drawer with free-shipping progress bar. | Number the 4 NOVEL formulas clearly (`01 Shampoo`, `02 Balsamo`, `03 Maschera`, `04 Olio`) with 1-tap Quick-Add and a live cart drawer with shipping threshold bar. |
| **Hair Gallery** (`hair-gallery.it`) | Italian Pro Hair Retail | Clear Italian taxonomy (*Shampoo, Balsamo, Maschere, Olio Capelli*), touch-friendly horizontal product carousels on mobile, fast shipping trust signals. | Use native Italian luxury copy, swipeable mobile product decks with momentum snap, and immediate trust badges (Spedizione 24/48h, Pagamenti Sicuri). |

### Key UX & Conversion Principles Synthesized
1. **Above-the-Fold Instant Authority:** Communicate brand emblem, core promise (*"Bellezza, forza, luminosità in ogni ciocca"*), hero 3D product stage, and primary CTA within the first `100svh` on both desktop and mobile.
2. **Routine-First Architecture (Not Just Isolated SKUs):** Top haircare converters sell a **system** (Detersione → Disciplina → Riparazione → Luce), lifting multi-item cart rates by 28–45%.
3. **Zero-Friction Mobile Shopping:** Over 74% of luxury beauty traffic is mobile. Horizontal swipe gestures, thumb-zone sticky CTAs, and slide-up/slide-over cart drawers outperform multi-page redirects.
4. **Sensory Depth via Motion & 3D:** Haircare is tactile (silkiness, liquid gold shine, weightless movement). Scroll-linked 3D bottles, flowing molten-gold ribbons, and swipe-responsive 3D rotation translate tactile luxury directly into the browser.

---

## 2. Color Palette — Sampled Directly from Brand Media (`IMG_3241.JPEG`)

Every color token is extracted directly from the NOVEL HAIR CARE campaign visual (obsidian backdrop, lacquered bottles, golden lioness mane, molten hair ribbons, and champagne specular flares).

| Token Name | Hex | RGB | Visual Source in Media | Usage Role |
| :--- | :--- | :--- | :--- | :--- |
| `--obsidian-void` | `#050403` | `5, 4, 3` | Deep background void | Primary page background & WebGL scene canvas |
| `--lacquer-black` | `#0E0603` | `14, 6, 3` | Glossy bottle shadow core | Elevated card base & sticky header glass |
| `--espresso-velvet` | `#1D0E07` | `29, 14, 7` | Bottle reflection & warm depth | Surface layers, drawer panels, secondary cards |
| `--mahogany-bronze` | `#3E2718` | `62, 39, 24` | Lioness mane shadow tone | Subtle dividers, warm borders, glass edge tint |
| `--burnished-amber` | `#724322` | `114, 67, 34` | Deep bronze ribbon folds | Hover depth, muted gold accents, active tracks |
| `--antique-gold` | `#946137` | `148, 97, 55` | Mid-tone metallic hair wave | Secondary metallic accents, subtle icons |
| `--crown-gold` | `#C08955` | `192, 137, 85` | Crown emblem, pumps & caps | Primary brand accent, borders, interactive states |
| `--molten-gold` | `#D8A866` | `216, 168, 102` | Illuminated golden waves | Primary CTAs, active step indicators, 3D speculars |
| `--champagne-shimmer` | `#E8BC87` | `232, 188, 135` | Bright flowing hair highlights | Metallic highlights, display accents, badges |
| `--starlight-ivory` | `#FFF6E5` | `255, 246, 229` | Specular starlight flares | High-contrast primary typography (`>15:1` WCAG AAA) |
| `--warm-sand-muted` | `#C7B69E` | `199, 182, 158` | Soft ambient warm reflection | Secondary body copy (`>9:1` WCAG AAA) |

---

## 3. Typography & Visual Identity

- **Display / Brand Serif:** `Cinzel` & `Cormorant Garamond` — echoes the chiseled luxury serif `NOVEL` logotype and italic tagline *"Bellezza, forza, luminosità in ogni ciocca"*.
- **UI / Technical Sans:** `Plus Jakarta Sans` — clean, crisp geometric readability for Italian product specs, prices, badges, and mobile controls (echoing `— HAIR CARE —`).
- **Emblem & Motifs:**
  - Bespoke vector **NOVEL Crown** + **Golden Hair-Wave "O" Monogram**.
  - **Golden Droplet Seal** (from bottle front labels) used as section dividers and ingredient markers.
  - **Reflective Obsidian Floor** aesthetic grounding the 3D bottles.

---

## 4. Homepage Information Architecture (Section-by-Section)

### Section 0: Sticky Navigation Bar & Slide-Over Shopping Bag
- **Left:** Mobile menu trigger / quick anchor links (*Collezione*, *Il Rituale*, *Diagnosi*, *Alchimia*).
- **Center:** `NOVEL` Crown SVG Wordmark + `HAIR CARE`.
- **Right:** Quick Diagnosis icon + Interactive **Bag Button** with live counter badge opening the glassmorphic **Carrello Drawer** (with dynamic *Spedizione Gratuita da €69* progress bar, quantity steppers, and 1-click Ritual Bundle upsell).

### Section 1: 3D Interactive Hero Stage (`100svh`)
- **3D WebGL Canvas (Three.js):** Full-viewport real-time 3D scene displaying sculpted lacquered black-and-gold NOVEL bottles arranged on a reflective obsidian pedestal, enveloped by animated **3D molten-gold flowing hair ribbons** and **3D drifting golden stardust particles**.
- **Interactive Controls:**
  - Pointer-tilt parallax on desktop; touch-drag/swipe to orbit the 3D showcase 360° on mobile & desktop.
  - Subtle floating product switcher pills (`Shampoo`, `Balsamo`, `Maschera`, `Olio`) to focus the 3D camera directly on each sculpted bottle.
- **Editorial Overlay:**
  - Crown emblem + `NOVEL HAIR CARE`
  - Headline (`<h1>`): *"Bellezza, forza, luminosità in ogni ciocca."*
  - Primary CTA: **Esplora la Collezione** | Secondary CTA: **Trova il Tuo Rituale**
  - Scroll cue indicator inviting vertical choreography.

### Section 2: Trust & Luxury Heritage Marquee
- Subtle continuous luxury strip: `MADE IN ITALY · SENZA SOLFATI E PARABENI · CHERATINA BIOMIMETICA · CRUELTY FREE · SPEDIZIONE EXPRESS 24/48H`.

### Section 3: La Collezione — Swipeable 3D Product Showcase
- Interactive filter tabs (`Tutti`, `Detersione`, `Trattamento`, `Illuminazione`) + **touch-native horizontal swipe carousel** on mobile (`scroll-snap-type: x mandatory` + drag-to-swipe + pagination dots & prev/next buttons) and 4-column interactive 3D-tilt editorial grid on desktop.
- **The 4 Signature Products (exact match to campaign media):**
  1. **SHAMPOO** — *Nutrizione profonda e brillantezza* · 250 ml · **€34,00**
     - Deterge delicatamente avvolgendo la fibra capillare con oro liquido e seta vegetale.
  2. **BALSAMO** — *Disciplina, setosità e lucentezza* · 250 ml · **€36,00**
     - Districa all'istante, sigilla le cuticole ed elimina l'effetto crespo senza appesantire.
  3. **MASCHERA CAPELLI** — *Ripara, idrata e rinforza* · 200 ml · **€48,00**
     - Impacco intensivo ristrutturante con cheratina biomimetica e burri nobili per capelli rinati.
  4. **OLIO CAPELLI** — *Nutriente e illuminante* · 100 ml · **€52,00**
     - Elisir secco multi-uso termoprotettore fino a 230°C per una lucentezza a specchio.
- Each card features studio photography, 3D cursor/gyro tilt, Quick View modal (with full INCI highlights & application tips), and instant **Aggiungi al Carrello**.

### Section 4: Il Rituale in 4 Passi — Scroll-Choreographed 3D Story
- **Sticky Split Experience (Desktop) / Swipeable Interactive Deck (Mobile):**
  - As the user scrolls through **Passo 01 (Shampoo) → Passo 02 (Balsamo) → Passo 03 (Maschera) → Passo 04 (Olio)**, the synchronized 3D stage rotates, zooms, and spotlights the active bottle while transitioning golden ambient lighting and displaying ritual timing (`2 min`, `3 min`, `5–10 min`, `Finish`).
- **Flagship Conversion Block — Il Rituale Completo:**
  - All 4 products bundled at **€144,50** instead of €170,00 (`Risparmi 15% · Spedizione Gratuita Inclusa`) with 1-click **Aggiungi il Rituale Completo**.

### Section 5: Diagnosi Capelli — Interactive 3-Step Routine Finder
- Fast, visual, zero-friction selector modeled after top-converting luxury beauty sites:
  1. *Qual è il tuo tipo di capello?* (Lisci & Sottili / Mossi & Ricci / Spessi & Ribelli / Colorati o Trattati)
  2. *Qual è il tuo desiderio principale?* (Luminosità Estrema / Riparazione Profonda / Controllo Crespo / Nutrizione Leggera)
  3. *Instant Personalized Result:* Recommends the tailored NOVEL duo/trio/complete ritual with usage cadence and 1-click cart addition.

### Section 6: L'Alchimia Dorata & Risultati Clinici
- **Editorial Split with Campaign Lioness Visual:** Showcases the iconic golden lioness strength metaphor (*"La forza regale di una chioma indomabile"*).
- **4 Core Active Botanicals** (swipeable cards on mobile): *Olio di Argan Dorato*, *Cheratina Biomimetica*, *Proteine della Seta*, *Micro-Particelle d'Oro 24K*.
- **Animated Scroll-Triggered Clinical Metrics:**
  - `+94%` Luminosità visibile dal primo lavaggio
  - `-87%` Rottura e doppie punte dopo 4 settimane
  - `72h` Disciplina anti-crespo e setosità

### Section 7: Recensioni Verificate — Swipeable Social Proof
- Verified Italian salon stylists and customer testimonials in a touch-friendly horizontal swipe slider with star ratings and purchased product tags.

### Section 8: Club NOVEL Newsletter & Luxury Footer
- Exclusive `-10%` welcome invitation to the *NOVEL Privé Club*, clean accordion/grid footer links, payment icons, and Made in Italy seal.

---

## 5. Scroll, Swipe & Animation Choreography

| Interaction | Desktop Behavior | Mobile / Touch Behavior |
| :--- | :--- | :--- |
| **Vertical Page Scroll** | Smoothly scrubs the 3D Three.js camera orbit, bottle elevation, and golden ribbon undulation; triggers staggered editorial reveals via `IntersectionObserver`. | Lightweight scroll-scrubbed 3D camera + smooth native scrolling (`-webkit-overflow-scrolling: touch`) with zero scroll-hijacking. |
| **3D Stage Drag / Swipe** | Click & drag anywhere on the 3D hero stage to spin the golden bottle formation 360° with spring inertia; subtle mouse-move parallax. | Horizontal finger swipe rotates the 3D formation smoothly while vertical finger movement naturally scrolls the page (`touch-action: pan-y`). |
| **Product & Review Decks** | 4-column interactive 3D-tilt hover cards with golden specular glare following cursor. | Native momentum horizontal swipe carousel (`scroll-snap-type: x mandatory`) with swipe hint, tactile dot indicators, and drag-pointer support. |
| **Ritual Step Navigation** | Scroll-linked progression through Steps 01–04 with active progress spine. | Swipeable step cards + thumb-accessible pill tabs (`01` `02` `03` `04`). |
| **Accessibility** | Full `@media (prefers-reduced-motion: reduce)` fallback disabling heavy parallax/auto-rotation while preserving clarity. | Same reduced-motion safety + 48px minimum touch targets. |

---

## 6. Mobile Optimization Checklist

- **Viewport Safety:** Uses `100svh` / `100dvh` so mobile Safari/Chrome URL bars never crop hero CTAs.
- **Adaptive WebGL Performance:** Caps pixel ratio (`<= 1.5` on mobile), scales golden particle density (180 mobile vs 420 desktop), and automatically pauses the WebGL `requestAnimationFrame` loop when the 3D canvas scrolls out of view.
- **Thumb-Zone Ergonomics:** Floating mobile bottom bar (*Scopri · Diagnosi · Carrello*) appears unobtrusively after scrolling past the hero for effortless one-handed shopping.
- **Fast Asset Loading:** Responsive `loading="lazy"` on below-the-fold editorial images, eager loading for hero focal visuals, zero render-blocking external frameworks.
