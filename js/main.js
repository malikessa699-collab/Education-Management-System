/* ============================================================
   Education Management System - Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

  // ===== Navbar Scroll Effect =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ===== Mobile Menu Toggle =====
  const menuToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      menuToggle.innerHTML = mobileMenu.classList.contains('open')
        ? '✕'
        : '☰';
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.innerHTML = '☰';
      });
    });
  }

  // ===== Active Nav Link Highlighting =====
  // Get the current page filename from URL (works with both http:// and file:// protocols)
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPage || (currentPage === 'index.html' && (linkPath === 'index.html' || linkPath === '/'))) {
      link.classList.add('active');
    } else if (linkPath && linkPath !== '/' && linkPath !== 'index.html' && currentPage === linkPath) {
      link.classList.add('active');
    }
  });

  // ===== FAQ Accordion =====
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      // Close all other FAQs
      document.querySelectorAll('.faq-item.active').forEach(activeItem => {
        if (activeItem !== item) {
          activeItem.classList.remove('active');
        }
      });

      // Toggle current
      item.classList.toggle('active');
    });
  });

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ===== Form Validation Helper =====
  window.validateForm = function(formElement) {
    let isValid = true;
    formElement.querySelectorAll('[required]').forEach(field => {
      const errorEl = field.closest('.form-group').querySelector('.form-error');
      if (!field.value.trim()) {
        field.classList.add('error');
        if (errorEl) errorEl.textContent = 'This field is required';
        isValid = false;
      } else {
        field.classList.remove('error');
        if (errorEl) errorEl.textContent = '';
      }
    });
    return isValid;
  };

  // ===== Password Toggle Visibility =====
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (input) {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        btn.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
      }
    });
  });

  // ===== Hero Stats Counter Animation =====
  function animateCounters() {
    document.querySelectorAll('.hero-stat-value').forEach(el => {
      const text = el.textContent;
      const num = parseInt(text.replace(/[^0-9]/g, ''));
      if (num) {
        const suffix = text.replace(/[0-9]/g, '');
        el.textContent = '0' + suffix;
        const target = num;
        const increment = target / 30;
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            el.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target + suffix;
          }
        };
        updateCounter();
      }
    });
  }

  // Trigger counter animation when hero is visible
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(heroStats);
  }

  // ===== Login/Register Tab Switching =====
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.auth-form').forEach(f => f.style.display = 'none');
      const form = document.getElementById('form-' + target);
      if (form) form.style.display = 'block';
    });
  });

  // ===== Toast Notification System =====
  window.showToast = function(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : type === 'warning' ? '⚠' : 'ℹ'}</span>
      <span class="toast-message">${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // ===== Toast Styles (injected dynamically) =====
  const toastStyles = document.createElement('style');
  toastStyles.textContent = `
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #fff;
      padding: 14px 20px;
      border-radius: 10px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.9rem;
      font-weight: 500;
      z-index: 9999;
      transform: translateY(20px);
      opacity: 0;
      transition: all 0.3s ease;
      max-width: 400px;
      border-left: 4px solid #2563eb;
    }
    .toast.show {
      transform: translateY(0);
      opacity: 1;
    }
    .toast-success { border-left-color: #22c55e; }
    .toast-error { border-left-color: #ef4444; }
    .toast-warning { border-left-color: #f59e0b; }
    .toast-info { border-left-color: #3b82f6; }
    .toast-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
    }
    .toast-success .toast-icon { background: #dcfce7; color: #166534; }
    .toast-error .toast-icon { background: #fee2e2; color: #991b1b; }
    .toast-warning .toast-icon { background: #fef3c7; color: #92400e; }
    .toast-info .toast-icon { background: #dbeafe; color: #1e40af; }
  `;
  document.head.appendChild(toastStyles);
});
