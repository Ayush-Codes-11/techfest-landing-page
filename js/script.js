/**
 * TECHFEST IIT BOMBAY — 30th Edition
 * Theme : Cybernetic Awakening
 * File  : js/script.js
 * Desc  : All DOM interactions — hamburger menu, scroll reveal,
 *         navbar scroll effect, animated counters, cursor trail,
 *         bento card 3-D tilt, artist card tilt.
 */

/* ================================================================
   HAMBURGER MENU
================================================================ */
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu   = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburgerBtn.classList.toggle('open');
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when any link inside is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ================================================================
   SCROLL REVEAL
   Watches .reveal elements and adds .visible when they enter viewport
================================================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ================================================================
   NAVBAR — SCROLL BACKGROUND DARKEN
================================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener(
  'scroll',
  () => {
    navbar.style.background =
      window.scrollY > 60
        ? 'rgba(4,6,10,0.96)'
        : 'rgba(4,6,10,0.82)';
  },
  { passive: true }
);

/* ================================================================
   ANIMATED COUNTER — hero stats
================================================================ */
/**
 * Animates a number from 0 → target over ~1.8 s with ease-out cubic.
 * @param {HTMLElement} el     - Element whose textContent will be updated
 * @param {number}      target - Final numeric value
 * @param {string}      suffix - Suffix string appended after number (e.g. '+')
 */
function animateCounter(el, target, suffix = '') {
  let startTime = null;
  const duration = 1800;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

// Observe the first hero stat and fire all counters together
const heroStatNums = document.querySelectorAll('.hero-stat-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Index 0 → footfall,  1 → events,  2 → days,  3 → edition (static)
        const configs = [
          { target: 180, suffix: 'K+' },
          { target: 300, suffix: '+' },
          { target: 3,   suffix: '' },
        ];
        heroStatNums.forEach((el, i) => {
          if (configs[i]) {
            animateCounter(el, configs[i].target, configs[i].suffix);
          }
        });
        counterObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

if (heroStatNums.length) counterObserver.observe(heroStatNums[0]);

/* ================================================================
   CURSOR GLOW TRAIL
   Subtle radial glow that follows the mouse cursor
================================================================ */
const trail = document.createElement('div');
trail.setAttribute('aria-hidden', 'true');
Object.assign(trail.style, {
  position:     'fixed',
  width:        '300px',
  height:       '300px',
  borderRadius: '50%',
  background:   'radial-gradient(circle, rgba(0,229,255,0.04), transparent 70%)',
  pointerEvents:'none',
  zIndex:       '1',
  transform:    'translate(-50%, -50%)',
  transition:   'left 0.12s ease, top 0.12s ease',
  willChange:   'left, top',
});
document.body.appendChild(trail);

document.addEventListener(
  'mousemove',
  (e) => {
    trail.style.left = `${e.clientX}px`;
    trail.style.top  = `${e.clientY}px`;
  },
  { passive: true }
);

/* ================================================================
   BENTO CARD — 3-D TILT ON HOVER
================================================================ */
document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform =
      `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ================================================================
   ARTIST CARD — 3-D TILT ON HOVER
================================================================ */
document.querySelectorAll('.artist-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform =
      `translateY(-6px) skewY(-1deg) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ================================================================
   MARQUEE — PAUSE ON KEYBOARD FOCUS (accessibility)
================================================================ */
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('focusin',  () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('focusout', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}
