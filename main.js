// =============================================
//  SECRET CAKE — Shared JS (nav, cursor, utils)
// =============================================

// ── Custom Cursor ──
const initCursor = () => {
  const cursor = document.getElementById('cursor');
  const follow = document.getElementById('cursor-follow');
  if (!cursor || !follow) return;

  document.addEventListener('mousemove', e => {
    cursor.style.left  = e.clientX + 'px';
    cursor.style.top   = e.clientY + 'px';
    follow.style.left  = e.clientX + 'px';
    follow.style.top   = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .shop-card, .featured-card, .product-order-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
};

// ── Navbar scroll effect ──
const initNavbar = () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mark active link
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
};

// ── Scroll reveal ──
const initReveal = () => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
};

// ── Floating particles ──
const initParticles = () => {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${2+Math.random()*4}px;
      height:${2+Math.random()*4}px;
      animation-duration:${8+Math.random()*12}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
};

// ── Logo injection ──
const injectLogo = () => {
  if (typeof IMG === 'undefined') return;
  document.querySelectorAll('[data-logo]').forEach(el => {
    el.src = IMG.logo;
  });
};

// ── Init all on DOMContentLoaded ──
document.addEventListener('DOMContentLoaded', () => {
  injectLogo();
  initCursor();
  initNavbar();
  initReveal();
  initParticles();
  if (typeof Cart !== 'undefined') Cart.init();
});
