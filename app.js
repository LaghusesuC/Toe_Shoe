/* ============================================================
   TOE SHOES — Premium Footwear Brand
   Complete JavaScript — Interactions, Animations & Behaviour
   ============================================================ */

'use strict';

/* ── DOM Ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileNav();
  initScrollReveal();
  initFAQ();
  initActiveNavLinks();
  initHeroParallax();
  initCounters();
  initSmoothScroll();
  initPageLoader();
});

/* ══════════════════════════════════════════
   PAGE LOADER
════════════════════════════════════════════ */
function initPageLoader() {
  // Subtle page entrance
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
}

/* ══════════════════════════════════════════
   NAVBAR — Scroll Behaviour
════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentScroll = window.scrollY;
        if (currentScroll > 20) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════
   MOBILE NAVIGATION
════════════════════════════════════════════ */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  let isOpen = false;

  const openNav = () => {
    isOpen = true;
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  };

  const closeNav = () => {
    isOpen = false;
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    isOpen ? closeNav() : openNav();
  });

  // Close when a link is clicked
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Close on ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) closeNav();
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (isOpen && !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      closeNav();
    }
  });
}

/* ══════════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
════════════════════════════════════════════ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children if they're siblings
          const siblings = [...entry.target.parentElement.children].filter(
            el => el.classList.contains('reveal') ||
                  el.classList.contains('reveal-left') ||
                  el.classList.contains('reveal-right')
          );
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════
   FAQ ACCORDION
════════════════════════════════════════════ */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('open');
        const q = fi.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');

        // Smooth scroll to keep item in view
        setTimeout(() => {
          item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  });
}

/* ══════════════════════════════════════════
   ACTIVE NAV LINK — Scroll Spy
════════════════════════════════════════════ */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      threshold: 0.35,
      rootMargin: '-60px 0px -60px 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
}

/* ══════════════════════════════════════════
   HERO PARALLAX (subtle)
════════════════════════════════════════════ */
function initHeroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  // Only run on desktop / non-touch
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.25;
        heroBg.style.transform = `scale(1.05) translateY(${rate}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════
   ANIMATED STAT COUNTERS
════════════════════════════════════════════ */
function initCounters() {
  const statEls = document.querySelectorAll('.stat-box strong');
  if (!statEls.length) return;

  const animated = new Set();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated.has(entry.target)) {
          animated.add(entry.target);
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statEls.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const text = el.textContent.trim();
  const match = text.match(/^(\d+)([^\d]*)$/);
  if (!match) return;

  const target = parseInt(match[1], 10);
  const suffix = match[2] || '';
  const duration = 1500;
  const startTime = performance.now();

  const tick = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

/* ══════════════════════════════════════════
   SMOOTH SCROLL for anchor links
════════════════════════════════════════════ */
function initSmoothScroll() {
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════
   COLLECTION CARD — Touch hover fallback
════════════════════════════════════════════ */
document.querySelectorAll('.coll-card').forEach(card => {
  card.addEventListener('touchstart', () => {
    card.classList.toggle('touched');
  }, { passive: true });
});

/* ══════════════════════════════════════════
   INSTAGRAM ITEMS — click to open
════════════════════════════════════════════ */
document.querySelectorAll('.insta-item').forEach(item => {
  item.addEventListener('click', () => {
    window.open('https://www.instagram.com/toeshoes_cbe/', '_blank', 'noopener,noreferrer');
  });
});

/* ══════════════════════════════════════════
   FLOATING CARD — micro interaction
════════════════════════════════════════════ */
const floatCard = document.querySelector('.hero-float-card');
if (floatCard) {
  floatCard.addEventListener('mouseenter', () => {
    floatCard.style.animationPlayState = 'paused';
  });
  floatCard.addEventListener('mouseleave', () => {
    floatCard.style.animationPlayState = 'running';
  });
}

/* ══════════════════════════════════════════
   TESTIMONIALS TRACK — pause on hover (set in CSS)
   Extra: reset animation on visibility change
════════════════════════════════════════════ */
const testiTrack = document.querySelector('.testimonials-track');
if (testiTrack) {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      testiTrack.style.animationPlayState = 'paused';
    } else {
      testiTrack.style.animationPlayState = 'running';
    }
  });
}

/* ══════════════════════════════════════════
   ANNOUNCEMENT BAR — pause marquee on hover
════════════════════════════════════════════ */
const marquee = document.querySelector('.marquee-track');
if (marquee) {
  marquee.parentElement.addEventListener('mouseenter', () => {
    marquee.style.animationPlayState = 'paused';
  });
  marquee.parentElement.addEventListener('mouseleave', () => {
    marquee.style.animationPlayState = 'running';
  });
}

/* ══════════════════════════════════════════
   PERFORMANCE: Lazy-load images via native API
   (already using loading="lazy" in HTML as fallback)
════════════════════════════════════════════ */
if ('loading' in HTMLImageElement.prototype) {
  // Native lazy loading supported — nothing extra needed
} else {
  // Polyfill for older browsers
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        imgObserver.unobserve(img);
      }
    });
  });
  images.forEach(img => imgObserver.observe(img));
}

/* ══════════════════════════════════════════
   USP STRIP — stagger animate on load
════════════════════════════════════════════ */
window.addEventListener('load', () => {
  const uspItems = document.querySelectorAll('.usp-item');
  uspItems.forEach((item, i) => {
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'none';
    }, 200 + i * 80);
  });
});

/* ══════════════════════════════════════════
   BUTTON RIPPLE EFFECT
════════════════════════════════════════════ */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      width: 0;
      height: 0;
      background: rgba(255,255,255,0.3);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      animation: rippleEffect 0.6s linear;
      pointer-events: none;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes rippleEffect {
      to { width: 200px; height: 200px; opacity: 0; }
    }`;
    document.head.appendChild(style);

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
      style.remove();
    }, 700);
  });
});

/* ══════════════════════════════════════════
   COLLECTION CARDS — image fallback
════════════════════════════════════════════ */
document.querySelectorAll('.coll-card img').forEach(img => {
  img.addEventListener('error', function() {
    const placeholder = this.closest('.coll-card').querySelector('.coll-card-placeholder');
    if (placeholder) {
      this.style.display = 'none';
      placeholder.style.display = 'flex';
    } else {
      // Create a gradient placeholder
      this.style.display = 'none';
      const div = document.createElement('div');
      div.style.cssText = 'width:100%;height:100%;background:linear-gradient(135deg,#1a1a1a,#2c1810);display:flex;align-items:center;justify-content:center;font-size:3rem;';
      div.textContent = '👟';
      this.parentElement.insertBefore(div, this);
    }
  });
});

/* ══════════════════════════════════════════
   SCROLL TO TOP — keyboard shortcut (Home key)
════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Home' && !e.target.matches('input, textarea')) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* ══════════════════════════════════════════
   STORE HOURS — dynamic open/close indicator
════════════════════════════════════════════ */
(function showStoreStatus() {
  const now = new Date();
  // IST offset = UTC+5:30
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istTime = new Date(utc + (5.5 * 3600000));
  const hours = istTime.getHours();
  const minutes = istTime.getMinutes();
  const totalMins = hours * 60 + minutes;

  // Open: 0:00 to 22:00 (10 PM)
  const isOpen = totalMins < 22 * 60;

  const statusEls = document.querySelectorAll('.contact-card-value');
  statusEls.forEach(el => {
    if (el.innerHTML.includes('10:00 PM')) {
      const badge = document.createElement('span');
      badge.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: .75rem;
        font-weight: 700;
        padding: 3px 10px;
        border-radius: 999px;
        margin-left: 8px;
        background: ${isOpen ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)'};
        color: ${isOpen ? '#16a34a' : '#dc2626'};
        font-family: var(--font-display, Outfit, sans-serif);
      `;
      badge.innerHTML = `<span style="width:6px;height:6px;border-radius:50%;background:${isOpen ? '#22c55e' : '#ef4444'};display:inline-block;${isOpen ? 'animation:pulse 2s infinite' : ''}"></span>${isOpen ? 'Open Now' : 'Closed'}`;
      el.appendChild(badge);
    }
  });
})();

console.log('%c TOE SHOES 👟 ', 'background:#ff6b35;color:white;font-size:14px;font-weight:bold;padding:4px 12px;border-radius:4px;');
console.log('%c Coimbatore\'s Favourite Footwear Destination ', 'color:#ff6b35;font-size:11px;');
