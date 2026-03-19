/* =========================================================
   SANGAM MULTI BRAND — shared.js
   Injected navbar/footer + shared UI behaviors
========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     NAVBAR HTML — injected into #navbar-placeholder
     Nav links point to correct pages.
     Active state is set dynamically by detectActiveLink().
  ------------------------------------------------------- */
  function buildNavbarHTML() {
    var path = window.location.pathname;
    // Determine if we're on the homepage or a listing page
    var isHome = path === '/' || path.endsWith('index.html') || path === '';

    function href(anchor, page) {
      if (isHome) {
        // On homepage: use hash anchors for in-page sections
        return anchor;
      } else {
        // On listing pages: prefix home-only anchors with index.html
        return page || ('index.html' + anchor);
      }
    }

    // Detect active collection from URL param (for collection.html)
    var params = new URLSearchParams(window.location.search);
    var activeCollection = params.get('collection') || null;

    function collectionHref(id) {
      return 'collection.html?collection=' + id;
    }

    function collectionActive(id) {
      return activeCollection === id ? ' class="active"' : '';
    }

    return [
      '<nav id="navbar" role="navigation" aria-label="Main navigation">',
      '  <a href="' + (isHome ? '#hero' : 'index.html') + '" class="nav-logo" aria-label="Sangam Multi Brand — Home">',
      '    Sangam',
      '    <span>Multi Brand</span>',
      '  </a>',
      '  <ul class="nav-links" role="list">',
      '    <li><a href="' + collectionHref('men') + '"' + collectionActive('men') + ' data-page="collection.html" data-collection="men">Men</a></li>',
      '    <li><a href="' + collectionHref('women') + '"' + collectionActive('women') + ' data-page="collection.html" data-collection="women">Women</a></li>',
      '    <li><a href="' + collectionHref('kids') + '"' + collectionActive('kids') + ' data-page="collection.html" data-collection="kids">Kids</a></li>',
      '    <li><a href="' + collectionHref('wedding') + '"' + collectionActive('wedding') + ' data-page="collection.html" data-collection="wedding">Wedding</a></li>',
      '    <li><a href="' + collectionHref('casual') + '"' + collectionActive('casual') + ' data-page="collection.html" data-collection="casual">Casual</a></li>',
      '    <li><a href="' + collectionHref('holidays') + '"' + collectionActive('holidays') + ' data-page="collection.html" data-collection="holidays">Holidays</a></li>',
      '    <li><a href="' + href('#brands') + '">Brands</a></li>',
      '    <li><a href="' + href('#story') + '">Our Story</a></li>',
      '    <li><a href="' + href('#map-section') + '" class="nav-cta">Visit Store</a></li>',
      '  </ul>',
      '  <button class="nav-hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">',
      '    <span></span>',
      '    <span></span>',
      '    <span></span>',
      '  </button>',
      '</nav>',
      '<div class="mobile-menu" id="mobileMenu" role="dialog" aria-label="Mobile navigation">',
      '  <a href="index.html" class="mobile-nav-link">Home</a>',
      '  <a href="' + collectionHref('men') + '" class="mobile-nav-link">Men</a>',
      '  <a href="' + collectionHref('women') + '" class="mobile-nav-link">Women</a>',
      '  <a href="' + collectionHref('kids') + '" class="mobile-nav-link">Kids</a>',
      '  <a href="' + collectionHref('wedding') + '" class="mobile-nav-link">Wedding</a>',
      '  <a href="' + collectionHref('casual') + '" class="mobile-nav-link">Casual</a>',
      '  <a href="' + collectionHref('holidays') + '" class="mobile-nav-link">Holidays</a>',
      '  <a href="' + href('#brands') + '" class="mobile-nav-link">Brands</a>',
      '  <a href="' + href('#story') + '" class="mobile-nav-link">Our Story</a>',
      '  <a href="' + href('#map-section') + '" class="mobile-nav-link">Visit Us</a>',
      '</div>'
    ].join('\n');
  }

  /* -------------------------------------------------------
     FOOTER HTML — injected into #footer-placeholder
  ------------------------------------------------------- */
  function buildFooterHTML() {
    return [
      '<footer role="contentinfo">',
      '  <div class="container">',
      '    <div class="footer-grid">',
      '      <!-- Brand Column -->',
      '      <div>',
      '        <div class="footer-brand-logo">Sangam</div>',
      '        <div class="footer-brand-subtitle">Multi Brand</div>',
      '        <p class="footer-tagline">',
      '          Where Every Occasion Finds Its Outfit. Purnea\'s most loved multi-brand fashion showroom since 1990.',
      '        </p>',
      '        <div class="social-links">',
      '          <a href="https://www.instagram.com/sangammultibrand" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Follow Sangam Multi Brand on Instagram">',
      '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
      '          </a>',
      '          <a href="https://www.facebook.com/sangammultibrand" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Follow Sangam Multi Brand on Facebook">',
      '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
      '          </a>',
      '        </div>',
      '      </div>',
      '      <!-- Quick Links -->',
      '      <div>',
      '        <h3 class="footer-col-title">Quick Links</h3>',
      '        <nav aria-label="Footer navigation">',
      '          <ul class="footer-links">',
      '            <li><a href="index.html#categories">Collections</a></li>',
      '            <li><a href="collection.html?collection=wedding">Wedding Wear</a></li>',
      '            <li><a href="index.html#brands">Brands</a></li>',
      '            <li><a href="index.html#collections">Gallery</a></li>',
      '            <li><a href="index.html#story">Our Story</a></li>',
      '            <li><a href="index.html#map-section">Visit Store</a></li>',
      '          </ul>',
      '        </nav>',
      '      </div>',
      '      <!-- Categories -->',
      '      <div>',
      '        <h3 class="footer-col-title">Categories</h3>',
      '        <ul class="footer-links">',
      '          <li><a href="collection.html?collection=men">Men\'s Wear</a></li>',
      '          <li><a href="collection.html?collection=women">Women\'s Wear</a></li>',
      '          <li><a href="collection.html?collection=kids">Kids\' Wear</a></li>',
      '          <li><a href="collection.html?collection=wedding">Bridal &amp; Wedding</a></li>',
      '          <li><a href="collection.html?collection=casual">Casual Wear</a></li>',
      '          <li><a href="collection.html?collection=holidays">Festive &amp; Holidays</a></li>',
      '        </ul>',
      '      </div>',
      '      <!-- Address -->',
      '      <div>',
      '        <h3 class="footer-col-title">Visit Us</h3>',
      '        <address class="footer-address" style="font-style:normal;">',
      '          <strong>Sangam Multi Brand</strong><br />',
      '          Zila School Road,<br />',
      '          Bhatta Bazaar,<br />',
      '          Purnea, Bihar',
      '        </address>',
      '        <div class="footer-hours">Open 10:00 AM – 9:00 PM, All Days</div>',
      '      </div>',
      '    </div>',
      '    <div class="footer-bottom">',
      '      <p class="footer-copyright">&copy; 2025 Sangam Multi Brand. All rights reserved.</p>',
      '      <p class="footer-made-with">Crafted with pride in Purnea, Bihar</p>',
      '    </div>',
      '  </div>',
      '</footer>'
    ].join('\n');
  }

  /* -------------------------------------------------------
     INJECT NAVBAR
  ------------------------------------------------------- */
  function injectNavbar() {
    var placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;
    placeholder.innerHTML = buildNavbarHTML();
    detectActiveLink();
    initNavbarBehavior();
  }

  /* -------------------------------------------------------
     INJECT FOOTER
  ------------------------------------------------------- */
  function injectFooter() {
    var placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;
    placeholder.innerHTML = buildFooterHTML();
  }

  /* -------------------------------------------------------
     DETECT ACTIVE LINK
     For collection.html pages, matches on the ?collection=
     URL parameter. The active class is already injected by
     buildNavbarHTML() via collectionActive(), so this
     function only needs to handle edge cases or the home page.
  ------------------------------------------------------- */
  function detectActiveLink() {
    // Active state is handled at build time in buildNavbarHTML()
    // via collectionActive(). Nothing extra needed here.
  }

  /* -------------------------------------------------------
     NAVBAR SCROLL BEHAVIOR + HAMBURGER
     Called after navbar is injected into DOM.
  ------------------------------------------------------- */
  function initNavbarBehavior() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    // On listing pages (non-home), immediately apply solid dark navbar
    var path = window.location.pathname;
    var isHome = path === '/' || path.endsWith('index.html') || path === '';
    if (!isHome) {
      navbar.classList.add('solid');
    }

    // Scroll behavior
    function handleNavbarScroll() {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('solid');
      } else {
        navbar.classList.remove('scrolled');
        if (!isHome) navbar.classList.add('solid');
      }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    // Hamburger
    var hamburger = document.getElementById('hamburger');
    var mobileMenu = document.getElementById('mobileMenu');
    var mobileLinks = document.querySelectorAll('.mobile-nav-link');
    var menuOpen = false;

    function openMenu() {
      menuOpen = true;
      hamburger.classList.add('open');
      mobileMenu.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menuOpen = false;
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (hamburger) {
      hamburger.addEventListener('click', function () {
        if (menuOpen) closeMenu();
        else openMenu();
      });
    }

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Smooth scroll for in-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var navHeight = navbar.offsetHeight;
          var targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      });
    });
  }

  /* -------------------------------------------------------
     LOADER
  ------------------------------------------------------- */
  function initLoader() {
    window.addEventListener('load', function () {
      var loader = document.getElementById('loader');
      if (!loader) return;
      setTimeout(function () {
        loader.classList.add('hidden');
      }, 1800);
    });

    // Fallback
    setTimeout(function () {
      var loader = document.getElementById('loader');
      if (loader) loader.classList.add('hidden');
    }, 3500);
  }

  /* -------------------------------------------------------
     SCROLL REVEAL — IntersectionObserver
  ------------------------------------------------------- */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!revealElements.length) return;

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* -------------------------------------------------------
     INIT ON DOM READY
  ------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    injectNavbar();
    injectFooter();
    initLoader();
    initScrollReveal();
  });

})();
