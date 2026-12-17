/**
 * NOVEL HAIR CARE — Ultra-Fluid 60–120 FPS 3D Projected Golden Ribbon & Stardust Engine
 *
 * Uses true 3D perspective projection (x, y, z -> screen) with frame-rate-independent
 * damped physics (dt), replacing heavy WebGL clearcoat shaders so animations run at
 * locked 60–120 FPS on every desktop, mobile phone, and embedded browser preview.
 */

window.initNovel3DScene = function initNovel3DScene(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = canvas.parentElement;

  let width = 1280;
  let height = 800;
  let dpr = 1;
  let isVisible = true;

  // Damped 3D camera & interaction state
  let targetRotY = 0;
  let currentRotY = 0;
  let focusAngleOffset = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let targetScroll = 0;
  let smoothScroll = 0;

  const focusAngles = {
    all: 0,
    shampoo: -0.45,
    maschera: -0.15,
    olio: 0.25,
    balsamo: 0.55,
  };

  // Pre-allocated 3D Molten Golden Hair Ribbon definitions
  const ribbons = [
    { radius: 265, yBase: -35, ampY: 62, turns: 1.35, width: 3.4, phase: 0.2, speed: 0.38, alpha: 0.88 },
    { radius: 315, yBase: -95, ampY: 54, turns: 1.15, width: 2.2, phase: 1.9, speed: -0.28, alpha: 0.68 },
    { radius: 220, yBase: 55, ampY: 44, turns: 1.45, width: 1.9, phase: 3.5, speed: 0.44, alpha: 0.72 },
    { radius: 285, yBase: 10, ampY: 48, turns: 1.05, width: 1.4, phase: 5.1, speed: -0.32, alpha: 0.56 },
  ];

  // Pre-allocated 3D Golden Stardust Particle Field
  const particleCount = window.innerWidth < 768 ? 55 : 95;
  const particles = Array.from({ length: particleCount }, () => {
    const r = 130 + Math.random() * 340;
    const angle = Math.random() * Math.PI * 2;
    return {
      r,
      angle,
      y: (Math.random() - 0.5) * 420,
      size: Math.random() * 2.4 + 0.9,
      speed: (Math.random() * 0.24 + 0.08) * (Math.random() < 0.5 ? 1 : -1),
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 1.8 + 0.9,
    };
  });

  const handleResize = () => {
    width = wrap?.clientWidth || window.innerWidth;
    height = wrap?.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  handleResize();
  window.addEventListener('resize', handleResize, { passive: true });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      targetPointerX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      targetPointerY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.01 }
  );
  if (wrap) observer.observe(wrap);

  // Project 3D point (x, y, z) to 2D canvas with perspective
  const project = (x, y, z, cx, cy, cosY, sinY, cosX, sinX, fov) => {
    // Rotate around Y
    const rx = x * cosY - z * sinY;
    const rz1 = x * sinY + z * cosY;
    // Rotate around X
    const ry = y * cosX - rz1 * sinX;
    const rz = y * sinX + rz1 * cosX;

    const scale = fov / (fov + rz + 320);
    return {
      sx: cx + rx * scale,
      sy: cy + ry * scale,
      scale,
      z: rz,
    };
  };

  let lastTime = performance.now();
  let elapsed = 0;

  const drawFrame = (now) => {
    requestAnimationFrame(drawFrame);
    if (!isVisible) {
      lastTime = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!reducedMotion) elapsed += dt;

    // Frame-rate independent smooth exponential damping
    const damp = 1 - Math.exp(-7.5 * dt);
    currentRotY += (targetRotY + focusAngleOffset - currentRotY) * damp;
    pointerX += (targetPointerX - pointerX) * damp;
    pointerY += (targetPointerY - pointerY) * damp;
    smoothScroll += (targetScroll - smoothScroll) * damp;

    ctx.clearRect(0, 0, width, height);

    const mobile = width < 1080;
    const cx = mobile ? width * 0.5 : width * 0.72;
    const cy = mobile ? height * 0.62 : height * 0.51;
    const scaleFactor = mobile ? Math.min(1, width / 520) : Math.min(1.12, width / 1320);
    const fov = 760;

    const rotY = currentRotY + pointerX * 0.35 + smoothScroll * 0.85;
    const rotX = 0.22 - pointerY * 0.22 + smoothScroll * 0.16;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // 1. Subtle golden radial studio pedestal halo
    const halo = ctx.createRadialGradient(cx, cy + 95 * scaleFactor, 12, cx, cy + 95 * scaleFactor, 290 * scaleFactor);
    halo.addColorStop(0, 'rgba(216, 168, 102, 0.20)');
    halo.addColorStop(0.55, 'rgba(114, 67, 34, 0.08)');
    halo.addColorStop(1, 'rgba(5, 4, 3, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy + 95 * scaleFactor, 290 * scaleFactor, 0, Math.PI * 2);
    ctx.fill();

    // 2. Ceremonial 3D Golden Pedestal Rings
    const ringRadii = [235 * scaleFactor, 172 * scaleFactor];
    ringRadii.forEach((rad, rIdx) => {
      ctx.beginPath();
      const segs = 64;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const p = project(
          Math.cos(a) * rad,
          128 * scaleFactor,
          Math.sin(a) * rad,
          cx,
          cy,
          cosY,
          sinY,
          cosX,
          sinX,
          fov
        );
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = rIdx === 0 ? 'rgba(232, 188, 135, 0.34)' : 'rgba(192, 137, 85, 0.22)';
      ctx.lineWidth = rIdx === 0 ? 1.5 : 1;
      ctx.stroke();
    });

    // 3. Flowing 3D Molten Golden Hair Ribbons
    const ribbonGrad = ctx.createLinearGradient(cx - 280 * scaleFactor, cy - 160, cx + 280 * scaleFactor, cy + 160);
    ribbonGrad.addColorStop(0, 'rgba(148, 97, 55, 0.35)');
    ribbonGrad.addColorStop(0.32, 'rgba(216, 168, 102, 0.85)');
    ribbonGrad.addColorStop(0.54, 'rgba(255, 244, 214, 0.96)');
    ribbonGrad.addColorStop(0.76, 'rgba(192, 137, 85, 0.82)');
    ribbonGrad.addColorStop(1, 'rgba(114, 67, 34, 0.30)');

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ribbons.forEach((rb) => {
      const steps = 64;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const a = t * Math.PI * 2 * rb.turns + rb.phase + elapsed * rb.speed;
        const rad = (rb.radius + Math.sin(t * Math.PI * 3 + elapsed * 0.7) * 26) * scaleFactor;
        const y = (rb.yBase + Math.sin(t * Math.PI * 2 + rb.phase + elapsed * 0.55) * rb.ampY) * scaleFactor;
        const p = project(
          Math.cos(a) * rad,
          y,
          Math.sin(a) * rad,
          cx,
          cy,
          cosY,
          sinY,
          cosX,
          sinX,
          fov
        );
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }

      // Soft warm outer glow stroke
      ctx.save();
      ctx.globalAlpha = rb.alpha * 0.25;
      ctx.strokeStyle = '#d8a866';
      ctx.lineWidth = rb.width * 3.4 * scaleFactor;
      ctx.stroke();

      // Razor-sharp molten gold core stroke
      ctx.globalAlpha = rb.alpha;
      ctx.strokeStyle = ribbonGrad;
      ctx.lineWidth = rb.width * scaleFactor;
      ctx.stroke();
      ctx.restore();
    });

    // 4. Drifting 3D Golden Stardust Motes
    particles.forEach((pt) => {
      const a = pt.angle + elapsed * pt.speed;
      const rad = pt.r * scaleFactor;
      const py = (pt.y + Math.sin(elapsed * 0.8 + pt.twinklePhase) * 14) * scaleFactor;
      const p = project(
        Math.cos(a) * rad,
        py,
        Math.sin(a) * rad,
        cx,
        cy,
        cosY,
        sinY,
        cosX,
        sinX,
        fov
      );
      if (p.scale <= 0.1) return;

      const twinkle = 0.45 + 0.55 * Math.sin(elapsed * pt.twinkleSpeed + pt.twinklePhase);
      const radius = Math.max(0.7, pt.size * p.scale * 1.15);

      ctx.fillStyle = `rgba(255, 240, 202, ${(twinkle * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  requestAnimationFrame(drawFrame);

  return {
    focusProduct(key) {
      focusAngleOffset = focusAngles[key] ?? 0;
    },
    setRotationY(rad) {
      targetRotY = rad;
    },
    setScrollProgress(p) {
      targetScroll = Math.max(0, Math.min(1, p));
    },
  };
}
