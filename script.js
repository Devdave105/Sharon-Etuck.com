/* ============================================================
   SHARON ETUK PORTFOLIO — script.js
   ============================================================ */

// ==================== UTILITY ====================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ==================== NAVBAR ====================
(function initNavbar() {
  const navbar = $('#navbar');
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  const links = $$('.nav-link');

  // Scroll: toggle .scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });

  // Active link highlight on scroll
  function updateActiveLink() {
    const sections = $$('section[id]');
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const link = $(`a[href="#${section.id}"]`, navLinks);
      if (!link) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }
})();

// ==================== TYPED TEXT HERO ====================
(function initTyped() {
  const el = $('#typedText');
  if (!el) return;
  const phrases = [
    'UI/UX Designer & Web Developer',
    'Full-Stack Developer',
    'SEO Specialist',
    'Figma Expert',
    'Creative Technologist'
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let delay = 120;

  function type() {
    const current = phrases[phraseIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      delay = 110;
    }

    if (!deleting && charIdx === current.length) {
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 800);
})();

// ==================== BACK TO TOP ====================
(function initBackToTop() {
  const btn = $('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ==================== SCROLL REVEAL ====================
(function initReveal() {
  const revealEls = $$('.section-header, .about-grid, .skills-column, .project-card, .review-card, .contact-grid, .soft-item');
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();

// ==================== SKILL BARS ====================
(function initSkillBars() {
  const bars = $$('.skill-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.dataset.percent;
        const fill = $('.skill-fill', entry.target);
        if (fill) {
          setTimeout(() => { fill.style.width = pct + '%'; }, 200);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => observer.observe(b));
})();

// ==================== PROJECT FILTERS ====================
(function initProjectFilters() {
  const filterBtns = $$('.filter-btn');
  const cards = $$('.project-card:not(.hidden-project)');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const visibleCards = $$('#projectsGrid .project-card:not(.hidden-project)');
      visibleCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
        }
      });
    });
  });
})();

// ==================== VIEW MORE PROJECTS ====================
(function initViewMore() {
  const btn = $('#viewMoreBtn');
  const hiddenCards = $$('.hidden-project');
  let shown = false;

  btn.addEventListener('click', () => {
    shown = !shown;
    hiddenCards.forEach((card, i) => {
      if (shown) {
        card.style.display = '';
        card.style.animationDelay = (i * 0.1) + 's';
        card.classList.remove('hidden-project');
        card.classList.add('reveal');
        setTimeout(() => card.classList.add('visible'), 50);
      } else {
        card.style.display = 'none';
        card.classList.add('hidden-project');
      }
    });
    btn.innerHTML = shown
      ? '<i class="fas fa-minus"></i> Show Less'
      : '<i class="fas fa-plus"></i> View More Projects';
  });
})();

// ==================== CONTACT FORM ====================
(function initContactForm() {
  const form = $('#contactForm');
  const status = $('#formStatus');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus(status, 'Please fill in all required fields.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showStatus(status, 'Please enter a valid email address.', 'error');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    // Simulate async send (replace with real endpoint)
    await simulateSend({ name, email, subject: form.subject?.value, message });

    console.log('📩 New message for Sharon Etuk:', { name, email, message });

    showStatus(status, '✓ Message sent! Sharon will reply within 24 hours.', 'success');
    form.reset();
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  });
})();

// ==================== HERO CONTACT MODAL ====================
(function initHeroModal() {
  const openBtn = $('#heroContactBtn');
  const modal = $('#contactModal');
  const closeBtn = $('#modalClose');
  const form = $('#modalContactForm');
  const status = $('#modalFormStatus');

  openBtn.addEventListener('click', () => modal.classList.add('open'));
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus(status, 'Please fill in all fields.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showStatus(status, 'Please enter a valid email.', 'error');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    await simulateSend({ name, email, message });
    console.log('📩 Hero modal message for Sharon:', { name, email, message });

    showStatus(status, '✓ Message sent successfully!', 'success');
    form.reset();
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

    setTimeout(() => modal.classList.remove('open'), 2500);
  });
})();

// ==================== REVIEW SYSTEM ====================
(function initReviews() {
  const leaveBtn = $('#leaveReviewBtn');
  const modal = $('#reviewModal');
  const closeBtn = $('#reviewModalClose');
  const form = $('#reviewForm');
  const starInput = $('#starInput');
  const stars = $$('span', starInput);
  const status = $('#reviewFormStatus');
  const grid = $('#reviewsGrid');
  let selectedRating = 0;

  leaveBtn.addEventListener('click', () => modal.classList.add('open'));
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // Star hover & select
  stars.forEach((star, i) => {
    star.addEventListener('mouseover', () => {
      stars.forEach((s, j) => s.classList.toggle('hover', j <= i));
    });
    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.val);
      stars.forEach((s, j) => s.classList.toggle('active', j < selectedRating));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#reviewName').value.trim();
    const role = $('#reviewRole').value.trim() || 'Client';
    const text = $('#reviewText').value.trim();

    if (!name || !text || selectedRating === 0) {
      showStatus(status, 'Please fill in your name, rating, and review.', 'error');
      return;
    }

    const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    const colors = ['#e8b4d0','#b4d4e8','#d4e8b4','#e8d4b4','#d4b4e8','#b4e8d4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const stars = '★'.repeat(selectedRating) + '☆'.repeat(5 - selectedRating);
    const month = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

    const card = document.createElement('div');
    card.className = 'review-card reveal';
    card.innerHTML = `
      <div class="review-header">
        <div class="reviewer-avatar" style="background:${color}">${initials}</div>
        <div class="reviewer-info">
          <strong>${escapeHTML(name)}</strong>
          <span>${escapeHTML(role)}</span>
        </div>
        <div class="review-stars" style="color:#f4c430">${stars}</div>
      </div>
      <p class="review-text">"${escapeHTML(text)}"</p>
      <span class="review-date">${month}</span>
    `;

    grid.prepend(card);
    setTimeout(() => card.classList.add('visible'), 50);

    showStatus(status, '✓ Review submitted! Thank you.', 'success');
    form.reset();
    selectedRating = 0;
    $$('span', starInput).forEach(s => s.classList.remove('active'));
    setTimeout(() => modal.classList.remove('open'), 2000);
  });
})();

// ==================== NEWSLETTER ====================
(function initNewsletter() {
  const form = $('#newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input').value.trim();
    if (!isValidEmail(email)) return;
    const btn = form.querySelector('button');
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = '#2ecc71';
    console.log('Newsletter signup:', email);
    form.querySelector('input').value = '';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
      btn.style.background = '';
    }, 3000);
  });
})();

// ==================== FOOTER YEAR ====================
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ==================== HELPERS ====================
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showStatus(el, msg, type) {
  el.textContent = msg;
  el.className = 'form-note ' + type;
  setTimeout(() => {
    el.textContent = '';
    el.className = 'form-note';
  }, 5000);
}

function escapeHTML(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function simulateSend(data) {
  return new Promise(resolve => setTimeout(() => {
    // In production, replace with:
    // fetch('/api/contact', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) })
    console.log('[Sharon Portfolio] Message queued for delivery:', data);
    resolve(true);
  }, 1200));
}