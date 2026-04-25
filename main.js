/* ═══════════════════════════════════════════════
   jmComputers – Shared JavaScript
   ═══════════════════════════════════════════════ */

const SERVICES = [
  {
    title: 'Instalacija operativnih sistema',
    desc: 'Windows, Linux, drajveri, Office',
    href: 'os-instalacija.html',
    color: '#2979ff',
    bg: 'rgba(41,121,255,.12)'
  },
  {
    title: 'Sklapanje računara po meri',
    desc: 'Gaming, radne stanice, konfiguracija',
    href: 'sklapanje.html',
    color: '#00e5cc',
    bg: 'rgba(0,191,165,.12)'
  },
  {
    title: 'Izrada veb sajtova i desktop aplikacija',
    desc: 'Veb sajtovi, desktop aplikacije',
    href: 'web-razvoj.html',
    color: '#b84dff',
    bg: 'rgba(184,77,255,.12)'
  }
];

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sticky nav shadow ── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* ── Burger menu ── */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger?.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    if (open) {
      mobileMenu.classList.add('open');
    } else {
      mobileMenu.classList.remove('open');
    }
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (burger && mobileMenu && !burger.contains(e.target) && !mobileMenu.contains(e.target)) {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });

  /* ── Contact modal ── */
  const contactModal = document.getElementById('contactModal');
  const openContactBtns = document.querySelectorAll('[data-open-contact]');
  const closeContactBtn = document.getElementById('closeContact');

  openContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      contactModal?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  closeContactBtn?.addEventListener('click', () => {
    contactModal?.classList.remove('open');
    document.body.style.overflow = '';
  });
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      contactModal?.classList.remove('open');
      document.body.style.overflow = '';
      searchOverlay?.classList.remove('visible');
      searchInput?.classList.remove('open');
    }
  });

  /* ── Mobile contact ── */
  const mobContact = document.getElementById('mobContact');
  mobContact?.addEventListener('click', (e) => {
    e.preventDefault();
    mobileMenu?.classList.remove('open');
    burger?.classList.remove('open');
    contactModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  /* ── Search ── */
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchResults = document.getElementById('searchResults');

  searchBtn?.addEventListener('click', () => {
    const isOpen = searchInput?.classList.toggle('open');
    if (isOpen) {
      setTimeout(() => searchInput?.focus(), 100);
      renderSearch('');
      searchOverlay?.classList.add('visible');
    } else {
      searchOverlay?.classList.remove('visible');
    }
  });

  searchInput?.addEventListener('input', (e) => {
    renderSearch(e.target.value);
  });

  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('visible');
      searchInput?.classList.remove('open');
      if (searchInput) searchInput.value = '';
    }
  });

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.toLowerCase().trim();
    const filtered = q
      ? SERVICES.filter(s =>
          s.title.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q)
        )
      : SERVICES;

    if (filtered.length === 0) {
      searchResults.innerHTML = `<p class="search-empty">Nema rezultata za "${query}"</p>`;
      return;
    }
    searchResults.innerHTML = filtered.map(s => `
      <a class="search-result-item" href="${s.href}">
        <div class="search-result-icon" style="background:${s.bg};border:1px solid ${s.color}33;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <div>
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      </a>
    `).join('');
  }

  /* ── Animate cards on scroll ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 80}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .feature-card, .review-card, .stat-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
  // add .visible style
  const style = document.createElement('style');
  style.textContent = `.visible { opacity:1 !important; transform:translateY(0) !important; }`;
  document.head.appendChild(style);

});
