// NOMAD NOIR — main.js

// Mobile nav toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

// Newsletter subscribe
function handleSubscribe(e) {
  e.preventDefault();
  const form = e.target;
  const input = form.querySelector('input[type="email"]');
  if (!input.value) return;
  // In production, replace this with your form submission (Formspree, Mailchimp, etc.)
  alert('You\'re subscribed! Welcome to The Dispatch.');
  input.value = '';
}

// Contact form submit
function handleContact(e) {
  e.preventDefault();
  // In production, connect to Formspree: https://formspree.io
  // Replace action on <form> with https://formspree.io/f/YOUR_FORM_ID
  const alert = document.getElementById('contactAlert');
  if (alert) {
    alert.classList.add('show');
    setTimeout(() => alert.classList.remove('show'), 6000);
  }
  e.target.reset();
}

// Subtle scroll-triggered nav shadow
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  if (window.scrollY > 60) {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.1)';
  } else {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.06)';
  }
});

// Fade-in on scroll
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const fadeEls = document.querySelectorAll(
    '.post-card, .journal-card, .style-card, .look-card, .dest-item, .featured-grid, .about-grid'
  );
  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(el);
  });
});
