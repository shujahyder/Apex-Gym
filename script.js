/* =========================================
   APEX GYM — SCRIPT.JS
   Full Interactivity & Functionality
   ========================================= */

'use strict';

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
    initAnimations();
  }, 1800);
});

document.body.style.overflow = 'hidden';

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  // Scrolled class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link
  updateActiveNavLink();

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
  document.body.style.overflow = navLinks.classList.contains('mobile-open') ? 'hidden' : 'auto';
});

// Close mobile menu when link clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
    document.body.style.overflow = 'auto';
  });
});

// Update active nav link based on scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ===== SMOOTH SCROLL ===== */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== REVEAL ON SCROLL ===== */
function initAnimations() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// Trigger counters when hero stats are visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.stat-num');
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ===== BILLING TOGGLE ===== */
const billingToggle = document.getElementById('billingToggle');
const toggleMonthly = document.getElementById('toggleMonthly');
const toggleAnnual = document.getElementById('toggleAnnual');
const amounts = document.querySelectorAll('.amount');

let isAnnual = false;

if (billingToggle) {
  billingToggle.addEventListener('change', () => {
    isAnnual = billingToggle.checked;
    toggleMonthly.classList.toggle('active', !isAnnual);
    toggleAnnual.classList.toggle('active', isAnnual);

    amounts.forEach(amount => {
      const monthly = parseInt(amount.dataset.monthly);
      const annual = parseInt(amount.dataset.annual);
      const target = isAnnual ? annual : monthly;
      const current = parseInt(amount.textContent.replace(/,/g, ''));

      // Animate number change
      let start = current;
      const diff = target - start;
      const steps = 20;
      const stepVal = diff / steps;
      let count = 0;

      const timer = setInterval(() => {
        start += stepVal;
        count++;
        amount.textContent = Math.round(start).toLocaleString();
        if (count >= steps) {
          amount.textContent = target.toLocaleString();
          clearInterval(timer);
        }
      }, 15);
    });
  });
}

/* ===== MEMBERSHIP MODAL ===== */
let selectedPlan = '';

function openModal(plan) {
  selectedPlan = plan;
  const overlay = document.getElementById('modalOverlay');
  const badge = document.getElementById('modalPlanBadge');
  const form = document.getElementById('membershipForm');
  const success = document.getElementById('modalSuccess');

  badge.textContent = `${plan} Plan`;
  form.style.display = 'flex';
  success.classList.remove('visible');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Set min date for date input to today
  const dateInput = document.getElementById('mDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Close modal on overlay click
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Membership form submit
const membershipForm = document.getElementById('membershipForm');
if (membershipForm) {
  membershipForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('mName').value.trim();
    const phone = document.getElementById('mPhone').value.trim();
    const email = document.getElementById('mEmail').value.trim();

    if (!name || !phone || !email) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    const submitBtn = document.getElementById('modalSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Processing...';

    setTimeout(() => {
      membershipForm.style.display = 'none';
      const success = document.getElementById('modalSuccess');
      const msg = document.getElementById('modalSuccessMsg');
      msg.textContent = `${name}, your ${selectedPlan} membership is confirmed! We'll reach out to ${email} shortly. Welcome to Apex!`;
      success.classList.add('visible');
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Confirm Membership';
    }, 1500);
  });
}

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const fields = [
      { id: 'fname', errorId: 'fnameError', label: 'First name' },
      { id: 'lname', errorId: 'lnameError', label: 'Last name' },
      { id: 'email', errorId: 'emailError', label: 'Email', isEmail: true },
      { id: 'message', errorId: 'messageError', label: 'Message' },
    ];

    let isValid = true;

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.errorId);
      const value = input.value.trim();

      input.classList.remove('error');
      error.textContent = '';

      if (!value) {
        input.classList.add('error');
        error.textContent = `${field.label} is required.`;
        isValid = false;
      } else if (field.isEmail && !isValidEmail(value)) {
        input.classList.add('error');
        error.textContent = 'Please enter a valid email.';
        isValid = false;
      }
    });

    if (!isValid) return;

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending...';

    setTimeout(() => {
      contactForm.style.display = 'none';
      document.getElementById('formSuccess').classList.add('visible');
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
    }, 1500);
  });

  // Real-time validation
  ['fname', 'lname', 'email', 'message'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const error = document.getElementById(`${id}Error`);
        if (error) error.textContent = '';
      });
    }
  });
}

function resetForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.reset();
  form.style.display = 'flex';
  success.classList.remove('visible');
}

/* ===== NEWSLETTER ===== */
function subscribeNewsletter() {
  const input = document.getElementById('newsletterEmail');
  const msg = document.getElementById('newsletterMsg');
  const value = input.value.trim();

  if (!value || !isValidEmail(value)) {
    msg.textContent = 'Please enter a valid email.';
    msg.style.color = '#ff6666';
    return;
  }

  input.value = '';
  msg.textContent = '✓ Subscribed! Welcome to the Apex community.';
  msg.style.color = '#22c55e';

  setTimeout(() => { msg.textContent = ''; }, 5000);
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 32px;
    background: ${type === 'error' ? '#ff4444' : '#22c55e'};
    color: white;
    padding: 14px 24px;
    border-radius: 8px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    z-index: 9999;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    transform: translateY(20px);
    opacity: 0;
    transition: all 0.3s ease;
    max-width: 300px;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ===== UTILITIES ===== */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ===== KEYBOARD ACCESSIBILITY ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

/* ===== PERFORMANCE: THROTTLE SCROLL ===== */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ===== STAT SECTION FIX: sync + signs ===== */
// The + signs for stats are handled via CSS pseudo-elements in the HTML
// We just ensure the numbers match after animation
window.addEventListener('DOMContentLoaded', () => {
  // Fix: remove incorrectly duplicated spans in stat (CSS trick cleanup)
  document.querySelectorAll('.stat').forEach(stat => {
    const spans = stat.querySelectorAll('span');
    // spans[0] = stat-num, spans[1] = + sign
    // Make sure the + overlays properly
  });
});

console.log('%cAPEX GYM', 'color:#ff4d00;font-size:2rem;font-weight:bold;font-family:monospace;');
console.log('%cAICT Lab — Group 05 Project', 'color:#999;font-size:0.9rem;');
console.log('%cBuilt with HTML · CSS · JavaScript', 'color:#555;font-size:0.8rem;');
