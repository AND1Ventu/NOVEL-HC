/**
 * NOVEL HAIR CARE — Interactive Application Logic
 * - Connects Three.js 3D hero scene with scroll & focus pills
 * - Real-time 3D image rotation & specular glare on every homepage visual
 * - 3D cylindrical orbiting ritual carousel (swipe + scroll + step controls)
 * - 360° draggable 3D image inspector inside Quick-View modal
 * - Interactive Hair Diagnosis Quiz & Live Slide-Over Shopping Bag
 */

import { initNovel3DScene } from './scene3d.js';

const PRODUCTS = [
  {
    id: 'shampoo',
    step: 'Passo 01',
    name: 'SHAMPOO',
    category: 'detersione',
    tagline: 'Nutrizione profonda e brillantezza',
    price: 34.0,
    volume: '250 ml · Made in Italy',
    image: './assets/images/shampoo.webp',
    description:
      'Bagno detergente vellutato senza solfati che purifica delicatamente cute e lunghezze infondendo luce pura fin dal primo lavaggio.',
    bullets: [
      'Arricchito con Olio di Argan Dorato e Proteine della Seta',
      'Formula priva di SLS/SLES e parabeni, ideale per uso frequente',
      'Dona volume leggero e brillantezza effetto specchio',
    ],
  },
  {
    id: 'balsamo',
    step: 'Passo 02',
    name: 'BALSAMO',
    category: 'detersione',
    tagline: 'Disciplina, setosità e lucentezza',
    price: 36.0,
    volume: '250 ml · Made in Italy',
    image: './assets/images/balsamo.webp',
    description:
      'Crema districante ad azione sigillante che allinea le cuticole, doma il crespo e lascia i capelli morbidi come seta.',
    bullets: [
      'Districa istantaneamente senza appesantire i capelli fini',
      'Controllo anti-umidità fino a 72 ore',
      'Esalta la luminosità naturale e i riflessi del colore',
    ],
  },
  {
    id: 'maschera',
    step: 'Passo 03',
    name: 'MASCHERA CAPELLI',
    category: 'trattamento',
    tagline: 'Ripara, idrata e rinforza',
    price: 48.0,
    volume: '200 ml · Made in Italy',
    image: './assets/images/maschera.webp',
    description:
      'Trattamento intensivo ad alta concentrazione di cheratina biomimetica che rigenera le fibre sfibrate, secche o trattate.',
    bullets: [
      'Riduce fino all’87% la rottura da spazzola e calore',
      'Texture ricca e fondente a rapido assorbimento (5–10 minuti)',
      'Restituisce corpo, elasticità e vigore regale',
    ],
  },
  {
    id: 'olio',
    step: 'Passo 04',
    name: 'OLIO CAPELLI',
    category: 'finish',
    tagline: 'Nutriente e illuminante',
    price: 52.0,
    volume: '100 ml · Made in Italy',
    image: './assets/images/olio.webp',
    description:
      'Elisir prezioso dal tocco asciutto con micro-particelle d’oro: protegge dal calore fino a 230°C e sublima ogni ciocca.',
    bullets: [
      'Termoprotettore naturale prima di phon e piastra',
      'Assorbimento istantaneo senza residui oleosi',
      'Finish ultra-gloss e profumazione ambrata persistente',
    ],
  },
];

const BUNDLE_ITEM = {
  id: 'rituale-completo',
  name: 'IL RITUALE COMPLETO (4 PRODOTTI)',
  tagline: 'Shampoo + Balsamo + Maschera + Olio (-15%)',
  price: 144.5,
  volume: 'Coffret Completo',
  image: './assets/images/shampoo.webp',
};

const FREE_SHIPPING_THRESHOLD = 49.0;
const formatEuro = (n) => `€${n.toFixed(2).replace('.', ',')}`;

/* ==========================================================================
   Toast Notification Helper
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

/* ==========================================================================
   Shopping Bag State & Drawer Logic
   ========================================================================== */
let cart = [];
try {
  const saved = localStorage.getItem('novel_hc_cart');
  if (saved) cart = JSON.parse(saved);
} catch {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem('novel_hc_cart', JSON.stringify(cart));
  } catch {
    // ignore storage quota errors
  }
}

function addToCart(productId, openDrawer = false) {
  const catalogItem =
    productId === BUNDLE_ITEM.id
      ? BUNDLE_ITEM
      : PRODUCTS.find((p) => p.id === productId);
  if (!catalogItem) return;

  const existing = cart.find((item) => item.id === catalogItem.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...catalogItem, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`✦ ${catalogItem.name} aggiunto al carrello`);
  if (openDrawer) openCartDrawer();
}

function updateCartQty(productId, delta) {
  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const navCount = document.getElementById('nav-cart-count');
  const mobCount = document.getElementById('mobile-cart-count');
  const meterBar = document.getElementById('shipping-meter-bar');
  const meterLabel = document.getElementById('shipping-meter-label');

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (navCount) navCount.textContent = String(totalQty);
  if (mobCount) mobCount.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = formatEuro(subtotal);

  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  if (meterBar) meterBar.style.width = `${pct}%`;
  if (meterLabel) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      meterLabel.textContent = '✦ Hai sbloccato la Spedizione Express Gratuita!';
    } else {
      const rem = FREE_SHIPPING_THRESHOLD - subtotal;
      meterLabel.textContent = `Aggiungi ${formatEuro(rem)} per la Spedizione Gratuita`;
    }
  }

  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 2.5rem 0.5rem; color: var(--warm-sand-muted);">
        <p style="font-family: var(--font-editorial); font-style: italic; font-size: 1.25rem; color: var(--champagne-shimmer);">
          Il tuo carrello è ancora vuoto.
        </p>
        <p style="font-size: 0.84rem; margin-top: 0.5rem;">
          Inizia dal nostro Rituale Completo in 4 passi con il 15% di risparmio.
        </p>
        <button class="btn btn--outline btn--sm" style="margin-top: 1.25rem;" id="cart-empty-bundle-btn">
          Aggiungi il Rituale Completo
        </button>
      </div>
    `;
    const emptyBtn = document.getElementById('cart-empty-bundle-btn');
    if (emptyBtn) emptyBtn.addEventListener('click', () => addToCart(BUNDLE_ITEM.id));
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item__img" />
        <div>
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <strong style="font-family:var(--font-display); font-size:0.88rem; letter-spacing:0.06em;">${item.name}</strong>
            <span style="color:var(--champagne-shimmer); font-weight:600; font-size:0.88rem;">${formatEuro(
              item.price * item.qty
            )}</span>
          </div>
          <div style="font-size:0.74rem; color:var(--warm-sand-subtle); margin-top:0.15rem;">${item.volume}</div>
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div class="cart-item__qty">
              <button data-cart-dec="${item.id}" aria-label="Riduci quantità">−</button>
              <span style="font-size:0.82rem; min-width:1.2rem; text-align:center;">${item.qty}</span>
              <button data-cart-inc="${item.id}" aria-label="Aumenta quantità">+</button>
            </div>
            <button data-cart-remove="${item.id}" style="font-size:0.72rem; color:var(--warm-sand-subtle); text-decoration:underline;">
              Rimuovi
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('[data-cart-dec]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.dataset.cartDec, -1))
  );
  container.querySelectorAll('[data-cart-inc]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.dataset.cartInc, 1))
  );
  container.querySelectorAll('[data-cart-remove]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.dataset.cartRemove, -999))
  );
}

/* ==========================================================================
   Overlay Drawers & Modal Controls
   ========================================================================== */
const backdrop = document.getElementById('overlay-backdrop');
const cartDrawer = document.getElementById('cart-drawer');
const mobileNav = document.getElementById('mobile-nav');
const qvModal = document.getElementById('quickview-modal');

function closeAllOverlays() {
  backdrop?.classList.remove('is-open');
  cartDrawer?.classList.remove('is-open');
  mobileNav?.classList.remove('is-open');
  qvModal?.classList.remove('is-open');
  document.getElementById('open-mobile-nav-btn')?.setAttribute('aria-expanded', 'false');
}

function openCartDrawer() {
  closeAllOverlays();
  backdrop?.classList.add('is-open');
  cartDrawer?.classList.add('is-open');
}

function openMobileNav() {
  closeAllOverlays();
  backdrop?.classList.add('is-open');
  mobileNav?.classList.add('is-open');
  document.getElementById('open-mobile-nav-btn')?.setAttribute('aria-expanded', 'true');
}

/* ==========================================================================
   3D Image Tilt, Drag-Rotate & Glare Engine
   Applies smooth interactive 3D rotation to every product & editorial image
   ========================================================================== */
function attach3DImageInteraction(stageEl, rotatorEl, glareEl, maxTilt = 16) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let dragRotY = 0;
  let dragRotX = 0;

  let targetRx = 0;
  let targetRy = 0;
  let curRx = 0;
  let curRy = 0;
  let curScale = 1;
  let targetScale = 1;
  let rafId = null;

  const animateTilt = () => {
    if (rotatorEl.classList.contains('is-spinning')) {
      rafId = null;
      return;
    }
    curRx += (targetRx - curRx) * 0.16;
    curRy += (targetRy - curRy) * 0.16;
    curScale += (targetScale - curScale) * 0.16;

    rotatorEl.style.transform = `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(
      2
    )}deg) scale3d(${curScale.toFixed(3)}, ${curScale.toFixed(3)}, ${curScale.toFixed(3)})`;

    if (
      Math.abs(targetRx - curRx) > 0.04 ||
      Math.abs(targetRy - curRy) > 0.04 ||
      Math.abs(targetScale - curScale) > 0.002
    ) {
      rafId = requestAnimationFrame(animateTilt);
    } else {
      rafId = null;
    }
  };

  const kickAnim = () => {
    if (!rafId) rafId = requestAnimationFrame(animateTilt);
  };

  stageEl.addEventListener(
    'pointermove',
    (e) => {
      const rect = stageEl.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (glareEl) {
        glareEl.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        glareEl.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      }

      if (isDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        targetRy = Math.max(-34, Math.min(34, dx * 0.28));
        targetRx = Math.max(-18, Math.min(18, -dy * 0.2));
        targetScale = 1.03;
        rotatorEl.classList.remove('is-spinning');
        rotatorEl.style.transition = 'none';
        kickAnim();
        return;
      }

      if (e.pointerType === 'mouse' && !rotatorEl.classList.contains('is-spinning')) {
        targetRy = (px - 0.5) * maxTilt * 2;
        targetRx = (0.5 - py) * maxTilt * 1.4;
        targetScale = 1.025;
        rotatorEl.style.transition = 'none';
        kickAnim();
      }
    },
    { passive: true }
  );

  stageEl.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target.closest('button')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      stageEl.classList.add('is-interacting');
    },
    { passive: true }
  );

  const endInteraction = () => {
    isDragging = false;
    stageEl.classList.remove('is-interacting');
    if (!rotatorEl.classList.contains('is-spinning')) {
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      kickAnim();
    }
  };

  stageEl.addEventListener('pointerleave', endInteraction, { passive: true });
  window.addEventListener(
    'pointerup',
    () => {
      if (isDragging) endInteraction();
    },
    { passive: true }
  );
}

/* ==========================================================================
   Section 3: Render 3D Product Collection & Mobile Swipe Deck
   ========================================================================== */
function renderProductDeck() {
  const deck = document.getElementById('product-deck');
  const dotsWrap = document.getElementById('product-deck-dots');
  if (!deck) return;

  deck.innerHTML = PRODUCTS.map(
    (p, idx) => `
    <article class="product-card reveal" data-category="${p.category}" data-index="${idx}">
      <div class="product-card__stage" id="stage-${p.id}">
        <div class="product-card__top-bar">
          <span class="step-tag">${p.step}</span>
          <button
            class="btn-3d-spin"
            data-spin-target="rotator-${p.id}"
            aria-label="Attiva rotazione 3D per ${p.name}"
            title="Attiva / disattiva rotazione 3D continua"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12a9 9 0 1 1-9-9" />
              <polyline points="22 4 21 9 16 8" />
            </svg>
            3D
          </button>
        </div>

        <div class="product-card__rotator" id="rotator-${p.id}">
          <img
            src="${p.image}"
            alt="NOVEL HAIR CARE ${p.name} — ${p.tagline}"
            class="product-card__img"
            width="864"
            height="1152"
            loading="${idx < 2 ? 'eager' : 'lazy'}"
          />
          <div class="product-card__glare" id="glare-${p.id}" aria-hidden="true"></div>
        </div>
      </div>

      <div class="product-card__body">
        <div class="product-card__meta">
          <h3 class="product-card__name">${p.name}</h3>
          <span class="product-card__price">${formatEuro(p.price)}</span>
        </div>
        <p class="product-card__tagline">${p.tagline}</p>
        <p class="product-card__desc">${p.description}</p>
        <span class="product-card__volume">${p.volume}</span>

        <div class="product-card__actions">
          <button class="btn btn--pill-gold btn--sm" data-add-product="${p.id}" id="add-${p.id}">
            Aggiungi
          </button>
          <button
            class="btn-quickview"
            data-quickview="${p.id}"
            id="qv-btn-${p.id}"
            aria-label="Ispeziona ${p.name} in 3D"
            title="Vista 3D & Dettagli"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `
  ).join('');

  // Wire 3D image tilt & drag-rotation on every card
  PRODUCTS.forEach((p) => {
    const stage = document.getElementById(`stage-${p.id}`);
    const rotator = document.getElementById(`rotator-${p.id}`);
    const glare = document.getElementById(`glare-${p.id}`);
    if (stage && rotator) {
      attach3DImageInteraction(stage, rotator, glare, 15);
    }
  });

  // Continuous 3D orbital spin toggle per image card
  deck.querySelectorAll('[data-spin-target]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = document.getElementById(btn.dataset.spinTarget);
      if (!target) return;
      const active = target.classList.toggle('is-spinning');
      btn.classList.toggle('is-active', active);
      if (!active) target.style.transform = '';
    });
  });

  // Add to cart & Quick-View triggers
  deck.querySelectorAll('[data-add-product]').forEach((btn) =>
    btn.addEventListener('click', () => addToCart(btn.dataset.addProduct, true))
  );
  deck.querySelectorAll('[data-quickview]').forEach((btn) =>
    btn.addEventListener('click', () => openQuickView(btn.dataset.quickview))
  );

  // Mobile pagination dots
  if (dotsWrap) {
    dotsWrap.innerHTML = PRODUCTS.map(
      (_, i) => `<button class="deck-dot ${i === 0 ? 'is-active' : ''}" data-dot="${i}" aria-label="Vai al prodotto ${i + 1}"></button>`
    ).join('');

    dotsWrap.querySelectorAll('[data-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.dot);
        const card = deck.children[idx];
        card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    });

    deck.addEventListener(
      'scroll',
      () => {
        const cardWidth = deck.firstElementChild?.getBoundingClientRect().width || 280;
        const activeIdx = Math.round(deck.scrollLeft / (cardWidth + 16));
        dotsWrap.querySelectorAll('.deck-dot').forEach((d, idx) => {
          d.classList.toggle('is-active', idx === activeIdx);
        });
      },
      { passive: true }
    );
  }

  // Prev/Next Deck Navigation
  document.getElementById('deck-prev-btn')?.addEventListener('click', () => {
    deck.scrollBy({ left: -310, behavior: 'smooth' });
  });
  document.getElementById('deck-next-btn')?.addEventListener('click', () => {
    deck.scrollBy({ left: 310, behavior: 'smooth' });
  });

  // Category Filter Tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      deck.querySelectorAll('.product-card').forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
      deck.scrollTo({ left: 0, behavior: 'smooth' });
    });
  });
}

/* ==========================================================================
   Quick-View Interactive 3D Image Inspector Modal
   ========================================================================== */
let currentQvProductId = null;

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  currentQvProductId = product.id;

  document.getElementById('qv-step').textContent = product.step;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-tagline').textContent = product.tagline;
  document.getElementById('qv-price').textContent = formatEuro(product.price);
  document.getElementById('qv-volume').textContent = product.volume;
  document.getElementById('qv-desc').textContent = product.description;

  const img = document.getElementById('qv-img');
  img.src = product.image;
  img.alt = `NOVEL HAIR CARE ${product.name}`;

  const bulletsEl = document.getElementById('qv-bullets');
  bulletsEl.innerHTML = product.bullets.map((b) => `<li>${b}</li>`).join('');

  const card = document.getElementById('qv-3d-card');
  if (card) card.style.transform = 'rotateX(0deg) rotateY(0deg)';

  closeAllOverlays();
  backdrop?.classList.add('is-open');
  qvModal?.classList.add('is-open');
}

function initQuickView3DInspector() {
  const stage = document.getElementById('qv-3d-stage');
  const card = document.getElementById('qv-3d-card');
  const glare = document.getElementById('qv-glare');
  if (!stage || !card) return;

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let rotY = 0;
  let rotX = 0;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotY = Math.max(-42, Math.min(42, rotY + dx * 0.45));
    rotX = Math.max(-22, Math.min(22, rotX - dy * 0.35));
    card.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    if (glare) {
      glare.style.setProperty('--glare-x', `${50 + rotY * 0.9}%`);
      glare.style.setProperty('--glare-y', `${45 - rotX * 1.1}%`);
    }
  });

  const release = () => {
    dragging = false;
  };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  document.getElementById('qv-add-btn')?.addEventListener('click', () => {
    if (currentQvProductId) {
      addToCart(currentQvProductId, true);
    }
  });
}

/* ==========================================================================
   Section 4: 3D Cylindrical Ritual Orbit Carousel (Swipe + Step Controls)
   ========================================================================== */
function initRitual3DCarousel() {
  const ring = document.getElementById('ritual-3d-ring');
  const viewport = document.getElementById('ritual-3d-viewport');
  if (!ring || !viewport) return;

  const slides = Array.from(ring.querySelectorAll('.ritual-3d-slide'));
  const pills = Array.from(document.querySelectorAll('.ritual-pill'));
  const stepItems = Array.from(document.querySelectorAll('.ritual-step-item'));
  let activeStep = 0;
  let cumulativeAngle = 0;

  const getRadius = () => (window.innerWidth < 640 ? 155 : 225);

  const layoutSlides = () => {
    const radius = getRadius();
    slides.forEach((slide, i) => {
      const deg = i * 90;
      slide.style.transform = `rotateY(${deg}deg) translateZ(${radius}px)`;
    });
  };

  const setActiveStep = (nextIndex, direction = 0) => {
    const normalized = ((nextIndex % 4) + 4) % 4;
    if (direction !== 0) {
      cumulativeAngle -= direction * 90;
    } else {
      const diff = normalized - activeStep;
      let shortest = diff;
      if (diff > 2) shortest = diff - 4;
      if (diff < -2) shortest = diff + 4;
      cumulativeAngle -= shortest * 90;
    }
    activeStep = normalized;

    ring.style.transform = `translateZ(-${getRadius() * 0.35}px) rotateY(${cumulativeAngle}deg)`;

    slides.forEach((s, i) => s.classList.toggle('is-dimmed', i !== activeStep));
    pills.forEach((p, i) => p.classList.toggle('is-active', i === activeStep));
    stepItems.forEach((item, i) => item.classList.toggle('is-active', i === activeStep));
  };

  layoutSlides();
  setActiveStep(0);
  window.addEventListener('resize', () => {
    layoutSlides();
    ring.style.transform = `translateZ(-${getRadius() * 0.35}px) rotateY(${cumulativeAngle}deg)`;
  });

  // Buttons & Step Items
  document.getElementById('ritual-prev-btn')?.addEventListener('click', () => setActiveStep(activeStep - 1, -1));
  document.getElementById('ritual-next-btn')?.addEventListener('click', () => setActiveStep(activeStep + 1, 1));
  pills.forEach((p) => p.addEventListener('click', () => setActiveStep(Number(p.dataset.step))));
  stepItems.forEach((item) => item.addEventListener('click', () => setActiveStep(Number(item.dataset.step))));

  // Touch & Mouse Horizontal Swipe to Rotate the 3D Ring
  let swipeStartX = 0;
  let swiping = false;
  viewport.addEventListener('pointerdown', (e) => {
    swiping = true;
    swipeStartX = e.clientX;
  });
  viewport.addEventListener('pointerup', (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - swipeStartX;
    if (Math.abs(dx) > 36) {
      if (dx < 0) setActiveStep(activeStep + 1, 1);
      else setActiveStep(activeStep - 1, -1);
    }
  });
  viewport.addEventListener('pointercancel', () => {
    swiping = false;
  });
}

/* ==========================================================================
   Section 5: Interactive Hair Diagnosis Quiz
   ========================================================================== */
function initHairQuiz() {
  const stage = document.getElementById('quiz-stage');
  const fill = document.getElementById('quiz-progress-fill');
  const text = document.getElementById('quiz-progress-text');
  if (!stage) return;

  const state = { hairType: null, goal: null };

  const renderStep1 = () => {
    fill.style.width = '50%';
    text.textContent = 'Passo 1 di 2';
    stage.innerHTML = `
      <h3 class="quiz-question">Qual è la natura dei tuoi capelli?</h3>
      <div class="quiz-options">
        <button class="quiz-option" data-hair="sottili">
          <span class="quiz-option__title">Lisci &amp; Sottili</span>
          <span class="quiz-option__sub">Cerco leggerezza, volume e luminosità senza appesantire.</span>
        </button>
        <button class="quiz-option" data-hair="mossi">
          <span class="quiz-option__title">Mossi &amp; Ricci</span>
          <span class="quiz-option__sub">Desidero definizione elastica e zero effetto crespo.</span>
        </button>
        <button class="quiz-option" data-hair="spessi">
          <span class="quiz-option__title">Spessi &amp; Ribelli</span>
          <span class="quiz-option__sub">Ho bisogno di disciplina profonda e setosità duratura.</span>
        </button>
        <button class="quiz-option" data-hair="trattati">
          <span class="quiz-option__title">Colorati o Sfibrati</span>
          <span class="quiz-option__sub">Voglio riparazione intensa, forza e protezione del colore.</span>
        </button>
      </div>
    `;
    stage.querySelectorAll('[data-hair]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.hairType = btn.dataset.hair;
        renderStep2();
      })
    );
  };

  const renderStep2 = () => {
    fill.style.width = '80%';
    text.textContent = 'Passo 2 di 2';
    stage.innerHTML = `
      <h3 class="quiz-question">Quale risultato desideri vedere per primo?</h3>
      <div class="quiz-options">
        <button class="quiz-option" data-goal="luce">
          <span class="quiz-option__title">Luminosità a Specchio</span>
          <span class="quiz-option__sub">Riflessi dorati immediati e tocco impalpabile.</span>
        </button>
        <button class="quiz-option" data-goal="ripara">
          <span class="quiz-option__title">Riparazione Profonda</span>
          <span class="quiz-option__sub">Ricostruzione della fibra e addio doppie punte.</span>
        </button>
        <button class="quiz-option" data-goal="seta">
          <span class="quiz-option__title">Effetto Seta Anti-Crespo</span>
          <span class="quiz-option__sub">Chioma disciplinata e facile da pettinare fino a 72h.</span>
        </button>
        <button class="quiz-option" data-goal="completo">
          <span class="quiz-option__title">Trasformazione Totale</span>
          <span class="quiz-option__sub">L’esperienza completa da salone in 4 gesti sinergici.</span>
        </button>
      </div>
    `;
    stage.querySelectorAll('[data-goal]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.goal = btn.dataset.goal;
        renderResult();
      })
    );
  };

  const renderResult = () => {
    fill.style.width = '100%';
    text.textContent = 'Rituale Pronto';

    let recommendedIds = ['shampoo', 'balsamo', 'olio'];
    let headline = 'Rituale Luce & Setosità';
    let advice =
      'Perfetto per esaltare la leggerezza della tua chioma con detersione dolce, disciplina e finish illuminante.';

    if (state.hairType === 'trattati' || state.goal === 'ripara') {
      recommendedIds = ['shampoo', 'maschera', 'olio'];
      headline = 'Rituale Riparazione Regale';
      advice =
        'La sinergia tra Shampoo nutriente, Maschera alla cheratina biomimetica e Olio termoprotettore rigenera profondamente ogni ciocca.';
    } else if (state.goal === 'completo' || state.hairType === 'spessi') {
      recommendedIds = ['shampoo', 'balsamo', 'maschera'];
      headline = 'Rituale Disciplina & Forza Intensiva';
      advice =
        'Un protocollo ad alta nutrizione per controllare il crespo, sigillare le cuticole e donare una lucentezza da salone.';
    }

    const items = recommendedIds.map((id) => PRODUCTS.find((p) => p.id === id));
    const total = items.reduce((s, i) => s + i.price, 0);

    stage.innerHTML = `
      <div class="quiz-result">
        <div>
          <span class="eyebrow">Consigliato per Te</span>
          <h3 class="quiz-question" style="margin-top:0.65rem; margin-bottom:0.6rem;">${headline}</h3>
          <p style="font-size:0.92rem; color:var(--warm-sand-muted); max-width:50ch;">${advice}</p>
          <div class="quiz-result__actions">
            <button class="btn btn--gold" id="quiz-add-rec-btn">
              Aggiungi i 3 Prodotti (${formatEuro(total)})
            </button>
            <button class="btn btn--outline btn--sm" id="quiz-restart-btn">
              Ripeti Diagnosi
            </button>
          </div>
        </div>
        <div class="quiz-result__products">
          ${items
            .map(
              (p) => `
            <div class="quiz-mini-card">
              <img src="${p.image}" alt="${p.name}" />
              <div class="quiz-mini-card__name">${p.name}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('quiz-add-rec-btn')?.addEventListener('click', () => {
      recommendedIds.forEach((id) => addToCart(id, false));
      openCartDrawer();
      showToast('✦ Il tuo rituale personalizzato è nel carrello');
    });
    document.getElementById('quiz-restart-btn')?.addEventListener('click', renderStep1);
  };

  renderStep1();
}

/* ==========================================================================
   Scroll Choreography, 3D Hero Lioness Parallax & Clinical Counter Animation
   ========================================================================== */
function initScrollAndMotion(sceneController) {
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero-section');
  const lionessPlane = document.getElementById('hero-lioness-plane');
  const mobileBar = document.getElementById('mobile-sticky-bar');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pointerNX = 0;
  let pointerNY = 0;

  if (!reducedMotion) {
    window.addEventListener(
      'pointermove',
      (e) => {
        pointerNX = e.clientX / window.innerWidth - 0.5;
        pointerNY = e.clientY / window.innerHeight - 0.5;
      },
      { passive: true }
    );
  }

  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const globalRatio = scrollY / maxScroll;

    if (progressBar) progressBar.style.transform = `scaleX(${globalRatio.toFixed(4)})`;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollY > 28);
    if (mobileBar) mobileBar.classList.toggle('is-visible', scrollY > 420);

    if (heroSection) {
      const heroH = heroSection.offsetHeight || 800;
      const heroProg = Math.min(1, Math.max(0, scrollY / heroH));
      sceneController?.setScrollProgress(heroProg);

      // Smooth 3D rotation & depth drift on the Hero Lioness image as user scrolls
      if (lionessPlane && !reducedMotion) {
        const rotY = pointerNX * 8 - heroProg * 10;
        const rotX = -pointerNY * 5 + heroProg * 6;
        const tz = heroProg * -55;
        const ty = heroProg * 48;
        lionessPlane.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(
          1
        )}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // Attach 3D interactive rotation to the Manifesto Lioness Portrait Image
  const lionessFrame = document.getElementById('lioness-3d-frame');
  const lionessCard = document.getElementById('lioness-3d-card');
  const lionessGlare = lionessCard?.querySelector('.lioness-3d-glare');
  if (lionessFrame && lionessCard) {
    attach3DImageInteraction(lionessFrame, lionessCard, lionessGlare, 11);
  }

  // Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Animated Clinical Proof Numbers (+94%, -87%, 72h)
  const statsContainer = document.getElementById('clinical-stats');
  if (statsContainer && !reducedMotion) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        statsContainer.querySelectorAll('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const start = performance.now();
          const duration = 1200;
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        statsObserver.disconnect();
      },
      { threshold: 0.35 }
    );
    statsObserver.observe(statsContainer);
  }
}

/* ==========================================================================
   Hero Ultra-HD 3D Seamless Product Showcase (Locked 60-120fps Damped Physics)
   ========================================================================== */
function initHeroHDShowcase(sceneController) {
  const stage = document.getElementById('hero-hd-stage');
  const orbit = document.getElementById('hero-hd-orbit');
  const showcase = document.getElementById('hero-hd-showcase');
  const mainImg = document.getElementById('hero-main-img');
  const glare = document.getElementById('hero-glare');
  if (!stage || !orbit || !mainImg) return null;

  const pills = Array.from(document.querySelectorAll('.stage-pill'));
  const heroSources = {
    all: {
      src: './assets/images/hero-collection-hd.webp',
      alt: 'NOVEL HAIR CARE Collezione Completa — Shampoo, Maschera, Olio e Balsamo',
    },
    shampoo: {
      src: './assets/images/shampoo.webp',
      alt: 'NOVEL HAIR CARE Shampoo — Nutrizione profonda e brillantezza',
    },
    maschera: {
      src: './assets/images/maschera.webp',
      alt: 'NOVEL HAIR CARE Maschera Capelli — Ripara, idrata e rinforza',
    },
    olio: {
      src: './assets/images/olio.webp',
      alt: 'NOVEL HAIR CARE Olio Capelli — Nutriente e illuminante',
    },
    balsamo: {
      src: './assets/images/balsamo.webp',
      alt: 'NOVEL HAIR CARE Balsamo — Disciplina, setosità e lucentezza',
    },
  };

  let activeFocus = 'all';
  let targetYaw = 0;
  let targetPitch = 0;
  let currentYaw = 0;
  let currentPitch = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let didDragMove = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setFocus = (key) => {
    const next = heroSources[key] || heroSources.all;
    activeFocus = heroSources[key] ? key : 'all';
    pills.forEach((p) => p.classList.toggle('is-active', p.dataset.focus === activeFocus));
    sceneController?.focusProduct(activeFocus);

    if (showcase) {
      showcase.classList.add('is-switching');
      setTimeout(() => {
        mainImg.src = next.src;
        mainImg.alt = next.alt;
        showcase.classList.remove('is-switching');
      }, 170);
    } else {
      mainImg.src = next.src;
      mainImg.alt = next.alt;
    }
  };

  stage.addEventListener(
    'pointerdown',
    (e) => {
      isDragging = true;
      didDragMove = false;
      startX = e.clientX;
      startY = e.clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (isDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didDragMove = true;
        startX = e.clientX;
        startY = e.clientY;
        targetYaw = Math.max(-28, Math.min(28, targetYaw + dx * 0.25));
        targetPitch = Math.max(-14, Math.min(14, targetPitch - dy * 0.16));
      } else if (e.pointerType === 'mouse' && window.scrollY < window.innerHeight && !reducedMotion) {
        const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
        const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
        targetYaw = nx * 16;
        targetPitch = -ny * 10;
      }
    },
    { passive: true }
  );

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    targetYaw = 0;
    targetPitch = 0;
  };
  window.addEventListener('pointerup', endDrag, { passive: true });
  window.addEventListener('pointercancel', endDrag, { passive: true });

  stage.addEventListener('click', () => {
    if (didDragMove) return;
    if (activeFocus !== 'all') openQuickView(activeFocus);
  });

  pills.forEach((pill) => {
    pill.addEventListener('click', () => setFocus(pill.dataset.focus));
  });

  // Silky frame-rate-independent damped 3D physics loop
  let lastT = performance.now();
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (window.scrollY > window.innerHeight * 1.15) {
      lastT = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    const damp = 1 - Math.exp((isDragging ? -16 : -7.5) * dt);
    currentYaw += (targetYaw - currentYaw) * damp;
    currentPitch += (targetPitch - currentPitch) * damp;

    const floatY = reducedMotion ? 0 : Math.sin(now * 0.0016) * 5;
    orbit.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${currentPitch.toFixed(
      2
    )}deg) rotateY(${currentYaw.toFixed(2)}deg)`;

    if (glare) {
      glare.style.setProperty('--glare-x', `${(50 + currentYaw * 1.4).toFixed(1)}%`);
      glare.style.setProperty('--glare-y', `${(42 - currentPitch * 1.6).toFixed(1)}%`);
    }

    sceneController?.setRotationY((currentYaw * Math.PI) / 180);
  };
  requestAnimationFrame(tick);

  return { setFocus };
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Three.js Real-Time 3D Golden Atmosphere & Ultra-HD Product Formation
  const sceneController = initNovel3DScene('hero-3d-canvas');
  initHeroHDShowcase(sceneController);

  // 2. Render 3D Product Collection & Swipe Deck
  renderProductDeck();
  initQuickView3DInspector();

  // 3. Initialize 3D Cylindrical Ritual Carousel
  initRitual3DCarousel();

  // 4. Initialize Hair Diagnosis Quiz
  initHairQuiz();

  // 5. Initialize Cart & Global UI Handlers
  renderCart();

  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('mobile-bar-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('open-mobile-nav-btn')?.addEventListener('click', openMobileNav);
  document.getElementById('close-mobile-nav-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('close-modal-btn')?.addEventListener('click', closeAllOverlays);
  backdrop?.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('.mobile-nav-link').forEach((link) =>
    link.addEventListener('click', closeAllOverlays)
  );

  document.getElementById('add-bundle-btn')?.addEventListener('click', () =>
    addToCart(BUNDLE_ITEM.id, true)
  );
  document.getElementById('mobile-nav-bundle-btn')?.addEventListener('click', () =>
    addToCart(BUNDLE_ITEM.id, true)
  );

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Aggiungi almeno un prodotto al carrello');
      return;
    }
    showToast('✦ Checkout NOVEL HAIR CARE avviato — Spedizione Express 24/48h');
  });

  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    if (input) input.value = '';
    showToast('✦ Benvenuta nel NOVEL Privé Club! Codice NOVEL10 inviato.');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      if (targetId === '#top') {
        e.preventDefault();
        closeAllOverlays();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        closeAllOverlays();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 6. Scroll Choreography & 3D Depth Effects
  initScrollAndMotion(sceneController);
});
