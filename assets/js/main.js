/* ============================================
   SAFFRON & EMBER — Main JavaScript
   All interactive features & utilities
============================================ */

'use strict';

/* ── Theme (Dark/Light) ── */
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('se-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

function updateThemeIcon(t) {
  if (themeBtn) themeBtn.innerHTML = t === 'dark' ? '☀️' : '🌙';

  const logo = document.getElementById('logo-img');
  if (logo) {
    const prefix = window.location.pathname.includes('/pages/') ? '../' : '';
    logo.src = t === 'dark'
    ? `${prefix}assets/images/logo-dark.png`
    : `${prefix}assets/images/logo-light.png`;
  }
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('se-theme', t);
    updateThemeIcon(t);
    showToast(t === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
  });
}

/* ── Page Loader ── */
window.addEventListener('load', () => {
  const overlay = document.getElementById('loader');
  if (!overlay) return;
  setTimeout(() => {
    overlay.classList.add('hidden');
    setTimeout(() => overlay.remove(), 600);
  }, 900);
});

/* ── Sticky Navbar ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Read Progress Bar ── */
const progress = document.getElementById('read-progress');
window.addEventListener('scroll', () => {
  if (!progress) return;
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progress.style.width = Math.min(pct, 100) + '%';
});

/* ── Mobile Nav ── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const mobileClose = document.getElementById('mobile-close');
[hamburger, mobileClose].forEach(btn => {
  if (btn) btn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
});
document.querySelectorAll('#mobile-nav a').forEach(a => {
  a.addEventListener('click', () => {
    mobileNav?.classList.remove('open');
    hamburger?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Active Nav Link ── */
function setActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a, #mobile-nav a');
  let active = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) active = s.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${active}`);
  });
}
window.addEventListener('scroll', setActiveNav);
setActiveNav();

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── Back to Top ── */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop?.classList.toggle('visible', window.scrollY > 400);
});
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Toast System ── */
function showToast(msg, type = 'default', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', default: '🔔' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.default}</span>${msg}`;
  container.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ── Search Overlay ── */
const searchBtn  = document.getElementById('search-btn');
const searchClose = document.getElementById('search-close');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');

const searchData = [
  { img: 'assets/images/saffron-lamb-biryani.avif', name: 'Saffron Lamb Biryani', cat: 'Mains', price: '$32' },
  { img: 'assets/images/ember-smoked-dahl.png', name: 'Ember-Smoked Dahl', cat: 'Mains', price: '$18' },
  { img: 'assets/images/heritage-grain-salad.jpg', name: 'Heritage Grain Salad', cat: 'Starters', price: '$14' },
  { img: 'assets/images/spiced-seekh-kebab.webp', name: 'Spiced Seekh Kebab', cat: 'Starters', price: '$16' },
  { img: 'assets/images/rose-cardamom-panna-cotta.jpg', name: 'Rose Cardamom Panna Cotta', cat: 'Desserts', price: '$11' },
  { img: 'assets/images/kashmiri-chai.png', name: 'Kashmiri Chai', cat: 'Drinks', price: '$7' },
  { img: 'assets/images/slow-cooked-nihari.jpg', name: 'Slow-Cooked Nihari', cat: 'Mains', price: '$29' },
  { img: 'assets/images/coriander-falafel-bowl.webp', name: 'Coriander Falafel Bowl', cat: 'Vegan', price: '$17' },
];

if (searchBtn) searchBtn.addEventListener('click', () => {
  searchOverlay?.classList.add('open');
  searchInput?.focus();
});
[searchClose, searchOverlay].forEach(el => {
  el?.addEventListener('click', (e) => {
    if (e.target === el) { searchOverlay?.classList.remove('open'); searchInput.value = ''; renderSearch(''); }
  });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { searchOverlay?.classList.remove('open'); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); searchBtn?.click(); }
});
searchInput?.addEventListener('input', e => renderSearch(e.target.value));

function renderSearch(q) {
  const res = document.getElementById('search-results');
  if (!res) return;
  if (!q.trim()) { res.style.display = 'none'; return; }
  const results = searchData.filter(d =>
    d.name.toLowerCase().includes(q.toLowerCase()) ||
    d.cat.toLowerCase().includes(q.toLowerCase())
  );
  res.style.display = results.length ? 'block' : 'none';
  res.innerHTML = results.length ? results.map(r => `
    <div class="search-result-item" onclick="closeSearch()">
      <img src="${r.img}" alt="${r.name}" style="width:40px;height:40px;object-fit:cover;border-radius:6px;flex-shrink:0;">
      <div><h4>${highlight(r.name, q)}</h4><p>${r.cat} • ${r.price}</p></div>
    </div>`).join('') :
    `<div class="search-result-item"><p style="color:var(--text-sub)">No results for "${q}"</p></div>`;
}
function highlight(str, q) {
  const re = new RegExp(`(${q})`, 'gi');
  return str.replace(re, `<mark style="background:rgba(201,151,43,.25);border-radius:2px">$1</mark>`);
}
function closeSearch() {
  searchOverlay?.classList.remove('open');
  if (searchInput) searchInput.value = '';
  renderSearch('');
}

/* ── Menu Filter & Sort & Pagination ── */
const menuData = [
  { id:1,  img: 'assets/images/saffron-lamb-biryani.avif', name:'Saffron Lamb Biryani',      cat:'mains',    price:32, rating:5, badge:'Chef\'s Pick', tags:['spicy','chef'],  desc:'Slow-cooked on dum with whole spices & caramelised onion.' },
  { id:2,  img: 'assets/images/ember-smoked-dahl.png', name:'Ember-Smoked Dahl Makhani', cat:'mains',    price:18, rating:5, badge:'',             tags:['veg'],           desc:'Black lentils slow-cooked overnight in a clay pot.' },
  { id:3,  img: 'assets/images/heritage-grain-salad.jpg', name:'Heritage Grain Salad',       cat:'starters', price:14, rating:4, badge:'New',          tags:['veg','new'],     desc:'Ancient grains, pomegranate molasses & toasted seeds.' },
  { id:4,  img: 'assets/images/spiced-seekh-kebab.webp', name:'Spiced Seekh Kebab',          cat:'starters', price:16, rating:5, badge:'Popular',      tags:['spicy'],         desc:'Minced lamb with green chilli, ginger & coriander.' },
  { id:5,  img: 'assets/images/rose-cardamom-panna-cotta.jpg', name:'Rose Cardamom Panna Cotta',   cat:'desserts', price:11, rating:5, badge:'',             tags:['veg'],           desc:'Silky Italian cream with Kashmiri rose & green cardamom.' },
  { id:6,  img: 'assets/images/kashmiri-chai.png', name:'Kashmiri Chai',               cat:'drinks',   price:7,  rating:4, badge:'',             tags:['veg'],           desc:'Noon chai with almond & pistachios.' },
  { id:7,  img:'assets/images/slow-cooked-nihari.jpg',       name:'Slow-Cooked Nihari',          cat:'mains',    price:29, rating:5, badge:'Weekend Only', tags:['spicy','chef'],  desc:'Traditional bone marrow braise with sheermal flatbread.' },
  { id:8,  img:'assets/images/coriander-falafel-bowl.webp',   name:'Coriander Falafel Bowl',      cat:'vegan',    price:17, rating:4, badge:'Vegan',        tags:['veg'],           desc:'House-made falafel, labneh, pickled turnip & za\'atar oil.' },
  { id:9,  img:'assets/images/tandoor-lobster-tail.jpg',     name:'Tandoor Lobster Tail',        cat:'mains',    price:48, rating:5, badge:'Premium',      tags:['chef'],          desc:'Half lobster marinated in ajwain butter, carom leaf.' },
  { id:10, img:'assets/images/mango-lassi.webp',              name:'Mango Lassi',                 cat:'drinks',   price:8,  rating:4, badge:'',             tags:['veg'],           desc:'Alphonso mango, strained yoghurt & a pinch of cardamom.' },
  { id:11, img:'assets/images/saffron-shahi-tukda.jpg',      name:'Saffron Shahi Tukda',         cat:'desserts', price:10, rating:4, badge:'New',          tags:['veg','new'],     desc:'Fried brioche soaked in reduced milk & saffron syrup.' },
  { id:12, img:'assets/images/garlic-naan-selection.webp',    name:'Garlic Naan Selection',       cat:'starters', price:9,  rating:4, badge:'',             tags:['veg'],           desc:'Three varieties: classic, stuffed cheese, black garlic.' },
];

let currentFilter = 'all';
let currentSort   = 'default';
let currentPage   = 1;
const perPage     = 6;
let favorites     = JSON.parse(localStorage.getItem('se-favorites') || '[]');

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  // Filter
  let items = currentFilter === 'all' ? menuData : menuData.filter(i => i.cat === currentFilter);
  // Sort
  if (currentSort === 'price-asc')  items = [...items].sort((a,b) => a.price - b.price);
  if (currentSort === 'price-desc') items = [...items].sort((a,b) => b.price - a.price);
  if (currentSort === 'rating')     items = [...items].sort((a,b) => b.rating - a.rating);
  if (currentSort === 'name')       items = [...items].sort((a,b) => a.name.localeCompare(b.name));

  // Pagination
  const total = items.length;
  const pages = Math.ceil(total / perPage);
  if (currentPage > pages) currentPage = 1;
  const paged = items.slice((currentPage - 1) * perPage, currentPage * perPage);

  // Skeleton first
  grid.innerHTML = paged.map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton skeleton-line" style="width:60%"></div>
        <div class="skeleton skeleton-line" style="width:80%"></div>
        <div class="skeleton skeleton-line" style="width:40%"></div>
      </div>
    </div>`).join('');

  setTimeout(() => {
    grid.innerHTML = paged.map(item => `
      <article class="menu-card reveal" data-id="${item.id}">
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.parentElement.style.background='var(--card-bg)'">
          ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
          <button class="menu-card-fav ${favorites.includes(item.id) ? 'faved' : ''}"
                  onclick="toggleFav(${item.id}, this)" title="Favourite">
            ${favorites.includes(item.id) ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="menu-card-body">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <div class="menu-card-footer">
            <span class="menu-card-price">$${item.price}</span>
            <div class="menu-card-tags">
              ${item.tags.map(t => `<span class="tag tag-${t}">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      </article>`).join('');

    // Re-observe new elements
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    renderPagination(pages);
  }, 500);
}

function renderPagination(pages) {
  const pg = document.getElementById('menu-pagination');
  if (!pg || pages <= 1) { if (pg) pg.innerHTML = ''; return; }
  pg.innerHTML = `
    <button class="page-btn" onclick="goPage(${currentPage-1})" ${currentPage===1?'disabled':''}>‹</button>
    ${Array.from({length:pages},(_,i)=>`
      <button class="page-btn ${currentPage===i+1?'active':''}" onclick="goPage(${i+1})">${i+1}</button>`).join('')}
    <button class="page-btn" onclick="goPage(${currentPage+1})" ${currentPage===pages?'disabled':''}>›</button>`;
}

function goPage(p) {
  currentPage = p;
  renderMenu();
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleFav(id, btn) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    btn.innerHTML = '🤍';
    btn.classList.remove('faved');
    showToast('Removed from favourites', 'info');
  } else {
    favorites.push(id);
    btn.innerHTML = '❤️';
    btn.classList.add('faved');
    showToast('Added to favourites ❤️', 'success');
  }
  localStorage.setItem('se-favorites', JSON.stringify(favorites));
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    currentPage = 1;
    renderMenu();
  });
});

// Sort
const sortSelect = document.getElementById('menu-sort');
sortSelect?.addEventListener('change', e => {
  currentSort = e.target.value;
  renderMenu();
});

renderMenu();

/* ── Testimonial Carousel ── */
let testimonialIdx = 0;
const track = document.getElementById('testimonial-track');
const dots  = document.querySelectorAll('#testimonial-dots .carousel-dot');
const slides = track ? track.querySelectorAll('.testimonial-slide') : [];

function goTestimonial(n) {
  testimonialIdx = (n + slides.length) % slides.length;
  if (track) track.style.transform = `translateX(-${testimonialIdx * 100}%)`;
  dots.forEach((d,i) => d.classList.toggle('active', i === testimonialIdx));
}
document.getElementById('t-prev')?.addEventListener('click', () => goTestimonial(testimonialIdx - 1));
document.getElementById('t-next')?.addEventListener('click', () => goTestimonial(testimonialIdx + 1));
dots.forEach((d,i) => d.addEventListener('click', () => goTestimonial(i)));
setInterval(() => goTestimonial(testimonialIdx + 1), 5000);

/* ── Gallery Lightbox ── */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const label = item.querySelector('.gallery-overlay span')?.textContent || 'Gallery item';
    showToast(`🖼️ ${label}`, 'info', 2500);
  });
});

/* ── Accordion ── */
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.accordion-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ── Tabs ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

/* ── Reservation Form ── */
const resForm = document.getElementById('reservation-form');
resForm?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  resForm.querySelectorAll('[required]').forEach(field => {
    const group = field.closest('.form-group');
    const errEl = group?.querySelector('.form-error');
    if (!field.value.trim()) {
      group?.classList.add('invalid');
      group?.classList.remove('valid');
      if (errEl) errEl.textContent = 'This field is required.';
      valid = false;
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      group?.classList.add('invalid');
      group?.classList.remove('valid');
      if (errEl) errEl.textContent = 'Enter a valid email address.';
      valid = false;
    } else if (field.type === 'tel' && !/^\+?[\d\s\-()]{7,}$/.test(field.value)) {
      group?.classList.add('invalid');
      group?.classList.remove('valid');
      if (errEl) errEl.textContent = 'Enter a valid phone number.';
      valid = false;
    } else {
      group?.classList.remove('invalid');
      group?.classList.add('valid');
    }
  });
  if (!valid) {
    showToast('Please fill in all required fields correctly.', 'error');
    return;
  }
  openBookingModal();
});

// Live validation
resForm?.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('blur', () => {
    const group = field.closest('.form-group');
    if (!field.required) return;
    const errEl = group?.querySelector('.form-error');
    if (!field.value.trim()) {
      group?.classList.add('invalid'); group?.classList.remove('valid');
      if (errEl) errEl.textContent = 'This field is required.';
    } else { group?.classList.remove('invalid'); group?.classList.add('valid'); }
  });
});

/* ── Booking Confirmation Modal ── */
function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  const overlay = document.getElementById('modal-overlay');
  if (!modal || !overlay) return;
  // Generate ref
  const ref = 'SE-' + Math.random().toString(36).substring(2,7).toUpperCase();
  const name = document.getElementById('res-name')?.value || 'Guest';
  const date = document.getElementById('res-date')?.value || '';
  const time = document.getElementById('res-time')?.value || '';
  document.getElementById('booking-ref-num').textContent = ref;
  document.getElementById('booking-summary').textContent =
    `${name} • ${date} at ${time}`;
  overlay.classList.add('open');
  // Save to localStorage
  const bookings = JSON.parse(localStorage.getItem('se-bookings') || '[]');
  bookings.push({ ref, name, date, time, ts: Date.now() });
  localStorage.setItem('se-bookings', JSON.stringify(bookings));
  resForm?.reset();
  resForm?.querySelectorAll('.form-group').forEach(g => g.classList.remove('valid','invalid'));
  showToast(`Reservation ${ref} confirmed! ✨`, 'success', 5000);
}

document.getElementById('modal-overlay')?.addEventListener('click', e => {
  if (e.target.id === 'modal-overlay') document.getElementById('modal-overlay')?.classList.remove('open');
});
document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => document.getElementById('modal-overlay')?.classList.remove('open'));
});

/* ── Contact Form ── */
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you within 24h 📩', 'success');
  contactForm.reset();
});

/* ── Counter Animation ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent);
  const suffix = el.dataset.suffix || '';
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
});
document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

/* ── Image Slider (Hero) ── */
// Ambient color orb pulse
const orb = document.querySelector('.hero-orb');
if (orb) {
  let t = 0;
  setInterval(() => {
    t += 0.02;
    const scale = 1 + Math.sin(t) * 0.1;
    orb.style.transform = `translateY(-50%) scale(${scale})`;
  }, 50);
}

console.log('%cSaffron & Ember 🍛', 'font-size:20px;color:#C9972B;font-weight:bold');
console.log('%cBuilt with 🔥 — Press Ctrl+K to search', 'color:#7A7065');
