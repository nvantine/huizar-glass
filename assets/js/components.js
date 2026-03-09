// ============================================================
// NAV
// ============================================================
const NAV_HTML = `
<nav>
  <a class="logo" href="../index.html">
    <img src="../assets/icons/huizar-logo.svg" alt="Huizar Glass Solutions"/>
  </a>

  <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu">
    <span></span>
    <span></span>
    <span></span>
  </button>

  <ul class="nav-links" id="nav-links">
    <li><a href="mirrors.html">Mirrors</a></li>
    <li><a href="shower-doors.html">Showers</a></li>
    <li><a href="railing-systems.html">Railings</a></li>
    <li><a href="windows.html">Windows</a></li>
    <li><a href="exterior-doors.html">Doors</a></li>
    <li><a href="commercial.html">Commercial</a></li>
  </ul>

  <a class="phone" href="tel:+19563953235">(956) 395-3235</a>
</nav>`;

// ============================================================
// FOOTER
// ============================================================
const FOOTER_HTML = `
<section id="contact">
  <div class="section-label">Get In Touch</div>
  <h2 class="section-title serif">Contact Us</h2>
  <div class="contact-grid">
    <div class="contact-item">
      <div class="icon">📍</div>
      <a href="https://maps.app.goo.gl/fep6V1XGyn3QUb2K9" target="_blank">901 Travis St Ste #2<br>Mission, TX</a>
    </div>
    <div class="contact-item">
      <div class="icon">📞</div>
      <a href="tel:+19563953235">+1 (956) 395-3235</a>
    </div>
    <div class="contact-item">
      <div class="icon">✉️</div>
      <a href="mailto:huizarglass@gmail.com">huizarglass@gmail.com</a>
    </div>
  </div>
</section>
<footer id="main-footer">
  <p>© 2026 Huizar Glass Solutions · All Rights Reserved</p>
</footer>`;

// ============================================================
// INJECT INTO PAGE
// ============================================================
const navEl = document.getElementById('nav-placeholder');
if (navEl) navEl.innerHTML = NAV_HTML;

const footerEl = document.getElementById('footer-placeholder');
if (footerEl) footerEl.innerHTML = FOOTER_HTML;

// ============================================================
// ACTIVE NAV LINK
// highlight the link that matches the current page
// ============================================================
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// ============================================================
// HAMBURGER MENU
// ============================================================
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

// open / close on hamburger click
toggle.addEventListener('click', function () {
  toggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// close when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// close when clicking anywhere outside the nav
document.addEventListener('click', function (e) {
  if (!e.target.closest('nav')) {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ============================================================
// FOOTER FADE-IN
// Uses IntersectionObserver — fades in smoothly when scrolled
// into view instead of jumping up after Isotope re-layouts
// ============================================================
const footerPlaceholder = document.getElementById('footer-placeholder');

// start invisible and slightly below its final position
footerPlaceholder.style.opacity = '0';
footerPlaceholder.style.transform = 'translateY(32px)';
footerPlaceholder.style.transition = 'opacity 0.7s ease, transform 0.7s ease';

const footerObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // small delay so it doesn't fire before Isotope finishes layout
      setTimeout(() => {
        footerPlaceholder.style.opacity = '1';
        footerPlaceholder.style.transform = 'translateY(0)';
      }, 200);
      footerObserver.unobserve(footerPlaceholder); // only animate once
    }
  });
}, {
  threshold: 0.05  // triggers when just 5% of footer is visible
});

footerObserver.observe(footerPlaceholder);