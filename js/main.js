/**
 * main.js — Escuchando al Campus UAO
 * Maneja: navegación, filtros, modal de zonas, galería, audio, animaciones
 */

/* ============================================================
   NAVBAR — scroll & mobile toggle
   ============================================================ */
const navbar   = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');
const backTop  = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('visible', y > 400);
  highlightNavLink();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = navToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});

// Back to top
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Active link highlight
function highlightNavLink() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const scrollY  = window.scrollY + 100;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

/* ============================================================
   COUNTER ANIMATION (hero stats)
   ============================================================ */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1400;
    const step = target / (duration / 16);
    let current = 0;
    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });
}

/* ============================================================
   INTERSECTION OBSERVER — reveal on scroll
   ============================================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      // Trigger counters when hero stats come into view
      if (entry.target.classList.contains('hero-stats')) animateCounters();
    }
  });
}, { threshold: 0.12 });

// Attach reveal class to key elements
document.querySelectorAll('.zona-card, .acerca-grid, .section-header, .galeria-mosaic, .mosaic-item').forEach((el, i) => {
  el.classList.add('reveal');
  const delay = Math.min(i * 0.07, 0.3);
  el.style.transitionDelay = delay + 's';
  observer.observe(el);
});

document.querySelectorAll('.objetivo-item').forEach((el, i) => {
  el.classList.add('reveal', `reveal-delay-${(i % 3) + 1}`);
  observer.observe(el);
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) observer.observe(heroStats);

/* ============================================================
   FILTROS DE ZONAS
   ============================================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const zonaCards  = document.querySelectorAll('.zona-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    zonaCards.forEach(card => {
      const cat = card.dataset.category;
      const match = filter === 'all' || cat === filter;
      card.style.display = match ? '' : 'none';
      // Animate cards back in
      if (match) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 20);
      }
    });
  });
});

/* ============================================================
   MODAL — abrir/cerrar zona
   ============================================================ */
const modal      = document.getElementById('zonaModal');
const modalClose = document.getElementById('modalClose');

function openZona(zonaId) {
  const data = ZONAS_DATA[zonaId];
  if (!data) return;

  // Populate modal content
  document.getElementById('modalTitle').textContent     = data.name;
  document.getElementById('modalDesc').textContent      = data.description;
  document.getElementById('modalFotos').textContent     = data.fotos;
  document.getElementById('modalCategoria').textContent = data.category;

  const tagEl = document.getElementById('modalTag');
  tagEl.innerHTML = `<i class="fa-solid ${data.categoryIcon}"></i> ${data.category}`;
  tagEl.className = `modal-tag${data.categoryClass ? ' ' + data.categoryClass : ''}`;

  // Data items
  document.querySelector('[data-modal-horario]') && (document.querySelector('[data-modal-horario]').textContent = data.horario);

  // Images: if real images available, populate gallery
  populateGallery(data.images);

  // Audio
  populateAudio(data.audio, data.name);

  // Open
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  stopAudio();
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* Expose globally for onclick handlers */
window.openZona = openZona;

/* ============================================================
   GALLERY IN MODAL
   ============================================================ */
function populateGallery(images) {
  const mainEl   = document.getElementById('galleryMain');
  const thumbsEl = document.getElementById('galleryThumbs');

  if (!images || images.length === 0) {
    // Keep placeholders
    mainEl.innerHTML   = `<div class="media-placeholder large"><i class="fa-solid fa-image"></i><span>Imagen principal zona (1200×800px)</span></div>`;
    thumbsEl.innerHTML = `
      <div class="thumb active"><div class="media-placeholder thumb-ph"><i class="fa-solid fa-image"></i></div></div>
      <div class="thumb"><div class="media-placeholder thumb-ph"><i class="fa-solid fa-image"></i></div></div>
      <div class="thumb"><div class="media-placeholder thumb-ph"><i class="fa-solid fa-image"></i></div></div>
      <div class="thumb add-thumb"><i class="fa-solid fa-folder-open"></i></div>
    `;
    return;
  }

  // Real images
  mainEl.innerHTML = `<img src="${images[0]}" alt="Imagen zona" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius);" />`;
  thumbsEl.innerHTML = images.map((src, i) =>
    `<div class="thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
       <img src="${src}" alt="Thumb ${i+1}" style="width:100%;height:100%;object-fit:cover;" />
     </div>`
  ).join('') + `<div class="thumb add-thumb"><i class="fa-solid fa-plus"></i></div>`;

  // Thumb click
  thumbsEl.querySelectorAll('.thumb[data-index]').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.dataset.index);
      mainEl.innerHTML = `<img src="${images[idx]}" alt="Imagen zona" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius);" />`;
      thumbsEl.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

/* ============================================================
   AUDIO PLAYER
   ============================================================ */
let audioEl  = null;
let isPlaying = false;

function populateAudio(src, zoneName) {
  stopAudio();
  const playBtn  = document.getElementById('playBtn');
  const progress = document.getElementById('audioProgress');
  const timeEl   = document.querySelector('.audio-time');
  const nameEl   = document.querySelector('.audio-name');

  if (src) {
    audioEl = new Audio(src);
    nameEl.textContent = src.split('/').pop();

    audioEl.addEventListener('timeupdate', () => {
      if (audioEl.duration) {
        const pct = (audioEl.currentTime / audioEl.duration) * 100;
        progress.style.width = pct + '%';
        timeEl.textContent = formatTime(audioEl.currentTime);
      }
    });
    audioEl.addEventListener('ended', () => {
      isPlaying = false;
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      progress.style.width = '0%';
      timeEl.textContent = '0:00';
    });
  } else {
    nameEl.textContent = `ambiente_${zoneName.toLowerCase().replace(/\s+/g,'_')}.mp3`;
  }

  playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  isPlaying = false;

  playBtn.onclick = () => {
    if (!audioEl) return; // No audio file yet
    if (isPlaying) {
      audioEl.pause();
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    } else {
      audioEl.play().catch(() => {});
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }
    isPlaying = !isPlaying;
  };
}

function stopAudio() {
  if (audioEl) { audioEl.pause(); audioEl = null; }
  isPlaying = false;
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2,'0')}`;
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   LOAD REAL GALLERY IMAGES if provided in data.js
   ============================================================ */
function loadGalleryMosaic() {
  if (typeof GALLERY_IMAGES === 'undefined' || GALLERY_IMAGES.length === 0) return;
  const mosaic = document.getElementById('galeriaMosaic');
  if (!mosaic) return;

  mosaic.innerHTML = GALLERY_IMAGES.map(img => {
    const sizeClass = img.size ? img.size : '';
    return `<div class="mosaic-item ${sizeClass}">
      <img
        src="${img.src}"
        alt="${img.alt}"
        style="width:100%;height:100%;object-fit:cover;display:block;"
        onerror="this.parentElement.innerHTML='<div class=\'media-placeholder\'><i class=\'fa-solid fa-image\'></i><span>${img.alt}</span></div>'"
      />
    </div>`;
  }).join('');

  // Re-attach reveal observers to new mosaic items
  mosaic.querySelectorAll('.mosaic-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.06) + 's';
    observer.observe(el);
  });
}

/* ============================================================
   INIT
   ============================================================ */
// Run immediately (scripts are deferred to end of body, DOM is ready)
loadGalleryMosaic();
highlightNavLink();

const _heroStats = document.querySelector('.hero-stats');
if (_heroStats) {
  const rect = _heroStats.getBoundingClientRect();
  if (rect.top < window.innerHeight) animateCounters();
}

// Fallback in case something wasn't ready yet
document.addEventListener('DOMContentLoaded', () => {
  loadGalleryMosaic();
});