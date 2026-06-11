/* ============================================================
   Shared JavaScript — Custom Packaging Manufacturer
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* --- Mobile Nav Toggle ---------------------------------- */
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --- Sticky Nav Shadow ---------------------------------- */
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* --- FAQ Accordion -------------------------------------- */
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (q) {
    q.addEventListener('click', function () {
      var item = this.parentElement;
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (el) {
        el.classList.remove('open');
      });
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  /* --- Gallery Filter ------------------------------------- */
  var filterPills = document.querySelectorAll('.filter-pill');
  var galleryItems = document.querySelectorAll('.gallery-item');
  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filterPills.forEach(function (p) { p.classList.remove('active'); });
      this.classList.add('active');
      var filter = this.getAttribute('data-filter');
      galleryItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* --- Scroll Reveal -------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  function revealOnScroll() {
    var windowHeight = window.innerHeight;
    revealEls.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        el.classList.add('revealed');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* --- Smooth Scroll for Anchor Links --------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navHeight = nav ? nav.offsetHeight : 72;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  /* --- Contact Form Validation ---------------------------- */
  var contactForm = document.getElementById('contactForm');
  var formSuccess = document.getElementById('formSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var fields = contactForm.querySelectorAll('[required]');
      fields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = 'var(--red)';
        } else {
          field.style.borderColor = 'var(--border)';
        }
      });
      var emailField = contactForm.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(emailField.value.trim())) {
          valid = false;
          emailField.style.borderColor = 'var(--red)';
        }
      }
      if (!valid) {
        var firstError = contactForm.querySelector('[style*="var(--red)"]');
        if (firstError) firstError.focus();
        return;
      }
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('show');
    });

    contactForm.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        if (this.value.trim()) {
          this.style.borderColor = 'var(--border)';
        }
      });
    });
  }

  /* --- Animate Stat Numbers ------------------------------- */
  var statNumbers = document.querySelectorAll('.stat-number');
  var statsAnimated = false;
  function animateStats() {
    if (statsAnimated) return;
    var first = statNumbers[0];
    if (!first) return;
    if (first.getBoundingClientRect().top < window.innerHeight - 40) {
      statsAnimated = true;
      statNumbers.forEach(function (el) {
        var target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        var duration = 1800;
        var start = performance.now();
        function tick(now) {
          var elapsed = now - start;
          var progress = Math.min(elapsed / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString() + (el.getAttribute('data-suffix') || '');
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }
  }
  window.addEventListener('scroll', animateStats);
  animateStats();

  /* --- Current Page Highlight ----------------------------- */
  var currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href) {
      var linkPath = href.replace(/\/$/, '');
      var curPath = currentPath.replace(/\/$/, '');
      if (linkPath && curPath.endsWith(linkPath.replace('../', ''))) {
        link.classList.add('active');
      } else if (href === './' && (curPath.endsWith('/en') || curPath.endsWith('/en/'))) {
        link.classList.add('active');
      }
    }
  });

  /* --- File Upload Label ---------------------------------- */
  var fileInput = document.querySelector('input[type="file"]');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      var label = this.parentElement.querySelector('.file-hint');
      if (label && this.files && this.files.length) {
        label.textContent = this.files[0].name;
      }
    });
  }

});
