/* =========================================================
   MAIN.JS — Shared interactive behaviour for all pages
   ========================================================= */

// ── Loading screen ────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 1000);
});

// ── Theme ─────────────────────────────────────────────────
const body        = document.body;
const themeBtn    = document.getElementById('theme-toggle');
const savedTheme  = localStorage.getItem('sb-theme') || 'dark';
body.setAttribute('data-theme', savedTheme);
syncThemeIcon();

themeBtn?.addEventListener('click', () => {
  const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  localStorage.setItem('sb-theme', next);
  syncThemeIcon();
});

function syncThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = body.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label',
    body.getAttribute('data-theme') === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

// ── Navbar scroll ─────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const scrollTop = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar   ?.classList.toggle('scrolled', y > 24);
  scrollTop?.classList.toggle('visible',  y > 320);
});

// ── Scroll to top ─────────────────────────────────────────
scrollTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Mobile hamburger ──────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger?.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
});

// Close mobile menu when a link is tapped
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (
    mobileMenu?.classList.contains('open') &&
    !mobileMenu.contains(e.target) &&
    !hamburger?.contains(e.target)
  ) {
    hamburger?.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  }
});

// ── Active nav link ───────────────────────────────────────
const currentFile = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  if (a.getAttribute('href') === currentFile) a.classList.add('active');
});

// ── Scroll-reveal (Intersection Observer) ─────────────────
const revealObserver = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Typing effect (home page only) ───────────────────────
const typingEl = document.getElementById('typing-text');
if (typingEl) {
  const words   = ['BCA Final Year Student', 'AI / ML Enthusiast', 'Python Developer', 'IoT Systems Builder'];
  let wi = 0, ci = 0, del = false;

  (function type() {
    const word = words[wi];
    typingEl.textContent = del ? word.slice(0, ci--) : word.slice(0, ci++);

    let wait = del ? 55 : 95;
    if (!del && ci === word.length + 1) { wait = 2000; del = true; }
    else if (del && ci < 0)            { del = false; ci = 0; wi = (wi + 1) % words.length; wait = 450; }

    setTimeout(type, wait);
  })();
}

// ── Project filter (projects page) ────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.proj-card').forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? 'flex' : 'none';
      if (show) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = ''; }
    });
  });
});

// ── Contact form validation ───────────────────────────────
const form = document.getElementById('contact-form');
if (form) {
  const rules = [
    { id: 'c-name',    test: v => v.trim().length >= 2,                    msg: 'Please enter your name (at least 2 characters).' },
    { id: 'c-email',   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),  msg: 'Please enter a valid email address.' },
    { id: 'c-subject', test: v => v.trim().length >= 3,                    msg: 'Subject must be at least 3 characters.' },
    { id: 'c-message', test: v => v.trim().length >= 10,                   msg: 'Message must be at least 10 characters.' },
  ];

  // Live clear-error on input
  rules.forEach(({ id }) => {
    document.getElementById(id)?.addEventListener('input', function () {
      this.closest('.form-grp')?.classList.remove('err');
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    rules.forEach(({ id, test, msg }) => {
      const input = document.getElementById(id);
      const grp   = input?.closest('.form-grp');
      const errEl = grp?.querySelector('.form-err');

      if (!test(input?.value || '')) {
        grp?.classList.add('err');
        grp?.classList.remove('ok');
        if (errEl) errEl.textContent = msg;
        valid = false;
      } else {
        grp?.classList.remove('err');
        grp?.classList.add('ok');
      }
    });

    if (valid) {
      const ok = document.getElementById('form-ok');
      ok?.classList.add('show');
      form.reset();
      form.querySelectorAll('.form-grp').forEach(g => g.classList.remove('ok', 'err'));
      setTimeout(() => ok?.classList.remove('show'), 5000);
    }
  });
}

// ── Smooth page-transition fade ──────────────────────────
document.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') ||
      href.startsWith('mailto') || href.startsWith('tel')) return;

  a.addEventListener('click', e => {
    e.preventDefault();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.25s ease';
    setTimeout(() => { window.location.href = href; }, 260);
  });
});

// Fade in on load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.35s ease';
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});
