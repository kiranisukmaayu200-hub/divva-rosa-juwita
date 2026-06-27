/* ============================
   SCRIPT.JS — Birthday Multi-Page
============================ */

// ── STATE ──────────────────────────────────────────────
const TOTAL_PAGES = 5;
let currentPage = 1;
let isAnimating  = false;

// ── DOM REFS ───────────────────────────────────────────
const music    = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');
const navPrev  = document.getElementById('navPrev');
const navNext  = document.getElementById('navNext');
const pageDots = document.getElementById('pageDots');
const loading  = document.getElementById('loading');

// ── LOADING ────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    loading.classList.add('gone');
    spawnPetals();
    updateNav();
  }, 2200);
});

// ── PAGE NAVIGATION ─────────────────────────────────────
function buildDots() {
  for (let i = 1; i <= TOTAL_PAGES; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 1 ? ' active' : '');
    d.dataset.page = i;
    d.addEventListener('click', () => goTo(i));
    pageDots.appendChild(d);
  }
}
buildDots();

function goTo(n) {
  if (n === currentPage || isAnimating || n < 1 || n > TOTAL_PAGES) return;
  isAnimating = true;

  const prev = document.getElementById(`page${currentPage}`);
  const next = document.getElementById(`page${n}`);

  prev.classList.add('exit-up');
  prev.classList.remove('active');

  setTimeout(() => {
    prev.classList.remove('exit-up');
    next.classList.add('active');
    currentPage = n;
    updateNav();
    isAnimating = false;
  }, 500);
}

function updateNav() {
  // Dots
  document.querySelectorAll('.dot').forEach(d => {
    d.classList.toggle('active', +d.dataset.page === currentPage);
  });
  // Arrows
  navPrev.disabled = currentPage === 1;
  navNext.disabled = currentPage === TOTAL_PAGES;
}

navPrev.addEventListener('click', () => goTo(currentPage - 1));
navNext.addEventListener('click', () => goTo(currentPage + 1));

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goTo(currentPage + 1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goTo(currentPage - 1);
});

// Touch / Swipe
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  // Only act on mostly-horizontal or mostly-vertical swipes
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    // For page 2 (gallery, which scrolls), skip horizontal swipe if gallery is scrolled
    if (currentPage === 2) return;
    if (dx < 0) goTo(currentPage + 1);
    else         goTo(currentPage - 1);
  }
}, { passive: true });

// ── START BUTTON (Page 1) ──────────────────────────────
document.getElementById('start').addEventListener('click', () => {
  tryPlayMusic();
  goTo(2);
});

// ── MUSIC ──────────────────────────────────────────────
let musicPlaying = false;

function tryPlayMusic() {
  if (musicPlaying) return;
  music.volume = 0.55;
  music.play().then(() => {
    musicPlaying = true;
    musicBtn.classList.add('playing');
    musicBtn.querySelector('.music-icon').textContent = '♬';
  }).catch(() => {});
}

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => {
      musicPlaying = true;
      musicBtn.classList.add('playing');
      musicBtn.querySelector('.music-icon').textContent = '♬';
    });
  } else {
    music.pause();
    musicPlaying = false;
    musicBtn.classList.remove('playing');
    musicBtn.querySelector('.music-icon').textContent = '♪';
  }
});

// ── PETALS (Page 1 Ambient) ────────────────────────────
function spawnPetals() {
  const container = document.getElementById('petals');
  const symbols   = ['🌸','🌺','✨','🌹','💮','🏵️'];

  function create() {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + 'vw';
    const dur = (Math.random() * 5 + 7) + 's';
    p.style.animationDuration = dur;
    p.style.animationDelay   = -(Math.random() * 7) + 's';
    p.style.fontSize = (12 + Math.random() * 14) + 'px';
    container.appendChild(p);
    setTimeout(() => p.remove(), parseFloat(dur) * 1000);
  }

  for (let i = 0; i < 14; i++) create();
  setInterval(create, 900);
}

// ── FLOATING HEARTS (always on) ────────────────────────
const HEART_EMOJIS = ['❤️','💕','💗','💖','💝','🌹'];

function spawnHeart() {
  const h = document.createElement('div');
  h.className  = 'float-heart';
  h.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
  h.style.left   = Math.random() * 100 + 'vw';
  h.style.bottom = '-20px';
  const dur = (Math.random() * 4 + 5) + 's';
  h.style.animationDuration = dur;
  document.body.appendChild(h);
  setTimeout(() => h.remove(), parseFloat(dur) * 1000);
}

setInterval(spawnHeart, 1200);

// ── CONFETTI ───────────────────────────────────────────
const CONFETTI_COLORS = ['#e8a0b0','#f5c8d5','#f2c4a0','#c5b8e8','#b3d9f0','#aacfb5','#fdeef3','#fff'];

function spawnConfetti() {
  const c = document.createElement('div');
  c.className = 'confetti-dot';
  c.style.left      = Math.random() * 100 + 'vw';
  c.style.top       = '-10px';
  c.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
  const dur = (Math.random() * 4 + 5) + 's';
  c.style.animationDuration = dur;
  document.body.appendChild(c);
  setTimeout(() => c.remove(), parseFloat(dur) * 1000);
}

setInterval(spawnConfetti, 250);

// ── GALLERY LIGHTBOX (Polaroid Popup) ─────────────────
const polaroids      = document.querySelectorAll('.polaroid');
const lightbox       = document.getElementById('lightbox');
const lightboxImg    = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose  = document.getElementById('lightboxClose');
const lightboxPrev   = document.getElementById('lightboxPrev');
const lightboxNext   = document.getElementById('lightboxNext');
const lightboxBd     = document.getElementById('lightboxBackdrop');

// Collect all image srcs and captions in order
const galleryData = Array.from(polaroids).map(p => ({
  src:     p.querySelector('img').src,
  caption: p.dataset.caption || ''
}));

let currentLightboxIndex = 0;

function openLightbox(index) {
  currentLightboxIndex = index;
  const item = galleryData[index];
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.caption;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxGo(dir) {
  currentLightboxIndex = (currentLightboxIndex + dir + galleryData.length) % galleryData.length;
  const item = galleryData[currentLightboxIndex];
  // Quick fade swap
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = item.src;
    lightboxCaption.textContent = item.caption;
    lightboxImg.style.opacity = '1';
  }, 180);
}

lightboxImg.style.transition = 'opacity .18s';

polaroids.forEach((p, i) => {
  p.addEventListener('click', () => openLightbox(i));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxBd.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', e => { e.stopPropagation(); lightboxGo(-1); });
lightboxNext.addEventListener('click', e => { e.stopPropagation(); lightboxGo(+1); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   lightboxGo(-1);
  if (e.key === 'ArrowRight')  lightboxGo(+1);
});

// ── COUNTDOWN ──────────────────────────────────────────
function updateCountdown() {
  const target = new Date('June 28, 2026 00:00:00').getTime();
  const now    = Date.now();
  let diff     = target - now;

  if (diff < 0) diff = 0;

  const day  = Math.floor(diff / (1000*60*60*24));
  const hour = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const min  = Math.floor((diff % (1000*60*60)) / (1000*60));
  const sec  = Math.floor((diff % (1000*60)) / 1000);

  const pad = n => String(n).padStart(2, '0');

  document.getElementById('cDay').textContent  = pad(day);
  document.getElementById('cHour').textContent = pad(hour);
  document.getElementById('cMin').textContent  = pad(min);
  document.getElementById('cSec').textContent  = pad(sec);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ── LOVE BUTTON (Page 5) ───────────────────────────────
document.getElementById('love').addEventListener('click', () => {
  // Burst of hearts from button
  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className   = 'float-heart';
      h.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
      h.style.left   = (40 + Math.random() * 20) + 'vw';
      h.style.bottom = '30vh';
      h.style.fontSize = (16 + Math.random() * 24) + 'px';
      h.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 4000);
    }, i * 80);
  }
  tryPlayMusic();
});