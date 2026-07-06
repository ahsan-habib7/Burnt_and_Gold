# 🔥 Burnt & Gold — Restaurant Website

> A fully-featured, production-quality restaurant website built with pure HTML, CSS, and vanilla JavaScript. No frameworks. No build tools. No internet required. Just clean, well-structured front-end code.

---

Live Link: https://ahsan-habib7.github.io/Burnt_and_Gold/index.html

---

## 📸 Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, menu, testimonials, reservations, FAQ, CTA |
| About | `pages/about.html` | Brand story, team, awards, philosophy tabs |
| Gallery | `pages/gallery.html` | Masonry gallery with category filter & lightbox |
| Contact | `pages/contact.html` | Contact form, address cards, social links |

---

## ✨ Features

### Navigation
- ✅ Sticky navbar with scroll-triggered shadow & blur
- ✅ Mobile hamburger menu with full-screen animated overlay
- ✅ Active link highlighting based on scroll position
- ✅ Smooth scroll to sections
- ✅ Keyboard-accessible (Tab / Enter / Escape)

### Theme
- ✅ Dark / Light mode toggle
- ✅ Logo swaps automatically with theme (`logo-light.png` / `logo-dark.png`)
- ✅ Theme persisted in `localStorage` — no flash on reload
- ✅ Smooth transition between modes across all elements
- ✅ Fully styled in both light and dark modes

### Menu System
- ✅ Filter by category (All / Starters / Mains / Desserts / Drinks / Vegan)
- ✅ Sort by: Featured, Price ↑, Price ↓, Rating, Name A–Z
- ✅ Pagination (6 items per page)
- ✅ Skeleton loading animation before cards appear
- ✅ Favourites toggle with `localStorage` persistence
- ✅ Scroll-reveal animations on card entry

### Reservation System
- ✅ Full form with validation (name, email, phone, date, time, guests)
- ✅ Live field validation on blur
- ✅ Booking confirmation popup with generated reference code (e.g. `BG-A3X7K`)
- ✅ Booking data saved to `localStorage`
- ✅ Toast notification on successful submit

### Search
- ✅ Full-screen search overlay (`Ctrl+K` shortcut)
- ✅ Live results with keyword highlighting
- ✅ Closes on `Escape` key

### Interactions
- ✅ Scroll reveal animations (fade up, left, right)
- ✅ Counter animations (numbers count up on scroll into view)
- ✅ Testimonial carousel with auto-play, dot indicators, prev/next
- ✅ FAQ accordion (one open at a time)
- ✅ Tabs (About page philosophy section)
- ✅ Gallery category filter + lightbox modal
- ✅ Back-to-top button (appears after 400px scroll)
- ✅ Reading progress bar
- ✅ Hero ambient orb pulse animation

### Toast Notifications
- ✅ Slide-in toasts with 4 types: `default`, `success`, `error`, `info`
- ✅ Auto-dismiss after 3.5s
- ✅ Stacks when multiple appear simultaneously

### Responsive Design
- ✅ Mobile-first, fluid typography with `clamp()`
- ✅ Breakpoints at 1024px, 768px, 480px
- ✅ Mobile menu replaces nav links on small screens
- ✅ All grids collapse to single-column on mobile

### LocalStorage
- ✅ Theme preference
- ✅ Favourite dishes
- ✅ Booking history

---

## 🗂️ Folder Structure

```
restaurant-site/
│
├── index.html                   ← Homepage
├── README.md
│
├── pages/
│   ├── about.html               ← About / Team page
│   ├── gallery.html             ← Masonry gallery + lightbox
│   └── contact.html             ← Contact form
│
└── assets/
    ├── css/
    │   └── style.css           
    ├── js/
    │   └── main.js           
    ├── font/                    ← Self-hosted woff2 files (Cormorant + Inter)
    ├── icons/                   ← UI icons
    └── images/                 
```

---

## 🎨 Design System

**Typefaces**
- Display: `Cormorant Garamond` — high-contrast serif, self-hosted, weights 300–700
- Body: `Inter` — clean neutral sans-serif, self-hosted, weights 400–800

**Colour Tokens**

| Token | Hex | Usage |
|-------|-----|-------|
| `--gold` | `#C9972B` | Primary accent, buttons, prices |
| `--gold-light` | `#E4B84A` | Hover states |
| `--ember` | `#D4572A` | Error states, spicy tag, fire accent |
| `--charcoal` | `#1A1714` | Hero background, footer |
| `--cream` | `#FAF7F2` | Light mode background |

---

## ⚙️ Fully Offline — No Internet Required

Open `index.html` directly in any browser. Zero external dependencies:
- Fonts self-hosted in `assets/font/` — no Google Fonts CDN
- No npm, no bundler, no framework, no CDN

---
