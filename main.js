document.addEventListener('DOMContentLoaded', () => {
  // ── Make sure every page has a Highlights link ──
  const navL = document.querySelector('.nav-links');
  if (navL && !navL.querySelector('a[href$="highlights.html"]')) {
    const inPages = window.location.pathname.indexOf('/pages/') !== -1;
    const hl = document.createElement('a');
    hl.href = inPages ? 'highlights.html' : 'pages/highlights.html';
    hl.textContent = 'Highlights';
    const interests = navL.querySelector('a[href$="interests.html"]');
    if (interests) navL.insertBefore(hl, interests); else navL.appendChild(hl);
  }

  // ── Active nav link ──
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === page) a.classList.add('active');
  });

  // ── Hamburger ──
  const ham = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (ham) ham.addEventListener('click', () => navLinks.classList.toggle('open'));

  // ── Torch light / pure black mode ──
  try { if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark'); } catch (e) {}
  const torchBtn = document.getElementById('darkToggle');
  if (torchBtn) {
    torchBtn.innerHTML = '<svg viewBox="0 0 24 40" aria-hidden="true"><g class="torch-rays"><path d="M5 35L2 39M12 36V40M19 35L22 39"/></g><rect class="torch-body" x="8" y="2" width="8" height="16" rx="2"/><path class="torch-body" d="M7 18H17L21 30H3Z"/><ellipse class="torch-lens" cx="12" cy="31" rx="9" ry="2.6"/><circle cx="12" cy="10" r="2" fill="#FFC21A"/></svg>';
    torchBtn.setAttribute('aria-label', 'Switch torch light on or off (light / dark mode)');
    torchBtn.title = 'Torch';
    const playBeam = (toDark) => {
      if (!torchBtn.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = torchBtn.getBoundingClientRect();
      const x = Math.round(r.left + r.width / 2), y = Math.round(r.bottom - 6);
      const W = window.innerWidth, H = window.innerHeight;
      const beam = document.createElement('div');
      beam.style.cssText = 'position:fixed;inset:0;z-index:998;pointer-events:none;background:radial-gradient(ellipse 120% 120% at ' + x + 'px ' + y + 'px, rgba(255,240,180,0.95), rgba(255,214,90,0.55) 45%, rgba(255,194,26,0) 90%);';
      const tip = 'polygon(' + x + 'px ' + y + 'px,' + x + 'px ' + y + 'px,' + x + 'px ' + y + 'px)';
      const wide = 'polygon(' + x + 'px ' + y + 'px,' + Math.round(-W * 0.5) + 'px ' + Math.round(H * 1.2) + 'px,' + Math.round(W * 1.5) + 'px ' + Math.round(H * 1.2) + 'px)';
      document.body.appendChild(beam);
      const frames = toDark
        ? [{ clipPath: wide, opacity: 0.9 }, { clipPath: tip, opacity: 0 }]
        : [{ clipPath: tip, opacity: 1 }, { clipPath: wide, opacity: 0.85, offset: 0.55 }, { clipPath: wide, opacity: 0 }];
      const anim = beam.animate(frames, { duration: toDark ? 650 : 1000, easing: 'ease-out', fill: 'forwards' });
      anim.onfinish = () => beam.remove();
    };
    torchBtn.addEventListener('click', () => {
      const goDark = !document.body.classList.contains('dark');
      playBeam(goDark);
      document.body.classList.add('theme-fade');
      document.body.classList.toggle('dark', goDark);
      try { localStorage.setItem('theme', goDark ? 'dark' : 'light'); } catch (e) {}
      setTimeout(() => document.body.classList.remove('theme-fade'), 700);
    });
  }

  // ── Visitor counter ──
  // Uses localStorage to count unique visits per browser
  const counterEls = document.querySelectorAll('.visitor-count');
  if (counterEls.length > 0) {
    let count = parseInt(localStorage.getItem('visitorCount') || '0');
    const lastVisit = localStorage.getItem('lastVisit');
    const today = new Date().toDateString();
    if (lastVisit !== today) {
      count++;
      localStorage.setItem('visitorCount', count);
      localStorage.setItem('lastVisit', today);
    }
    // Add a base number so it doesn't start from 1
    const display = count + 120;
    counterEls.forEach(el => el.textContent = display);
  }
});
// Scroll reveal animation
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

document.addEventListener('DOMContentLoaded', () => {

  // 2. INTRO (homepage only, once per session)
  const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
  if (isHome && !sessionStorage.getItem('introSeen')) {
    sessionStorage.setItem('introSeen', '1');
    const intro = document.createElement('div');
    intro.id = 'ez-intro';
    intro.innerHTML = `<div class="ez-intro-inner"><img src="ek-logo.gif" class="ez-intro-logo" alt="EK"/><div class="ez-intro-role">EEE &nbsp;·&nbsp; NSU &nbsp;·&nbsp; Bangladesh</div><div class="ez-intro-loader"><div class="ez-intro-fill"></div></div></div><div class="ez-intro-sweep"></div>`;
    document.body.prepend(intro);
    document.body.style.overflow = 'hidden';
    setTimeout(() => intro.classList.add('ez-show'), 80);
    setTimeout(() => intro.classList.add('ez-sweep'), 2500);
    setTimeout(() => { intro.remove(); document.body.style.overflow = ''; }, 3100);
  }

  // 4. CIRCUIT BACKGROUND
  const hero = document.querySelector('.hero');
  if (hero) {
    const cbg = document.createElement('div');
    cbg.className = 'circuit-bg';
    cbg.innerHTML = `<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><g stroke="#FF5A1F" stroke-width="1" fill="none"><line x1="0" y1="80" x2="250" y2="80"/><line x1="250" y1="80" x2="250" y2="0"/><line x1="250" y1="80" x2="550" y2="80"/><line x1="550" y1="80" x2="550" y2="200"/><line x1="550" y1="200" x2="350" y2="200"/><line x1="350" y1="200" x2="350" y2="320"/><line x1="350" y1="320" x2="150" y2="320"/><line x1="150" y1="320" x2="150" y2="200"/><line x1="150" y1="200" x2="0" y2="200"/><line x1="550" y1="200" x2="750" y2="200"/><line x1="750" y1="200" x2="750" y2="80"/><line x1="750" y1="80" x2="900" y2="80"/><line x1="0" y1="400" x2="100" y2="400"/><line x1="100" y1="400" x2="100" y2="440"/><line x1="100" y1="440" x2="500" y2="440"/><line x1="500" y1="440" x2="500" y2="320"/><line x1="500" y1="320" x2="650" y2="320"/><line x1="650" y1="320" x2="650" y2="500"/><rect x="220" y="73" width="30" height="14" rx="2" fill="var(--bg)" stroke="#FF5A1F"/><rect x="520" y="73" width="30" height="14" rx="2" fill="var(--bg)" stroke="#FF5A1F"/><circle cx="250" cy="80" r="4" fill="#FF5A1F"/><circle cx="550" cy="80" r="4" fill="#FF5A1F"/><circle cx="350" cy="200" r="4" fill="#FFC21A"/><circle cx="550" cy="200" r="4" fill="#FF5A1F"/><circle cx="750" cy="200" r="4" fill="#0066FF"/><circle cx="100" cy="400" r="4" fill="#FF5A1F"/><circle cx="500" cy="320" r="4" fill="#FF5A1F"/><circle r="5" fill="#FF5A1F" stroke="none"><animateMotion dur="5s" repeatCount="indefinite" path="M0,80 L250,80 L250,0"/></circle><circle r="3.5" fill="#2563eb" stroke="none" opacity="0.8"><animateMotion dur="7s" repeatCount="indefinite" path="M0,400 L100,400 L100,440 L500,440 L500,320 L650,320 L650,500"/></circle></g></svg>`;
    hero.prepend(cbg);
    hero.style.position = 'relative';
  }

  // 5. KONAMI EASTER EGG
  const CODE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let ki = 0;
  document.addEventListener('keydown', e => {
    ki = e.key === CODE[ki] ? ki + 1 : 0;
    if (ki === CODE.length) { ki = 0; overclock(); }
  });
  function overclock() {
    if (document.getElementById('ez-overclock')) return;
    const box = document.createElement('div');
    box.id = 'ez-overclock';
    box.innerHTML = `<div class="ez-oc-inner"><span class="ez-oc-badge">⚡</span><div class="ez-oc-title">OVERCLOCKED</div><div class="ez-oc-sub">System frequency pushed beyond rated limits.<br>EEE Engineer mode: <span style="color:#FF5A1F">ACTIVATED</span></div><div class="ez-oc-grid"><div class="ez-oc-stat"><span class="ez-oc-key">CPU</span><span class="ez-oc-val" id="oc-cpu">999 MHz</span></div><div class="ez-oc-stat"><span class="ez-oc-key">VOLTAGE</span><span class="ez-oc-val">3.3V → 5V</span></div><div class="ez-oc-stat"><span class="ez-oc-key">TEMP</span><span class="ez-oc-val">🔥 CRITICAL</span></div><div class="ez-oc-stat"><span class="ez-oc-key">STATUS</span><span class="ez-oc-val" style="color:#16a34a">STABLE ✓</span></div></div><button class="ez-oc-btn">SHUTDOWN SYSTEM</button><div class="ez-oc-hint">↑↑↓↓←→←→BA — You found it.</div></div>`;
    document.body.appendChild(box);
    document.body.classList.add('overclocked');
    setTimeout(() => box.classList.add('ez-oc-show'), 10);
    const cpuEl = document.getElementById('oc-cpu');
    const g = setInterval(() => { if (cpuEl) cpuEl.textContent = (Math.floor(Math.random() * 400) + 800) + ' MHz'; }, 120);
    const close = () => { clearInterval(g); box.classList.remove('ez-oc-show'); document.body.classList.remove('overclocked'); setTimeout(() => box.remove(), 400); };
    box.querySelector('.ez-oc-btn').addEventListener('click', close);
    setTimeout(close, 9000);
  }

});

// ═══════════════════════════════════════════
// FEATURE: SCROLL PROGRESS BAR
// ═══════════════════════════════════════════
(function() {
  const bar = document.createElement('div');
  bar.id = 'scroll-bar';
  bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#FF5A1F,#FFC21A,#0066FF);z-index:99999;transition:width 0.1s;border-radius:0 2px 2px 0;box-shadow:0 0 8px rgba(255,90,31,0.6);';
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  });
})();

// ═══════════════════════════════════════════
// FEATURE: PARTICLE BACKGROUND
// ═══════════════════════════════════════════
(function() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.5;';
  hero.style.position = 'relative';
  hero.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const PARTICLE_COUNT = 55;
  const COLORS = ['255,90,31', '255,194,26', '0,102,255'];
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.35,
      c: COLORS[i % 3]
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.opacity})`;
      ctx.fill();

      // Connect nearby particles
      particles.slice(i + 1).forEach(q => {
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(255,90,31,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
})();

// ═══════════════════════════════════════════
// FEATURE: WAVE HERO TEXT ANIMATION
// ═══════════════════════════════════════════
(function() {
  const title = document.querySelector('.hero h1');
  if (!title) return;

  // Split each text node into spans
  title.childNodes.forEach(node => {
    if (node.nodeType === 3) { // text node
      const chars = node.textContent.split('');
      const frag = document.createDocumentFragment();
      chars.forEach((ch, i) => {
        const span = document.createElement('span');
        span.textContent = ch === ' ' ? '\u00a0' : ch;
        span.style.cssText = `display:inline-block;opacity:0;transform:translateY(20px);animation:waveIn 0.5s ease forwards;animation-delay:${i * 0.04}s;`;
        frag.appendChild(span);
      });
      node.parentNode.replaceChild(frag, node);
    }
  });
})();

// ═══════════════════════════════════════════
// FEATURE: FADE PAGE TRANSITIONS
(function() {
  const show = () => { document.body.style.opacity = '1'; };
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  // Fade in as soon as the page structure is ready (do not wait for big images)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
  window.addEventListener('load', show);
  // Back / Forward button: the browser may restore the page exactly as it was left (invisible)
  window.addEventListener('pageshow', show);
  window.addEventListener('visibilitychange', () => { if (!document.hidden) show(); });
  setTimeout(show, 1200);

  document.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('http') || a.hasAttribute('download')) return;
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0 || a.target === '_blank') return;
      e.preventDefault();
      document.body.style.opacity = '0';
      setTimeout(() => { window.location.href = href; }, 380);
      setTimeout(show, 1800);
    });
  });
})();
