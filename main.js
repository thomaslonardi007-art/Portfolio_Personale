/* ============================================================
   Main JavaScript - Il Mio Sito Professionale
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollEffects();
  initFadeIn();
  initBackToTop();
  initModal();
  initLightbox();
  initContactForm();
  initPortfolioFilter();
  initSkillBars();
});

/* ---------- Navbar ---------- */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  // Highlight active link based on current page
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
  links.forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ---------- Scroll effects ---------- */
function initScrollEffects() {
  // smooth handled by CSS
}

/* ---------- Fade in on scroll ---------- */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => observer.observe(el));
  // Fallback: reveal everything after a short delay in case the observer
  // does not fire (e.g. unsupported/edge cases), so content is never hidden.
  setTimeout(() => {
    els.forEach(el => el.classList.add('visible'));
  }, 2500);
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Modal (portfolio) ---------- */
function initModal() {
  const backdrop = document.querySelector('.modal-backdrop');
  if (!backdrop) return;
  const close = backdrop.querySelector('.modal-close');
  close.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

function openModal(data) {
  const backdrop = document.querySelector('.modal-backdrop');
  if (!backdrop) return;
  backdrop.querySelector('.modal img').src = data.img;
  backdrop.querySelector('.modal-body h3').textContent = data.title;
  backdrop.querySelector('.modal-body p').textContent = data.desc;
  const tagsEl = backdrop.querySelector('.modal-body .project-tags');
  if (tagsEl) {
    tagsEl.innerHTML = data.tags.map(t => `<span class="tag">${t}</span>`).join('');
  }
  const linkEl = backdrop.querySelector('.modal-body .modal-link');
  if (linkEl) {
    let html = '';
    if (data.link) {
      html += `<a href="${data.link}" target="_blank" rel="noopener" class="btn btn-primary" style="margin-right:8px; margin-top:8px;">Apri progetto</a>`;
    }
    if (data.github) {
      html += `<a href="${data.github}" target="_blank" rel="noopener" class="btn btn-dark" style="margin-top:8px;">GitHub</a>`;
    }
    if (!data.link && !data.github) {
      html += `<p style="margin-top:12px; font-size:0.9rem; color:var(--text-muted);">Progetto privato. <a href="contact.html" style="font-weight:600;">Contattami</a> per una demo o maggiori informazioni.</p>`;
    }
    linkEl.innerHTML = html;
  }
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const backdrop = document.querySelector('.modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Lightbox (gallery) ---------- */
let galleryItems = [];
let currentIndex = 0;
function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;
  galleryItems = Array.from(document.querySelectorAll('.gallery-item img'));
  galleryItems.forEach((img, i) => {
    img.parentElement.addEventListener('click', () => {
      if (!img.complete) {
        const settle = () => openLightbox(i);
        img.addEventListener('load', settle, { once: true });
        img.addEventListener('error', settle, { once: true });
      } else {
        openLightbox(i);
      }
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => navigateLightbox(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}
function openLightbox(i) {
  const lightbox = document.querySelector('.lightbox');
  currentIndex = i;
  lightbox.querySelector('img').src = galleryItems[currentIndex].src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lightbox = document.querySelector('.lightbox');
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function navigateLightbox(dir) {
  currentIndex = (currentIndex + dir + galleryItems.length) % galleryItems.length;
  document.querySelector('.lightbox img').src = galleryItems[currentIndex].src;
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    // reset
    form.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));

    if (!name.value.trim()) { markInvalid(name); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { markInvalid(email); valid = false; }
    if (message.value.trim().length < 10) { markInvalid(message); valid = false; }

    if (valid) {
      const success = form.querySelector('.form-success');
      if (success) success.classList.add('show');
      form.reset();
      setTimeout(() => { if (success) success.classList.remove('show'); }, 5000);
    }
  });
}
function markInvalid(input) {
  input.closest('.form-group').classList.add('invalid');
}

/* ---------- Portfolio filter ---------- */
function initPortfolioFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cats = card.dataset.category || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ---------- Skill bars ---------- */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.dataset.width;
        e.target.style.width = w + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
  // Fallback reveal
  setTimeout(() => {
    bars.forEach(b => { if (!b.style.width) b.style.width = b.dataset.width + '%'; });
  }, 2500);
}

/* ---------- Portfolio card click -> modal ---------- */
document.addEventListener('click', (e) => {
  const card = e.target.closest('.project-card');
  if (!card || !card.dataset.title) return;
  openModal({
    img: card.dataset.img,
    title: card.dataset.title,
    desc: card.dataset.desc,
    tags: (card.dataset.tags || '').split(',').map(s => s.trim()).filter(Boolean),
    link: card.dataset.link,
    github: card.dataset.github
  });
});
