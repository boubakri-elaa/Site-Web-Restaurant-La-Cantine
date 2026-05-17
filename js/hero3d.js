// =============================================
// HERO 3D SCENE – Pure Canvas
// =============================================
(function() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas) return;

  const video = document.getElementById('heroVideo');
  if (video) {
    // Force loop via JS (some browsers ignore the HTML attribute)
    video.loop  = true;
    video.muted = true;
    video.setAttribute('loop', '');

    video.addEventListener('loadeddata', () => {
      video.classList.add('loaded');
      video.play().catch(() => {});
    });
    video.addEventListener('ended', () => {
      // Double safety: restart if loop fails
      video.currentTime = 0;
      video.play().catch(() => {});
    });
    video.addEventListener('error', () => {
      video.style.display = 'none';
    });
  }

  const ctx = canvas.getContext('2d');
  let W, H, raf;
  let mouse = { x: 0, y: 0 };

  // Material icon names mapped to simple geometric shapes for canvas
  // (Canvas can't render Material Icons font, so we use geometric placeholders)
  const SHAPES = ['circle', 'triangle', 'square', 'diamond', 'star', 'ring'];

  let particles = [];
  let orbs = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    initParticles();
    initOrbs();
  }

  function initParticles() {
    particles = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: 0.3 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.12 - Math.random() * 0.28,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      size: 6 + Math.random() * 14,
      shape: SHAPES[i % SHAPES.length],
      opacity: 0.08 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      wobble: 0.3 + Math.random() * 0.8,
      color: Math.random() < 0.4 ? 'fire' : Math.random() < 0.6 ? 'cosmic' : 'navy',
    }));
  }

  function initOrbs() {
    orbs = Array.from({ length: 5 }, () => ({
      x: 0.35 * W + Math.random() * 0.65 * W,
      y: Math.random() * H,
      r: 80 + Math.random() * 160,
      phase: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.005,
      type: Math.random() < 0.5 ? 'fire' : 'cosmic',
    }));
  }

  function drawShape(ctx, shape, size) {
    switch(shape) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, size, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'ring':
        ctx.beginPath();
        ctx.arc(0, 0, size, 0, Math.PI * 2);
        ctx.lineWidth = size * 0.25;
        ctx.stroke();
        break;
      case 'square':
        ctx.fillRect(-size, -size, size * 2, size * 2);
        break;
      case 'diamond':
        ctx.beginPath();
        ctx.moveTo(0, -size * 1.2);
        ctx.lineTo(size * 0.8, 0);
        ctx.lineTo(0, size * 1.2);
        ctx.lineTo(-size * 0.8, 0);
        ctx.closePath();
        ctx.fill();
        break;
      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.87, size * 0.5);
        ctx.lineTo(-size * 0.87, size * 0.5);
        ctx.closePath();
        ctx.fill();
        break;
      case 'star':
        ctx.beginPath();
        for(let i = 0; i < 5; i++) {
          const outer = { x: Math.cos((i * 72 - 90) * Math.PI/180) * size, y: Math.sin((i * 72 - 90) * Math.PI/180) * size };
          const inner = { x: Math.cos(((i * 72 + 36) - 90) * Math.PI/180) * size * 0.42, y: Math.sin(((i * 72 + 36) - 90) * Math.PI/180) * size * 0.42 };
          if(i === 0) ctx.moveTo(outer.x, outer.y); else ctx.lineTo(outer.x, outer.y);
          ctx.lineTo(inner.x, inner.y);
        }
        ctx.closePath();
        ctx.fill();
        break;
    }
  }

  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.01;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    // Orbs
    orbs.forEach(o => {
      const ox = o.x + Math.sin(t * o.speed * 60 + o.phase) * 50;
      const oy = o.y + Math.cos(t * o.speed * 40 + o.phase) * 30;
      const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
      if (o.type === 'fire') {
        grad.addColorStop(0, isDark ? 'rgba(255,119,4,0.13)' : 'rgba(255,119,4,0.07)');
      } else {
        grad.addColorStop(0, isDark ? 'rgba(24,135,199,0.15)' : 'rgba(24,135,199,0.07)');
      }
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(ox, oy, o.r, 0, Math.PI * 2); ctx.fill();
    });

    // Grid dots
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(18,21,76,0.05)';
    const gridX0 = W * 0.4;
    for (let gx = gridX0; gx < W + 38; gx += 38) {
      for (let gy = 0; gy < H + 38; gy += 38) {
        const dist = Math.hypot(mouse.x - gx, mouse.y - gy);
        const r = dist < 100 ? 2.0 + (1 - dist/100)*1.8 : 1.6;
        ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Particles
    const mx = (mouse.x / W - 0.5) * 2;
    const my = (mouse.y / H - 0.5) * 2;

    particles.forEach(p => {
      p.x += p.vx + Math.sin(t * 0.4 + p.phase) * p.wobble * 0.25;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.phase += 0.008;

      const px = p.x + mx * p.z * 16;
      const py = p.y + my * p.z * 9;

      if (p.y < -40) { p.y = H + 20; p.x = Math.random() * W; }
      if (px < -40)   p.x = W + 20;
      if (px > W + 40) p.x = -20;
      if (px < W * 0.36 && p.z < 0.65) return;

      const edgeFade = Math.min(1, (py / H) * 5, ((H - py) / H) * 5);

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity * edgeFade * p.z;

      const colorMap = {
        fire:   isDark ? 'rgba(255,119,4,0.9)'  : 'rgba(255,119,4,0.7)',
        cosmic: isDark ? 'rgba(24,135,199,0.9)' : 'rgba(24,135,199,0.7)',
        navy:   isDark ? 'rgba(255,255,255,0.5)': 'rgba(18,21,76,0.5)',
      };

      ctx.fillStyle   = colorMap[p.color];
      ctx.strokeStyle = colorMap[p.color];

      drawShape(ctx, p.shape, p.size * p.z);
      ctx.restore();
    });

    // Decorative circles right side
    const cx = W * 0.73, cy = H * 0.5;
    const ringR = Math.min(W, H) * 0.2;
    const a = isDark ? 0.08 : 0.05;
    ctx.beginPath(); ctx.arc(cx + mx*10, cy + my*6, ringR, 0, Math.PI*2);
    ctx.strokeStyle = `rgba(255,119,4,${a})`; ctx.lineWidth = 1.5; ctx.setLineDash([]); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + mx*6, cy + my*4, ringR*1.45, 0, Math.PI*2);
    ctx.strokeStyle = `rgba(24,135,199,${a*0.6})`; ctx.lineWidth = 1; ctx.setLineDash([5,12]); ctx.stroke();
    ctx.setLineDash([]);

    raf = requestAnimationFrame(draw);
  }

  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else draw(); });

  resize();
  draw();
})();
