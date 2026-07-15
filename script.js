/* ============================================
   AURELIA — PORTFOLIO JS
   Vanilla JavaScript · no frameworks
   ============================================ */

/* ---------- 1. STICKY HEADER ON SCROLL ---------- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ---------- 2. MOBILE MENU TOGGLE ---------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
  });
});

/* ---------- 3. ACTIVE NAV LINK ON SCROLL ---------- */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + id) {
          item.classList.add('active');
        }
      });
    }
  });
});

/* ---------- 4. SCROLL REVEAL (IntersectionObserver) ---------- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ---------- 5. SKILL BARS FILL ON VIEW ---------- */
const bars = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const level = entry.target.dataset.level;
      entry.target.style.width = level + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

bars.forEach(b => barObserver.observe(b));

/* ---------- 6. ANIMATED COUNTERS ---------- */
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const tick = () => {
      current += step;
      if (current >= target) { el.textContent = target; return; }
      el.textContent = current;
      requestAnimationFrame(tick);
    };
    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

/* ---------- 7. PROJECT FILTERS ---------- */
const filterBtns = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projects.forEach(p => {
      const tag = p.dataset.tag;
      if (filter === 'all' || tag === filter) {
        p.style.display = '';
        p.style.opacity = '0';
        setTimeout(() => { p.style.opacity = '1'; p.style.transition = 'opacity 0.4s'; }, 20);
      } else {
        p.style.display = 'none';
      }
    });
  });
});

/* ---------- 7b. PROJECT LIGHTBOX MODAL ---------- */
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDesc = document.getElementById('modalDesc');
const modalLink = document.getElementById('modalLink');
let lastFocused = null;

function openModal(project) {
  const img = project.dataset.img;
  const link = project.dataset.link || '#';
  modalTitle.textContent = project.dataset.title || 'Project';
  modalCategory.textContent = project.dataset.category || '';
  modalDesc.textContent = project.dataset.desc || '';
  if (img) {
    modalImg.src = img;
    modalImg.style.display = '';
    modalImg.alt = project.dataset.title || 'Project';
  } else {
    modalImg.removeAttribute('src');
    modalImg.style.display = 'none';
  }
  if (link && link !== '#') {
    modalLink.href = link;
    modalLink.style.display = '';
    modalLink.target = '_blank';
    modalLink.rel = 'noopener noreferrer';
  } else {
    modalLink.style.display = 'none';
  }
  lastFocused = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

projects.forEach(p => {
  p.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(p);
  });
});

modal.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

/* ---------- 7c. INJECT CARD DESCRIPTIONS ---------- */
projects.forEach(p => {
  const desc = p.dataset.desc;
  if (desc) {
    const el = document.createElement('p');
    el.className = 'project-desc';
    el.textContent = desc;
    p.querySelector('.project-meta').appendChild(el);
  }
});

/* ---------- 8. CONTACT FORM VALIDATION ---------- */
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

function showError(field, msg) {
  const span = form.querySelector(`.error[data-for="${field}"]`);
  if (span) span.textContent = msg || '';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    name:    form.name.value.trim(),
    email:   form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim(),
  };

  let valid = true;
  ['name', 'email', 'subject', 'message'].forEach(k => showError(k, ''));

  if (data.name.length < 2)    { showError('name', 'Please share your name');  valid = false; }
  if (!validateEmail(data.email)) { showError('email', 'Please enter a valid email'); valid = false; }
  if (data.subject.length < 2) { showError('subject', 'Please add a subject'); valid = false; }
  if (data.message.length < 10){ showError('message', 'Tell me a bit more');  valid = false; }

  if (!valid) return;

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form),
    });
    if (res.ok) {
      success.hidden = false;
      form.reset();
      setTimeout(() => { success.hidden = true; }, 5000);
    } else {
      throw new Error('Send failed');
    }
  } catch (err) {
    success.hidden = false;
    success.textContent = 'Something went wrong — please email me directly at emmanuellaadwoaabekah@gmail.com.';
    setTimeout(() => { success.hidden = true; success.textContent = 'Thank you — your message is on its way. I\'ll be in touch shortly.'; }, 8000);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message →';
  }
});

/* ---------- 9. CURRENT YEAR IN FOOTER ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- 10. THEME TOGGLE (LIGHT/DARK MODE) ---------- */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeToggle.classList.toggle('dark', theme === 'dark');
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    setTheme(saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }
}

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

initTheme();
