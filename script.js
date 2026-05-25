// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 2200);
});
document.body.style.overflow = 'hidden';

// ===== CUSTOM CURSOR =====
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effects on interactive elements
document.querySelectorAll('a, button, .service-card, .bento-item, .testimonial-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== SCROLL REVEAL =====
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
  animateCounters();
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();
        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target;
        }
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
}

// ===== SERVICE CARD GLOW FOLLOW MOUSE =====
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.querySelector('.service-glow').style.background =
      `radial-gradient(circle at ${x}px ${y}px, rgba(123,47,247,0.2), transparent 60%)`;
  });
});

// ===== PARALLAX ORBS =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const speed = (i + 1) * 0.03;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== TILT EFFECT on bento items =====
document.querySelectorAll('.bento-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    item.style.transform = `scale(1.02) perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'scale(1) perspective(800px) rotateY(0deg) rotateX(0deg)';
  });
});

// ===== TESTIMONIAL CARD GLOW =====
document.querySelectorAll('.testimonial-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.querySelector('.testimonial-glow').style.background =
      `radial-gradient(circle at ${x}px ${y}px, rgba(123,47,247,0.1), transparent 50%)`;
    card.querySelector('.testimonial-glow').style.opacity = '1';
  });
});

// ===== NAVBAR ACTIVE LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 200;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        link.style.color = '#f0f0f5';
      } else {
        link.style.color = '';
      }
    }
  });
});

// ===== MODAL LOGIC =====
const modal = document.getElementById('leadModal');
const closeBtn = document.getElementById('closeModal');
const form = document.getElementById('leadForm');
const successMsg = document.getElementById('formSuccess');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');
const openBtns = document.querySelectorAll('.open-modal-btn');

function openModal(e) {
  if (e) e.preventDefault();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset form state if it was previously submitted
  form.style.display = 'flex';
  successMsg.classList.add('hidden');
  form.reset();
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

openBtns.forEach(btn => btn.addEventListener('click', openModal));
closeBtn.addEventListener('click', closeModal);
closeSuccessBtn.addEventListener('click', closeModal);

// Close on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Handle form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Here we would typically send data to a backend server
  // const formData = new FormData(form);
  // fetch('/api/submit', { method: 'POST', body: formData });
  
  // For now, just show the success message
  form.style.display = 'none';
  successMsg.classList.remove('hidden');
});
