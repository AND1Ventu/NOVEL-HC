# NOVEL HAIR CARE — Shopify Online Store 2.0 Theme Guide

Il tema Shopify OS 2.0 completo si trova in [`shopify-theme/`](./shopify-theme/) ed è pronto per l'upload diretto nel pannello di amministrazione Shopify tramite il pacchetto [`novel-hair-care-shopify-theme.zip`](./novel-hair-care-shopify-theme.zip).

## Struttura del Tema (`shopify-theme/`)
- `layout/theme.liquid` — Layout master con `{{ content_for_header }}`, variabili colore dal Theme Editor, Announcement Bar, Header, Footer e Carrello Ajax Drawer.
- `config/settings_schema.json` & `config/settings_data.json` — Controlli colori Ossidiana/Oro Fuso, soglia Spedizione Gratuita (`49€`) e toggle animazioni 3D 60fps.
- `templates/index.json` — Homepage modulare OS 2.0 drag-and-drop con tutte le sezioni configurate.
- `sections/`
  - `announcement-bar.liquid` — Barra superiore (`Spedizione gratuita da 49€ · Pagamenti sicuri · Assistenza dedicata`)
  - `header.liquid` — Navigazione sinistra/destra, logo Leonessa + `NOVEL`, ricerca, account e carrello live
  - `hero-3d-silk.liquid` — Hero seta nera e oro fuso (`BEAUTY BEGINS WITH YOU`), emblema Leonessa centrale, vetrina 3D Ultra-HD e barra trust a 4 colonne
  - `featured-collection-3d.liquid` — Griglia/deck swipe mobile collegato alle Collezioni Shopify con card 3D e aggiunta Ajax al carrello
  - `ritual-3d-carousel.liquid` — Giostra 3D cilindrica del Rituale in 4 Passi + pulsante Kit Completo
  - `hair-diagnosis-quiz.liquid` — Quiz interattivo collegato ai prodotti/varianti reali dello store
  - `brand-alchemy.liquid`, `testimonials.liquid`, `newsletter-prive.liquid`, `footer.liquid`, `cart-drawer.liquid`
- `snippets/product-card-3d.liquid` — Card prodotto riutilizzabile con rotazione 3D e Ajax `/cart/add.js`
- `locales/it.default.json` & `locales/en.json` — Localizzazione italiana di default + inglese

## Come Caricare il Tema su Shopify
### Opzione 1 — Upload ZIP dal Pannello Shopify (più rapida)
1. Accedi a **Shopify Admin → Negozio online → Temi**.
2. Clicca **Aggiungi tema → Carica file zip**.
3. Seleziona `novel-hair-care-shopify-theme.zip`.
4. Clicca **Personalizza** per collegare la tua Collezione di prodotti (`Shampoo`, `Balsamo`, `Maschera Capelli`, `Olio Capelli`) e il Kit Completo nelle impostazioni delle sezioni.

### Opzione 2 — Shopify CLI (sviluppatori)
```bash
cd shopify-theme
shopify theme dev --store tuo-store.myshopify.com
shopify theme push
```
