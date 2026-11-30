/* ==========================================================================
   CASTLE CREATIVE SOLUTIONS — Site Script (vanilla JavaScript, no libraries)

   Contents
   01. Footer year
   02. Navbar: scroll shadow, mobile menu auto-close, active link
   03. Back-to-top button
   04. Scroll reveal animations (Intersection Observer)
   05. Service links preselect the contact form dropdown
   06. Contact form: validation + Formspree AJAX submission
   ========================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     01. FOOTER YEAR — keeps the copyright year current automatically
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ------------------------------------------------------------------------
     02. NAVBAR
     ------------------------------------------------------------------------ */
  var nav = document.getElementById('siteNav');
  var navMenu = document.getElementById('navMenu');
  var backToTop = document.getElementById('backToTop');

  // Adds a shadow to the navbar and shows the back-to-top button after scrolling
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // Closes the mobile menu when a link inside it is selected.
  // The menu is closed FIRST, then the page scrolls, so the shrinking menu
  // doesn't push the destination section out of place.
  if (navMenu) {
    navMenu.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link || !navMenu.classList.contains('show')) return;
      var target = document.querySelector(link.getAttribute('href'));
      if (!window.bootstrap || !bootstrap.Collapse) { navMenu.classList.remove('show'); return; }
      e.preventDefault();
      navMenu.addEventListener('hidden.bs.collapse', function () {
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          history.replaceState(null, '', link.getAttribute('href'));
        }
      }, { once: true });
      bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false }).hide();
    });
  }

  // Highlights the nav link for the section currently on screen.
  // Sections not listed in the menu map to the closest related link (or none).
  var navLinks = document.querySelectorAll('#navMenu .nav-link');
  var SECTION_TO_LINK = {
    home: 'home', purpose: '', solutions: 'solutions', benefits: 'solutions',
    work: 'work', process: '', 'castle-care': '', about: 'about', faq: '', contact: 'contact'
  };
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
        var active = linkFor[SECTION_TO_LINK[entry.target.id]];
        if (active) { active.classList.add('active'); active.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(SECTION_TO_LINK).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }


  /* ------------------------------------------------------------------------
     03. BACK TO TOP — moves keyboard focus back to the top of the page too
     ------------------------------------------------------------------------ */
  if (backToTop) {
    backToTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      var brand = document.querySelector('.navbar-brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }


  /* ------------------------------------------------------------------------
     04. SCROLL REVEAL — fades sections in as they enter the viewport
     ------------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealEls.forEach(function (el) {
      // Small stagger for items that sit side by side (max 3 steps)
      var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); }) : [];
      var idx = siblings.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx, 3) * 90 + 'ms';
      revealObserver.observe(el);
    });
  }


  /* ------------------------------------------------------------------------
     05. SERVICE PRESELECTION
     Any link with data-service="..." selects that option in the
     "What Can We Help You With?" dropdown before scrolling to the form.
     ------------------------------------------------------------------------ */
  var serviceSelect = document.getElementById('f-service');
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (!serviceSelect) return;
      var wanted = link.getAttribute('data-service');
      var match = Array.prototype.find.call(serviceSelect.options, function (o) {
        return (o.value || o.text) === wanted;
      });
      if (match) {
        serviceSelect.value = match.value || match.text;
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });


  /* ------------------------------------------------------------------------
     06. CONTACT FORM — Formspree via Fetch API
     Without JavaScript the form still posts normally to Formspree.
     ------------------------------------------------------------------------ */
  var form = document.getElementById('contactForm');
  if (!form) return;

  var statusBox = document.getElementById('formStatus');
  var submitBtn = document.getElementById('submitBtn');
  var submitLabel = submitBtn ? submitBtn.textContent : '';
  var isSubmitting = false;

  var MESSAGES = {
    success: 'Thank you for reaching out to Castle Creative Solutions! Your inquiry has been received. We look forward to connecting with you and learning more about your business.',
    error: "We couldn't submit your inquiry. Please check your information and try again.",
    config: 'The contact form has not been connected yet. The site owner needs to replace YOUR_FORM_ID with a Formspree form ID (see README). Your message was not sent.',
    network: 'We could not reach the form service. Please check your internet connection and try again.',
    limit: 'Too many submissions have been sent recently. Please wait a little while and try again.',
    server: 'The form service is having trouble right now. Please try again in a few minutes.'
  };

  // We handle validation messages ourselves (JS only); the browser's native
  // validation still runs if JavaScript is unavailable.
  form.noValidate = true;

  function showStatus(type, title, detail) {
    var icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';
    statusBox.className = 'form-status form-status--' + type;
    statusBox.setAttribute('role', type === 'success' ? 'status' : 'alert');
    statusBox.innerHTML = '';
    var i = document.createElement('i');
    i.className = 'bi ' + icon + ' form-status__icon';
    i.setAttribute('aria-hidden', 'true');
    var strong = document.createElement('strong');
    strong.textContent = title;
    statusBox.appendChild(i);
    statusBox.appendChild(strong);
    if (detail) {
      var span = document.createElement('span');
      span.textContent = detail;
      statusBox.appendChild(span);
    }
    statusBox.focus({ preventScroll: true });
    statusBox.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  }

  function clearStatus() {
    statusBox.className = 'form-status';
    statusBox.innerHTML = '';
  }

  function setLoading(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitBtn.textContent = loading ? 'SENDING...' : submitLabel;
    form.setAttribute('aria-busy', loading ? 'true' : 'false');
  }

  // Ties each field to its error message for screen readers
  form.querySelectorAll('.invalid-feedback').forEach(function (fb, n) {
    var field = fb.parentElement.querySelector('input, select, textarea');
    if (!field) return;
    fb.id = fb.id || 'err-' + (field.id || n);
    field.setAttribute('aria-describedby', fb.id);
  });

  // Keep aria-invalid in sync as the visitor corrects fields
  function syncInvalid(field) {
    if (!field.willValidate) return;
    field.setAttribute('aria-invalid', field.checkValidity() ? 'false' : 'true');
  }
  form.addEventListener('input', function (e) { if (form.classList.contains('was-validated')) syncInvalid(e.target); });
  form.addEventListener('change', function (e) { if (form.classList.contains('was-validated')) syncInvalid(e.target); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (isSubmitting) return; // prevent duplicate submissions

    clearStatus();

    // 1) Built-in browser validation
    form.classList.add('was-validated');
    Array.prototype.forEach.call(form.elements, syncInvalid);
    if (!form.checkValidity()) {
      var firstInvalid = form.querySelector(':invalid:not(fieldset)');
      showStatus('error', MESSAGES.error, 'Please complete the highlighted fields.');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // 2) Configuration check: never pretend to send if Formspree isn't set up
    var endpoint = form.getAttribute('action') || '';
    if (endpoint.indexOf('YOUR_FORM_ID') !== -1 || endpoint.indexOf('formspree.io/f/') === -1) {
      showStatus('error', 'Form not configured.', MESSAGES.config);
      return;
    }

    // 3) Send to Formspree
    setLoading(true);
    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (data) {
          return { response: response, data: data };
        });
      })
      .then(function (result) {
        var res = result.response;
        var data = result.data || {};

        if (res.ok && data.ok !== false) {
          // Success confirmed by the server: now it's safe to clear the form
          form.reset();
          form.classList.remove('was-validated');
          Array.prototype.forEach.call(form.elements, function (f) { f.removeAttribute('aria-invalid'); });
          showStatus('success', MESSAGES.success);
          return;
        }

        // Failure: keep everything the visitor typed
        var detail;
        if (res.status === 429) {
          detail = MESSAGES.limit;
        } else if (res.status >= 500) {
          detail = MESSAGES.server;
        } else if (Array.isArray(data.errors) && data.errors.length) {
          detail = data.errors.map(function (er) { return er.message; }).filter(Boolean).join(' ');
        } else if (data.error) {
          detail = data.error;
        }
        showStatus('error', MESSAGES.error, detail);
      })
      .catch(function () {
        showStatus('error', MESSAGES.error, MESSAGES.network);
      })
      .then(function () {
        setLoading(false);
      });
  });
})();
