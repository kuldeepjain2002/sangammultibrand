/* =========================================================
   SANGAM MULTI BRAND — js/listing.js
   Data-driven collection page renderer.
   Reads ?collection=ID from URL, finds the matching entry
   in SANGAM_DATA (data/collections.js), and renders the
   entire page: hero, filter buttons, product grid.
   Also handles filter clicks, sort dropdown, and wishlist.
========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     State
  ------------------------------------------------------- */
  var allItems        = [];   // full item list for the active collection
  var activeFilter    = 'all';
  var activeSort      = 'default';

  /* -------------------------------------------------------
     BOOT — parse URL, find collection, render
  ------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var params       = new URLSearchParams(window.location.search);
    var collectionId = params.get('collection') || 'men';

    // Guard: SANGAM_DATA must be available (loaded via <script> in <head>)
    if (typeof SANGAM_DATA === 'undefined' || !SANGAM_DATA.collections) {
      showError('Collection data could not be loaded.');
      return;
    }

    var collection = SANGAM_DATA.collections.find(function (c) {
      return c.id === collectionId;
    });

    if (!collection) {
      // Unknown collection ID — redirect home
      window.location.href = 'index.html';
      return;
    }

    renderPage(collection);
  });

  /* -------------------------------------------------------
     RENDER PAGE — hero, filters, products
  ------------------------------------------------------- */
  function renderPage(collection) {
    allItems = collection.items.slice(); // clone so sort doesn't mutate original

    // 1. Page <title>
    document.title = collection.title + ' \u2014 Sangam Multi Brand';

    // 2. Hero background image
    var heroBg = document.getElementById('page-hero-bg');
    if (heroBg) {
      heroBg.style.backgroundImage = 'url(\'' + collection.heroImage + '\')';
      heroBg.style.backgroundSize     = 'cover';
      heroBg.style.backgroundPosition = 'center';
    }

    // 3. Breadcrumb + title + subtitle
    var nameEl     = document.getElementById('hero-collection-name');
    var titleEl    = document.getElementById('hero-title');
    var subtitleEl = document.getElementById('hero-subtitle');
    if (nameEl)     nameEl.textContent     = collection.title;
    if (titleEl)    titleEl.textContent    = collection.title;
    if (subtitleEl) subtitleEl.textContent = collection.subtitle;

    // 4. Filter buttons
    renderFilters(collection.filters);

    // 5. Product grid
    renderProducts(allItems);

    // 6. Sort dropdown
    initSort();
  }

  /* -------------------------------------------------------
     RENDER FILTER BUTTONS
  ------------------------------------------------------- */
  function renderFilters(filters) {
    var container = document.getElementById('filter-btns');
    if (!container) return;

    container.innerHTML = filters.map(function (label) {
      var isAll    = label === 'All';
      var active   = isAll ? ' active' : '';
      var dataVal  = isAll ? 'all' : label.toLowerCase();
      return '<button class="filter-btn' + active + '" data-filter="' + escapeAttr(dataVal) + '">'
           + escapeHTML(label) + '</button>';
    }).join('');

    // Attach click listeners
    container.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        container.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        renderProducts(getSortedItems());
      });
    });
  }

  /* -------------------------------------------------------
     RENDER PRODUCTS
     Accepts the full items array; applies active filter.
  ------------------------------------------------------- */
  function renderProducts(items) {
    var grid     = document.getElementById('products-grid');
    var emptyEl  = document.getElementById('empty-state');
    if (!grid) return;

    // Filter
    var filtered = activeFilter === 'all'
      ? items
      : items.filter(function (item) {
          return item.category.toLowerCase() === activeFilter;
        });

    // Render
    grid.innerHTML = filtered.map(function (item) {
      return renderProductCard(item);
    }).join('');

    // Empty state
    if (emptyEl) {
      emptyEl.style.display = filtered.length === 0 ? 'block' : 'none';
    }

    // Product count
    updateCount(filtered.length);

    // Re-init card behaviors (keyboard, wishlist uses delegation so no re-init needed)
    initCardKeyboard();

    // Re-run scroll reveal for newly injected cards
    initScrollRevealForCards();
  }

  /* -------------------------------------------------------
     PRODUCT CARD TEMPLATE
  ------------------------------------------------------- */
  function renderProductCard(item) {
    var discount = item.originalPrice
      ? Math.round((1 - item.price / item.originalPrice) * 100)
      : null;

    var badgeHTML = item.badge
      ? '<div class="product-badge">' + escapeHTML(item.badge) + '</div>'
      : '';

    var originalPriceHTML = item.originalPrice
      ? '<span class="price-original">\u20B9' + item.originalPrice.toLocaleString('en-IN') + '</span>'
      : '';

    var discountHTML = discount
      ? '<span class="price-discount">' + discount + '% OFF</span>'
      : '';

    return [
      '<div class="product-card reveal"',
      '     data-category="' + escapeAttr(item.category.toLowerCase()) + '"',
      '     data-price="' + item.price + '"',
      '     data-original-price="' + (item.originalPrice || item.price) + '"',
      '     data-index="' + escapeAttr(item.id) + '"',
      '     tabindex="0">',
      '  <div class="product-image-wrap">',
      '    <img src="' + escapeAttr(item.image) + '" alt="' + escapeAttr(item.name) + '" loading="lazy" />',
      badgeHTML,
      '    <div class="product-actions">',
      '      <button class="wishlist-btn" title="Save to wishlist" aria-label="Add to wishlist">&#9825;</button>',
      '    </div>',
      '  </div>',
      '  <div class="product-info">',
      '    <div class="product-brand">' + escapeHTML(item.brand) + '</div>',
      '    <h3 class="product-name">' + escapeHTML(item.name) + '</h3>',
      '    <div class="product-price">',
      '      <span class="price-current">\u20B9' + item.price.toLocaleString('en-IN') + '</span>',
      originalPriceHTML,
      discountHTML,
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  /* -------------------------------------------------------
     SORT DROPDOWN
  ------------------------------------------------------- */
  function initSort() {
    var sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', function () {
      activeSort = this.value;
      renderProducts(getSortedItems());
    });
  }

  function getSortedItems() {
    var items = allItems.slice();

    if (activeSort === 'price-asc') {
      items.sort(function (a, b) { return a.price - b.price; });
    } else if (activeSort === 'price-desc') {
      items.sort(function (a, b) { return b.price - a.price; });
    } else if (activeSort === 'discount') {
      items.sort(function (a, b) {
        var discA = a.originalPrice ? (1 - a.price / a.originalPrice) : 0;
        var discB = b.originalPrice ? (1 - b.price / b.originalPrice) : 0;
        return discB - discA;
      });
    }
    // 'default' keeps original array order (new arrivals)

    return items;
  }

  /* -------------------------------------------------------
     UPDATE PRODUCT COUNT LABEL
  ------------------------------------------------------- */
  function updateCount(n) {
    var countEl = document.getElementById('product-count');
    if (!countEl) return;
    countEl.textContent = n + ' Product' + (n !== 1 ? 's' : '');
  }

  /* -------------------------------------------------------
     WISHLIST TOGGLE (delegated — survives re-renders)
  ------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.wishlist-btn');
    if (!btn) return;
    btn.classList.toggle('active');
    var isActive = btn.classList.contains('active');
    btn.textContent = isActive ? '\u2665' : '\u2661'; // ♥ or ♡
    btn.setAttribute('aria-label', isActive ? 'Remove from wishlist' : 'Add to wishlist');
  });

  /* -------------------------------------------------------
     KEYBOARD ACCESSIBILITY FOR PRODUCT CARDS
     Called after each renderProducts() to cover new cards.
  ------------------------------------------------------- */
  function initCardKeyboard() {
    document.querySelectorAll('.product-card').forEach(function (card) {
      // Avoid double-binding by checking a sentinel attribute
      if (card.dataset.keybound) return;
      card.dataset.keybound = '1';
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  /* -------------------------------------------------------
     SCROLL REVEAL FOR DYNAMICALLY INJECTED CARDS
     shared.js runs initScrollReveal on DOMContentLoaded
     before listing.js injects cards, so we need to observe
     the new cards ourselves.
  ------------------------------------------------------- */
  function initScrollRevealForCards() {
    // Respect prefers-reduced-motion
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.querySelectorAll('.product-card.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    document.querySelectorAll('.product-card.reveal:not(.visible)').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -------------------------------------------------------
     ERROR STATE — shown if data fails to load
  ------------------------------------------------------- */
  function showError(msg) {
    var grid = document.getElementById('products-grid');
    if (grid) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:#6B6B6B;">'
        + '<h3 style="font-family:Georgia,serif;font-size:1.6rem;margin-bottom:8px;">Something went wrong</h3>'
        + '<p>' + escapeHTML(msg) + '</p>'
        + '<a href="index.html" style="display:inline-block;margin-top:24px;color:#6B0F1A;">Return to Home</a>'
        + '</div>';
    }
  }

  /* -------------------------------------------------------
     TINY ESCAPE HELPERS — prevent XSS from data values
  ------------------------------------------------------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, '&quot;');
  }

})();
