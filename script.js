/* ============================================================
   DAVIDO PORTFOLIO — script.js
   ============================================================ */

/* ── Scroll-spy nav ─────────────────────────────────────────── */
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile menu ────────────────────────────────────────────── */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  menuToggle.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.mobile-menu a').forEach(a =>
  a.addEventListener('click', closeMobile)
);

/* ── Scroll reveal ──────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // Stagger siblings inside the same parent
      const siblings = [...e.target.parentElement.querySelectorAll('.reveal:not(.show)')];
      const idx = siblings.indexOf(e.target);
      setTimeout(() => {
        e.target.classList.add('show');
        revealObs.unobserve(e.target);
      }, idx * 80);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));

/* ── Lightbox ───────────────────────────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbClose   = document.getElementById('lbClose');

function openLightbox(el) {
  const img = el.querySelector('img');
  if (!img) return;
  lbImg.src = img.src;
  lbImg.alt = img.alt || '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lbImg.src = '';
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Attach lightbox to all clickable items
document.querySelectorAll('.g-item, .ig-item, .tl-img, .cert-card, .about-img-wrap').forEach(el => {
  el.addEventListener('click', () => openLightbox(el));
});

/* ── Parallax on hero image ─────────────────────────────────── */
const heroImg = document.querySelector('.hero-img-frame img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `translateY(${scrolled * 0.12}px)`;
    }
  }, { passive: true });
}

/* ── Backdrop name ticker effect ────────────────────────────── */
const backdrop = document.querySelector('.hero-backdrop-name');
if (backdrop) {
  // Subtle parallax on backdrop
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      backdrop.style.transform = `translateY(${y * 0.06}px)`;
    }
  }, { passive: true });
}

/* ── Count-up animation on stat numbers ─────────────────────── */
function countUp(el, target, suffix = '') {
  const duration = 1400;
  const start = performance.now();
  const update = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      countUp(el, target, suffix);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => statsObserver.observe(el));

/* ── Hover tilt on album cards ──────────────────────────────── */
document.querySelectorAll('.album-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `
      translateY(-6px)
      rotateX(${-y * 4}deg)
      rotateY(${x * 4}deg)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Active nav link highlight ──────────────────────────────── */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + e.target.id) {
          a.style.color = 'var(--coffee)';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObs.observe(s));

/* ── Smooth scroll for anchor links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
