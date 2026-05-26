/* ============================================
   JANHVI YADAV PORTFOLIO — ENHANCED JS
   ============================================ */

/* ===== LOADER ===== */
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
const loaderText = document.getElementById('loaderText');
const steps = ['Initializing...', 'Loading Assets...', 'Rendering UI...', 'Ready!'];
let prog = 0;
const loaderInterval = setInterval(() => {
  prog += Math.random() * 28 + 12;
  if (prog > 100) prog = 100;
  loaderFill.style.width = prog + '%';
  loaderText.textContent = steps[Math.min(Math.floor(prog / 26), 3)];
  if (prog === 100) {
    clearInterval(loaderInterval);
    setTimeout(() => loader.classList.add('hidden'), 400);
  }
}, 180);

/* ===== NOISE CANVAS ===== */
const noiseCanvas = document.getElementById('noiseCanvas');
const nctx = noiseCanvas.getContext('2d');
function resizeNoise() {
  noiseCanvas.width = window.innerWidth;
  noiseCanvas.height = window.innerHeight;
}
function drawNoise() {
  const w = noiseCanvas.width, h = noiseCanvas.height;
  const imgData = nctx.createImageData(w, h);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.random() * 255 | 0;
    data[i] = data[i+1] = data[i+2] = v; data[i+3] = 255;
  }
  nctx.putImageData(imgData, 0, 0);
}
resizeNoise(); drawNoise();
setInterval(drawNoise, 120);
window.addEventListener('resize', resizeNoise);

/* ===== HERO CANVAS (Particle Field) ===== */
const heroCanvas = document.getElementById('heroCanvas');
const hctx = heroCanvas.getContext('2d');
let particles = [];
function resizeHero() {
  heroCanvas.width = window.innerWidth;
  heroCanvas.height = window.innerHeight;
}
resizeHero();
window.addEventListener('resize', () => { resizeHero(); initParticles(); });

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor(window.innerWidth / 12), 90);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * heroCanvas.width,
      y: Math.random() * heroCanvas.height,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.15,
    });
  }
}
initParticles();

let heroMx = -9999, heroMy = -9999;
document.addEventListener('mousemove', e => { heroMx = e.clientX; heroMy = e.clientY; });

function animateParticles() {
  hctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
  const theme = document.documentElement.getAttribute('data-theme');
  const accent = theme === 'light' ? '91,77,224' : '124,106,247';
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = heroCanvas.width;
    if (p.x > heroCanvas.width) p.x = 0;
    if (p.y < 0) p.y = heroCanvas.height;
    if (p.y > heroCanvas.height) p.y = 0;
    // Mouse repulsion
    const dx = p.x - heroMx, dy = p.y - heroMy;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 100) {
      const force = (100 - dist) / 100 * 0.5;
      p.vx += (dx / dist) * force;
      p.vy += (dy / dist) * force;
    }
    p.vx *= 0.995; p.vy *= 0.995;
    hctx.beginPath();
    hctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    hctx.fillStyle = `rgba(${accent},${p.alpha})`;
    hctx.fill();
  });
  // Connect nearby
  particles.forEach((a, i) => {
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if (d < 100) {
        hctx.beginPath();
        hctx.strokeStyle = `rgba(${accent},${(1 - d/100) * 0.15})`;
        hctx.lineWidth = 0.5;
        hctx.moveTo(a.x, a.y); hctx.lineTo(b.x, b.y);
        hctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
const cursorTextEl = document.getElementById('cursorText');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});
function animateRing() {
  rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
  cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; cursorRing.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; cursorRing.style.opacity = '1'; });

// Cursor states
document.querySelectorAll('a, button, .pcard, .sp-card, .ach-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => {
    cursorRing.classList.remove('hovered');
    cursorTextEl.classList.remove('show');
  });
});
document.querySelectorAll('[data-cursor-text]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorTextEl.textContent = el.dataset.cursorText;
    cursorTextEl.classList.add('show');
  });
  el.addEventListener('mousemove', e => {
    cursorTextEl.style.left = e.clientX + 24 + 'px';
    cursorTextEl.style.top = e.clientY - 8 + 'px';
  });
  el.addEventListener('mouseleave', () => cursorTextEl.classList.remove('show'));
});

/* ===== MAGNETIC BUTTONS ===== */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.25;
    const dy = (e.clientY - cy) * 0.25;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ===== THEME TOGGLE ===== */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const saved = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', saved);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ===== PROGRESS BAR ===== */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / total * 100) + '%';
});

/* ===== NAVBAR ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===== TYPEWRITER ===== */
const roles = ['intelligent systems', 'AI-powered chatbots', 'full-stack web apps', 'ML security tools', 'beautiful interfaces'];
let ri = 0, ci = 0, deleting = false;
const roleEl = document.getElementById('roleText');
function type() {
  const cur = roles[ri];
  roleEl.textContent = deleting ? cur.slice(0, --ci) : cur.slice(0, ++ci);
  if (!deleting && ci === cur.length) { deleting = true; setTimeout(type, 1800); return; }
  if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, deleting ? 55 : 85);
}
setTimeout(type, 1400);

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.round(current);
  }, 16);
}

/* ===== SCROLL REVEAL ===== */
const srEls = document.querySelectorAll('.sr');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
srEls.forEach(el => revealObserver.observe(el));

/* Stagger children in grids */
const gridParents = document.querySelectorAll('.projects-grid, .ach-grid, .sp-grid');
gridParents.forEach(parent => {
  const children = parent.querySelectorAll('.pcard, .ach-card, .sp-card');
  children.forEach((child, i) => {
    child.style.transitionDelay = (i * 0.1) + 's';
  });
});

/* ===== STATS COUNTER (fires once on scroll into view) ===== */
const counters = document.querySelectorAll('.hstat-n');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ===== SKILL BAR ANIMATION ===== */
function animateBars(panel) {
  panel.querySelectorAll('.spc-fill, .acad-fill, .ach-mini-fill').forEach(bar => {
    const w = bar.dataset.w;
    setTimeout(() => { bar.style.width = w + '%'; }, 100);
  });
}
// Animate active tab immediately when visible
const skillSection = document.getElementById('skills');
const skillObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateBars(document.querySelector('.skill-panel.active'));
    skillObserver.disconnect();
  }
}, { threshold: 0.2 });
skillObserver.observe(skillSection);

// Animate ach bars
const achSection = document.getElementById('achievements');
const achObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.acad-fill, .ach-mini-fill').forEach(bar => {
      setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 300);
    });
    achObserver.disconnect();
  }
}, { threshold: 0.2 });
achObserver.observe(achSection);

/* ===== SKILL TABS ===== */
const tabs = document.querySelectorAll('.stab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.skill-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById('tab-' + tab.dataset.tab);
    panel.classList.add('active');
    animateBars(panel);
  });
});

/* ===== 3D TILT ON PROJECT CARDS ===== */
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ===== ACTIVE NAV HIGHLIGHT ===== */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--accent-2)';
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => navObserver.observe(s));

/* ===== BACK TO TOP ===== */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 600);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== CONTACT FORM ===== */
const form = document.getElementById('contactForm');
const cfFeedback = document.getElementById('cfFeedback');
const cfSubmit = document.getElementById('cfSubmit');
const cfLoader = document.getElementById('cfLoader');
const cfBtnText = cfSubmit.querySelector('.cf-btn-text');
const cfBtnArrow = cfSubmit.querySelector('.cf-btn-arrow');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg = document.getElementById('cfMsg').value.trim();
  if (!name || !email || !msg) {
    cfFeedback.textContent = '⚠ Please fill in all required fields.';
    cfFeedback.style.color = 'var(--error)'; return;
  }
  cfSubmit.disabled = true;
  cfBtnText.textContent = 'Sending';
  cfBtnArrow.style.display = 'none';
  cfLoader.classList.add('active');
  setTimeout(() => {
    cfFeedback.textContent = '✓ Message sent! I\'ll reply within 24 hours.';
    cfFeedback.style.color = 'var(--success)';
    form.reset();
    cfSubmit.disabled = false;
    cfBtnText.textContent = 'Send Message';
    cfBtnArrow.style.display = '';
    cfLoader.classList.remove('active');
    setTimeout(() => { cfFeedback.textContent = ''; }, 5000);
  }, 1600);
});

/* ===== SMOOTH HOVER PARALLAX on About Card ===== */
const avCard = document.querySelector('.av-card');
if (avCard) {
  const avWrapper = avCard.closest('.av-wrapper') || avCard.parentElement;
  avWrapper.addEventListener('mousemove', e => {
    const rect = avWrapper.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    avCard.style.transform = `perspective(600px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`;
  });
  avWrapper.addEventListener('mouseleave', () => { avCard.style.transform = ''; });
}
