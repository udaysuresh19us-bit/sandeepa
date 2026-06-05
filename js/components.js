/* =========================================================
   COMPONENTS.JS — Injects shared UI: loading, navbar, footer
   ========================================================= */

const NAV_LINKS = [
  { href:'index.html',          label:'Home' },
  { href:'about.html',          label:'About' },
  { href:'projects.html',       label:'Projects' },
  { href:'education.html',      label:'Education' },
  { href:'certifications.html', label:'Certifications' },
  { href:'resume.html',         label:'Resume' },
  { href:'contact.html',        label:'Contact' },
];

// ── Helpers ──────────────────────────────────────────────
function iconGitHub(size=16){
  return `<svg width="${size}" height="${size}" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.387.6.113.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.562 21.8 24 17.303 24 12 24 5.373 18.627 0 12 0z"/>
  </svg>`;
}
function iconLinkedIn(size=16){
  return `<svg width="${size}" height="${size}" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>`;
}
function iconMail(size=16){
  return `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`;
}

// ── Navbar ────────────────────────────────────────────────
function buildNavbar(){
  const linksHTML = NAV_LINKS.map(l =>
    `<li><a href="${l.href}">${l.label}</a></li>`
  ).join('');
  const mobileLinksHTML = NAV_LINKS.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join('');

  return `
<nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
  <a href="index.html" class="nav-logo" aria-label="Sandeep Beerlinga Home">SB</a>
  <ul class="nav-links" role="list">${linksHTML}</ul>
  <div class="nav-actions">
    <button class="theme-btn" id="theme-toggle" aria-label="Toggle light/dark mode" title="Toggle theme">🌙</button>
    <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="mobile-menu" id="mobile-menu" role="navigation" aria-label="Mobile navigation">
  ${mobileLinksHTML}
</div>`;
}

// ── Footer ────────────────────────────────────────────────
function buildFooter(){
  const colA = ['index.html:Home','about.html:About','projects.html:Projects','education.html:Education'];
  const colB = ['certifications.html:Certifications','resume.html:Resume','contact.html:Contact'];
  const makeLinks = arr => arr.map(s => {
    const [href,label] = s.split(':');
    return `<li><a href="${href}">${label}</a></li>`;
  }).join('');

  return `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="footer-brand-name">SB.</div>
        <p>Final-year BCA student passionate about AI/ML and IoT. Building smart solutions one line at a time.</p>
        <div class="footer-socials">
          <a href="https://github.com/beerlinga" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub" title="GitHub">${iconGitHub()}</a>
          <a href="https://linkedin.com/in/beerlinga" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn" title="LinkedIn">${iconLinkedIn()}</a>
          <a href="mailto:sandeep01@gmail.com" class="social-btn" aria-label="Email" title="Email">${iconMail()}</a>
        </div>
      </div>
      <nav class="footer-nav" aria-label="Footer navigation">
        <div class="footer-nav-col">
          <h5>Pages</h5>
          <ul>${makeLinks(colA)}</ul>
        </div>
        <div class="footer-nav-col">
          <h5>More</h5>
          <ul>${makeLinks(colB)}</ul>
        </div>
      </nav>
    </div>
    <div class="footer-bar">
      <p>© 2025 Sandeep Beerlinga. All rights reserved.</p>
      <p>Built with ❤️ &amp; Code</p>
    </div>
  </div>
</footer>`;
}

// ── Loading screen ─────────────────────────────────────────
function buildLoader(){
  return `
<div id="loading-screen" role="status" aria-label="Loading">
  <div class="loader">
    <div class="loader-logo">SB.</div>
    <div class="loader-bar"><div class="loader-progress"></div></div>
  </div>
</div>`;
}

// ── Background ─────────────────────────────────────────────
function buildBG(){
  return `
<div class="bg-ambient" aria-hidden="true">
  <div class="ambient-orb orb-1"></div>
  <div class="ambient-orb orb-2"></div>
  <div class="ambient-orb orb-3"></div>
</div>`;
}

// ── Inject all ─────────────────────────────────────────────
document.body.insertAdjacentHTML('afterbegin', buildLoader() + buildBG() + buildNavbar());
document.body.insertAdjacentHTML('beforeend',
  buildFooter() + '<button id="scroll-top" aria-label="Scroll to top" title="Back to top">↑</button>'
);
