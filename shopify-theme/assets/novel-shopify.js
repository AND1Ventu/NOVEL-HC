/**
 * NOVEL HAIR CARE — Shopify OS 2.0 Interactive Runtime
 * - Native Shopify Ajax Cart API (/cart.js, /cart/add.js, /cart/change.js)
 * - Locked 60-120fps damped 3D Hero showcase, 3D product card tilts, & 3D ritual carousel
 * - Interactive 2-step Hair Diagnosis quiz wired to Shopify product variant IDs
 */
(function () {
  'use strict';

  const cfg = window.NOVEL_SHOPIFY || {
    freeShippingThreshold: 4900,
    routes: { cartUrl: '/cart', cartAddUrl: '/cart/add', cartChangeUrl: '/cart/change' },
  };

  const formatMoney = (cents) => `€${(Number(cents || 0) / 100).toFixed(2).replace('.', ',')}`;

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ---- Overlays & Drawers ---- */
  const backdrop = document.getElementById('overlay-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const mobileNav = document.getElementById('mobile-nav');

  function closeAll() {
    backdrop?.classList.remove('is-open');
    cartDrawer?.classList.remove('is-open');
    mobileNav?.classList.remove('is-open');
  }
  function openCart() {
    closeAll();
    backdrop?.classList.add('is-open');
    cartDrawer?.classList.add('is-open');
    refreshShopifyCart();
  }
  function openMobileNav() {
    closeAll();
    backdrop?.classList.add('is-open');
    mobileNav?.classList.add('is-open');
  }

  /* ---- Native Shopify Ajax Cart API ---- */
  async function refreshShopifyCart() {
    try {
      const res = await fetch(`${cfg.routes.cartUrl}.js`);
      if (!res.ok) return;
      const cart = await res.json();
      renderShopifyCart(cart);
    } catch {
      // Offline preview safe fallback
    }
  }

  async function addShopifyVariants(items) {
    try {
      const res = await fetch(`${cfg.routes.cartAddUrl}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      if (!res.ok) throw new Error('Cart add failed');
      await refreshShopifyCart();
      openCart();
      showToast('✦ Prodotto aggiunto al carrello');
    } catch {
      showToast('Impossibile aggiungere al carrello: verifica il prodotto su Shopify.');
    }
  }

  async function changeShopifyLine(key, quantity) {
    try {
      const res = await fetch(`${cfg.routes.cartChangeUrl}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: key, quantity }),
      });
      if (res.ok) renderShopifyCart(await res.json());
    } catch {
      // ignore
    }
  }

  function renderShopifyCart(cart) {
    const countEl = document.getElementById('nav-cart-count');
    const subEl = document.getElementById('cart-subtotal');
    const meterBar = document.getElementById('shipping-meter-bar');
    const meterLabel = document.getElementById('shipping-meter-label');
    const container = document.getElementById('cart-items-container');

    if (countEl) countEl.textContent = String(cart.item_count || 0);
    if (subEl) subEl.textContent = formatMoney(cart.total_price);

    const threshold = cfg.freeShippingThreshold || 4900;
    const pct = Math.min(100, ((cart.total_price || 0) / threshold) * 100);
    if (meterBar) meterBar.style.width = `${pct}%`;
    if (meterLabel) {
      meterLabel.textContent =
        (cart.total_price || 0) >= threshold
          ? '✦ Hai sbloccato la Spedizione Express Gratuita!'
          : `Aggiungi ${formatMoney(threshold - (cart.total_price || 0))} per la Spedizione Gratuita`;
    }

    if (!container) return;
    if (!cart.items || cart.items.length === 0) {
      container.innerHTML =
        '<p style="text-align:center; padding:2rem 0; color:var(--warm-sand-muted);">Il tuo carrello è vuoto.</p>';
      return;
    }

    container.innerHTML = cart.items
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image || ''}" alt="${item.title}" class="cart-item__img" />
        <div>
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <strong style="font-family:var(--font-display); font-size:0.86rem;">${item.product_title}</strong>
            <span style="color:var(--champagne-shimmer); font-weight:600;">${formatMoney(item.final_line_price)}</span>
          </div>
          <div class="cart-item__qty">
            <button data-line-key="${item.key}" data-next-qty="${item.quantity - 1}" type="button">−</button>
            <span>${item.quantity}</span>
            <button data-line-key="${item.key}" data-next-qty="${item.quantity + 1}" type="button">+</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    container.querySelectorAll('[data-line-key]').forEach((btn) =>
      btn.addEventListener('click', () => changeShopifyLine(btn.dataset.lineKey, Number(btn.dataset.nextQty)))
    );
  }

  /* ---- Damped 60fps 3D Tilt for Product Cards & Lioness Portrait ---- */
  function initTiltCards() {
    document.querySelectorAll('[data-tilt-stage]').forEach((stage) => {
      const rotator = stage.querySelector('[data-tilt-rotator]');
      const glare = stage.querySelector('[data-tilt-glare]');
      if (!rotator) return;

      let tRx = 0, tRy = 0, cRx = 0, cRy = 0, raf = null;
      const tick = () => {
        if (rotator.classList.contains('is-spinning')) { raf = null; return; }
        cRx += (tRx - cRx) * 0.16;
        cRy += (tRy - cRy) * 0.16;
        rotator.style.transform = `rotateX(${cRx.toFixed(2)}deg) rotateY(${cRy.toFixed(2)}deg)`;
        if (Math.abs(tRx - cRx) > 0.04 || Math.abs(tRy - cRy) > 0.04) raf = requestAnimationFrame(tick);
        else raf = null;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || rotator.classList.contains('is-spinning')) return;
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tRy = (px - 0.5) * 26;
        tRx = (0.5 - py) * 18;
        if (glare) {
          glare.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          glare.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        }
        kick();
      }, { passive: true });

      stage.addEventListener('pointerleave', () => { tRx = 0; tRy = 0; kick(); }, { passive: true });
    });

    document.querySelectorAll('[data-spin-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rot = btn.closest('[data-tilt-stage]')?.querySelector('[data-tilt-rotator]');
        if (!rot) return;
        const active = rot.classList.toggle('is-spinning');
        btn.classList.toggle('is-active', active);
        if (!active) rot.style.transform = '';
      });
    });
  }

  /* ---- Hero 3D Seamless Showcase ---- */
  function initHeroShowcase(sceneCtrl) {
    const stage = document.getElementById('hero-hd-stage');
    const orbit = document.getElementById('hero-hd-orbit');
    const showcase = document.getElementById('hero-hd-showcase');
    const img = document.getElementById('hero-main-img');
    const glare = document.getElementById('hero-glare');
    if (!stage || !orbit || !img) return;

    const srcs = {
      all: stage.dataset.srcAll || stage.dataset.fallbackAll,
      shampoo: stage.dataset.fallbackShampoo,
      maschera: stage.dataset.fallbackMaschera,
      olio: stage.dataset.fallbackOlio,
      balsamo: stage.dataset.fallbackBalsamo,
    };

    document.querySelectorAll('.stage-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const key = pill.dataset.focus || 'all';
        document.querySelectorAll('.stage-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
        sceneCtrl?.focusProduct(key);
        if (showcase && srcs[key]) {
          showcase.classList.add('is-switching');
          setTimeout(() => {
            img.src = srcs[key];
            showcase.classList.remove('is-switching');
          }, 160);
        }
      });
    });

    let tY = 0, tP = 0, cY = 0, cP = 0, dragging = false, sx = 0, sy = 0;
    stage.addEventListener('pointerdown', (e) => { dragging = true; sx = e.clientX; sy = e.clientY; }, { passive: true });
    window.addEventListener('pointermove', (e) => {
      if (dragging) {
        tY = Math.max(-28, Math.min(28, tY + (e.clientX - sx) * 0.24));
        tP = Math.max(-14, Math.min(14, tP - (e.clientY - sy) * 0.16));
        sx = e.clientX; sy = e.clientY;
      } else if (e.pointerType === 'mouse' && window.scrollY < window.innerHeight) {
        tY = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 16;
        tP = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 10;
      }
    }, { passive: true });
    window.addEventListener('pointerup', () => { dragging = false; tY = 0; tP = 0; }, { passive: true });

    let last = performance.now();
    const tick = (now) => {
      requestAnimationFrame(tick);
      if (window.scrollY > window.innerHeight * 1.15) { last = now; return; }
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const damp = 1 - Math.exp((dragging ? -16 : -7.5) * dt);
      cY += (tY - cY) * damp;
      cP += (tP - cP) * damp;
      const fy = Math.sin(now * 0.0016) * 5;
      orbit.style.transform = `translate3d(0, ${fy.toFixed(2)}px, 0) rotateX(${cP.toFixed(2)}deg) rotateY(${cY.toFixed(2)}deg)`;
      if (glare) {
        glare.style.setProperty('--glare-x', `${(50 + cY * 1.4).toFixed(1)}%`);
        glare.style.setProperty('--glare-y', `${(42 - cP * 1.6).toFixed(1)}%`);
      }
      sceneCtrl?.setRotationY((cY * Math.PI) / 180);
    };
    requestAnimationFrame(tick);
  }

  /* ---- 3D Cylindrical Ritual Carousel ---- */
  function initRitualCarousel() {
    const ring = document.getElementById('ritual-3d-ring');
    const vp = document.getElementById('ritual-3d-viewport');
    if (!ring || !vp) return;

    const slides = Array.from(ring.querySelectorAll('.ritual-3d-slide'));
    const pills = Array.from(document.querySelectorAll('.ritual-pill'));
    const items = Array.from(document.querySelectorAll('.ritual-step-item'));
    let active = 0, angle = 0;
    const rad = () => (window.innerWidth < 640 ? 155 : 225);

    const layout = () => slides.forEach((s, i) => { s.style.transform = `rotateY(${i * 90}deg) translateZ(${rad()}px)`; });
    const go = (next, dir = 0) => {
      const n = ((next % 4) + 4) % 4;
      if (dir !== 0) angle -= dir * 90;
      else {
        let d = n - active;
        if (d > 2) d -= 4;
        if (d < -2) d += 4;
        angle -= d * 90;
      }
      active = n;
      ring.style.transform = `translateZ(-${rad() * 0.35}px) rotateY(${angle}deg)`;
      slides.forEach((s, i) => s.classList.toggle('is-dimmed', i !== active));
      pills.forEach((p, i) => p.classList.toggle('is-active', i === active));
      items.forEach((it, i) => it.classList.toggle('is-active', i === active));
    };

    layout(); go(0);
    window.addEventListener('resize', () => { layout(); ring.style.transform = `translateZ(-${rad() * 0.35}px) rotateY(${angle}deg)`; }, { passive: true });
    document.getElementById('ritual-prev-btn')?.addEventListener('click', () => go(active - 1, -1));
    document.getElementById('ritual-next-btn')?.addEventListener('click', () => go(active + 1, 1));
    pills.forEach((p) => p.addEventListener('click', () => go(Number(p.dataset.step))));
    items.forEach((it) => it.addEventListener('click', () => go(Number(it.dataset.step))));
  }

  /* ---- Interactive Hair Diagnosis Quiz (Shopify Variant Linked) ---- */
  function initQuiz() {
    const shell = document.getElementById('quiz-shell');
    const stage = document.getElementById('quiz-stage');
    const fill = document.getElementById('quiz-progress-fill');
    const text = document.getElementById('quiz-progress-text');
    if (!shell || !stage) return;

    const st = { hair: null, goal: null };
    const step1 = () => {
      if (fill) fill.style.width = '50%';
      if (text) text.textContent = 'Passo 1 di 2';
      stage.innerHTML = `
        <h3 class="quiz-question">Qual è la natura dei tuoi capelli?</h3>
        <div class="quiz-options">
          <button class="quiz-option" data-h="sottili" type="button"><span class="quiz-option__title">Lisci &amp; Sottili</span><span class="quiz-option__sub">Leggerezza, volume e luminosità.</span></button>
          <button class="quiz-option" data-h="mossi" type="button"><span class="quiz-option__title">Mossi &amp; Ricci</span><span class="quiz-option__sub">Definizione elastica e zero crespo.</span></button>
          <button class="quiz-option" data-h="spessi" type="button"><span class="quiz-option__title">Spessi &amp; Ribelli</span><span class="quiz-option__sub">Disciplina profonda e setosità.</span></button>
          <button class="quiz-option" data-h="trattati" type="button"><span class="quiz-option__title">Colorati o Sfibrati</span><span class="quiz-option__sub">Riparazione intensa e forza.</span></button>
        </div>`;
      stage.querySelectorAll('[data-h]').forEach((b) => b.addEventListener('click', () => { st.hair = b.dataset.h; step2(); }));
    };

    const step2 = () => {
      if (fill) fill.style.width = '80%';
      if (text) text.textContent = 'Passo 2 di 2';
      stage.innerHTML = `
        <h3 class="quiz-question">Quale risultato desideri vedere per primo?</h3>
        <div class="quiz-options">
          <button class="quiz-option" data-g="luce" type="button"><span class="quiz-option__title">Luminosità a Specchio</span><span class="quiz-option__sub">Riflessi dorati immediati.</span></button>
          <button class="quiz-option" data-g="ripara" type="button"><span class="quiz-option__title">Riparazione Profonda</span><span class="quiz-option__sub">Ricostruzione fibra e punte.</span></button>
          <button class="quiz-option" data-g="seta" type="button"><span class="quiz-option__title">Effetto Seta Anti-Crespo</span><span class="quiz-option__sub">Disciplina fino a 72h.</span></button>
          <button class="quiz-option" data-g="completo" type="button"><span class="quiz-option__title">Trasformazione Totale</span><span class="quiz-option__sub">Esperienza completa da salone.</span></button>
        </div>`;
      stage.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { st.goal = b.dataset.g; result(); }));
    };

    const result = () => {
      if (fill) fill.style.width = '100%';
      if (text) text.textContent = 'Rituale Pronto';
      const keys = st.hair === 'trattati' || st.goal === 'ripara' ? ['shampoo', 'maschera', 'olio'] : ['shampoo', 'balsamo', 'olio'];
      const variants = keys
        .map((k) => Number(shell.dataset[`variant${k[0].toUpperCase() + k.slice(1)}`]))
        .filter(Boolean);

      stage.innerHTML = `
        <div class="quiz-result">
          <div>
            <span class="eyebrow">Consigliato per Te</span>
            <h3 class="quiz-question" style="margin-top:0.5rem;">Il Tuo Rituale NOVEL</h3>
            <p style="font-size:0.9rem; color:var(--warm-sand-muted);">Sinergia personalizzata di 3 formule Made in Italy per risultati da salone.</p>
            <div class="quiz-result__actions">
              <button class="btn btn--pill-gold" id="quiz-shopify-add" type="button">Aggiungi il Rituale al Carrello</button>
              <button class="btn btn--pill-outline btn--sm" id="quiz-reset" type="button">Ripeti</button>
            </div>
          </div>
          <div class="quiz-result__products">
            ${keys.map((k) => `<div class="quiz-mini-card"><img src="${shell.dataset[`img${k[0].toUpperCase() + k.slice(1)}`] || ''}" alt="${k}" /><div class="quiz-mini-card__name">${k.toUpperCase()}</div></div>`).join('')}
          </div>
        </div>`;
      document.getElementById('quiz-reset')?.addEventListener('click', step1);
      document.getElementById('quiz-shopify-add')?.addEventListener('click', () => {
        if (variants.length) addShopifyVariants(variants.map((id) => ({ id, quantity: 1 })));
        else window.location.href = '/collections/all';
      });
    };

    step1();
  }

  /* ---- Bootstrap ---- */
  document.addEventListener('DOMContentLoaded', () => {
    const sceneCtrl = typeof window.initNovel3DScene === 'function' ? window.initNovel3DScene('hero-3d-canvas') : null;
    initHeroShowcase(sceneCtrl);
    initTiltCards();
    initRitualCarousel();
    initQuiz();
    refreshShopifyCart();

    document.getElementById('open-cart-btn')?.addEventListener('click', openCart);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeAll);
    document.getElementById('open-mobile-nav-btn')?.addEventListener('click', openMobileNav);
    document.getElementById('close-mobile-nav-btn')?.addEventListener('click', closeAll);
    backdrop?.addEventListener('click', closeAll);

    document.querySelectorAll('[data-shopify-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.shopifyAdd);
        if (id) addShopifyVariants([{ id, quantity: 1 }]);
      });
    });

    const navbar = document.getElementById('navbar');
    const bar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${(y / max).toFixed(4)})`;
      if (navbar) navbar.classList.toggle('is-scrolled', y > 40);
      sceneCtrl?.setScrollProgress(Math.min(1, y / Math.max(1, window.innerHeight)));
    }, { passive: true });

    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-inview'); ro.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => ro.observe(el));
  });
})();
