/* Interactive magazine engine
 * One script for three roles, chosen by <body data-mz-role>:
 *   shell  – magazine.html in folder mode: chrome + iframes per page
 *   page   – pagina-XX.html in folder mode: components, forwards keys to shell
 *   single – single-file mode: chrome + all pages as <section>s
 * Works from file:// (no fetch, no server). Shell<->page talk via postMessage.
 */
(function () {
  'use strict';

  /* ---------- UI labels ---------- */
  var I18N = {
    nl: { menu: 'Menu', contents: 'Inhoud', close: 'Sluiten', prev: 'Vorige pagina', next: 'Volgende pagina',
      page: 'Pagina', of: 'van', fullscreen: 'Volledig scherm', exitFullscreen: 'Volledig scherm verlaten',
      help: 'Hulp', cues: 'Toon interactief', cuesOff: 'Verberg interactief', shortcuts: 'Sneltoetsen',
      kPrevNext: 'Vorige / volgende pagina', kGridLR: 'Vorige / volgende sectie', kGridUD: 'Omhoog / omlaag binnen een sectie', kWalk: 'Alle pagina\'s op volgorde (clicker)', kHomeEnd: 'Eerste / laatste pagina', kMenu: 'Menu openen of sluiten',
      kCues: 'Interactieve elementen tonen', kFull: 'Volledig scherm', kHelp: 'Deze hulp', kEsc: 'Venster sluiten',
      swipe: 'Op een touchscreen: veeg naar links of rechts om te bladeren.',
      hint: 'Tip: druk op H voor sneltoetsen', prevImg: 'Vorige afbeelding', nextImg: 'Volgende afbeelding',
      slide: 'Dia', flip: 'Klik om om te draaien', more: 'Lees meer' },
    en: { menu: 'Menu', contents: 'Contents', close: 'Close', prev: 'Previous page', next: 'Next page',
      page: 'Page', of: 'of', fullscreen: 'Fullscreen', exitFullscreen: 'Exit fullscreen',
      help: 'Help', cues: 'Show interactive', cuesOff: 'Hide interactive', shortcuts: 'Keyboard shortcuts',
      kPrevNext: 'Previous / next page', kGridLR: 'Previous / next section', kGridUD: 'Up / down within a section', kWalk: 'Every page in order (clicker)', kHomeEnd: 'First / last page', kMenu: 'Open or close menu',
      kCues: 'Highlight interactive elements', kFull: 'Fullscreen', kHelp: 'This help', kEsc: 'Close window',
      swipe: 'On a touchscreen: swipe left or right to turn pages.',
      hint: 'Tip: press H for keyboard shortcuts', prevImg: 'Previous image', nextImg: 'Next image',
      slide: 'Slide', flip: 'Click to flip', more: 'Read more' },
    de: { menu: 'Menü', contents: 'Inhalt', close: 'Schließen', prev: 'Vorherige Seite', next: 'Nächste Seite',
      page: 'Seite', of: 'von', fullscreen: 'Vollbild', exitFullscreen: 'Vollbild beenden',
      help: 'Hilfe', cues: 'Interaktives zeigen', cuesOff: 'Interaktives ausblenden', shortcuts: 'Tastenkürzel',
      kPrevNext: 'Vorherige / nächste Seite', kHomeEnd: 'Erste / letzte Seite', kMenu: 'Menü öffnen oder schließen',
      kCues: 'Interaktive Elemente hervorheben', kFull: 'Vollbild', kHelp: 'Diese Hilfe', kEsc: 'Fenster schließen',
      swipe: 'Auf Touchscreens: nach links oder rechts wischen zum Blättern.',
      hint: 'Tipp: H drücken für Tastenkürzel', prevImg: 'Vorheriges Bild', nextImg: 'Nächstes Bild',
      slide: 'Folie', flip: 'Zum Umdrehen klicken', more: 'Weiterlesen' },
    fr: { menu: 'Menu', contents: 'Sommaire', close: 'Fermer', prev: 'Page précédente', next: 'Page suivante',
      page: 'Page', of: 'sur', fullscreen: 'Plein écran', exitFullscreen: 'Quitter le plein écran',
      help: 'Aide', cues: 'Afficher l’interactif', cuesOff: 'Masquer l’interactif', shortcuts: 'Raccourcis clavier',
      kPrevNext: 'Page précédente / suivante', kHomeEnd: 'Première / dernière page', kMenu: 'Ouvrir ou fermer le menu',
      kCues: 'Mettre en évidence les éléments interactifs', kFull: 'Plein écran', kHelp: 'Cette aide', kEsc: 'Fermer la fenêtre',
      swipe: 'Sur écran tactile : balayez vers la gauche ou la droite pour tourner les pages.',
      hint: 'Astuce : appuyez sur H pour les raccourcis', prevImg: 'Image précédente', nextImg: 'Image suivante',
      slide: 'Diapositive', flip: 'Cliquez pour retourner', more: 'Lire la suite' },
    es: { menu: 'Menú', contents: 'Índice', close: 'Cerrar', prev: 'Página anterior', next: 'Página siguiente',
      page: 'Página', of: 'de', fullscreen: 'Pantalla completa', exitFullscreen: 'Salir de pantalla completa',
      help: 'Ayuda', cues: 'Mostrar interactivos', cuesOff: 'Ocultar interactivos', shortcuts: 'Atajos de teclado',
      kPrevNext: 'Página anterior / siguiente', kHomeEnd: 'Primera / última página', kMenu: 'Abrir o cerrar el menú',
      kCues: 'Resaltar elementos interactivos', kFull: 'Pantalla completa', kHelp: 'Esta ayuda', kEsc: 'Cerrar ventana',
      swipe: 'En pantalla táctil: desliza a la izquierda o derecha para pasar página.',
      hint: 'Consejo: pulsa H para ver los atajos', prevImg: 'Imagen anterior', nextImg: 'Imagen siguiente',
      slide: 'Diapositiva', flip: 'Haz clic para girar', more: 'Leer más' }
  };

  var body = document.body;
  var role = body.getAttribute('data-mz-role') || 'single';
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var L = Object.assign({}, I18N.en, I18N[lang] || {});
  // Labels can be overridden per magazine (for languages not listed above).
  var cfg = readConfig();
  if (cfg.labels) Object.assign(L, cfg.labels);

  var NAV_KEYS = { ArrowLeft: 1, ArrowRight: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, m: 1, M: 1, i: 1, I: 1, f: 1, F: 1, h: 1, H: 1, '?': 1 };
  // nav = grid only: ↑/↓ move within a section, Space walks every page like PageDown
  var GRID_KEYS = { ArrowUp: 1, ArrowDown: 1, ' ': 1 };
  var INTERACTIVE = '.mz-cue,.mz-hotspot,[data-popup],[data-tip],[data-lightbox],[data-drawer],[data-goto],.mz-flip,.mz-acc-head,.mz-tab,.mz-carousel,.mz-reveal,.mz-zoom,.mz-svg-hover';

  var ICON = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
    unfull: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>',
    help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9M12 16.8v.2"/></svg>',
    hand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V12m0-2.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4.6 15.6a1.6 1.6 0 0 1 2.4-2.1L8 14.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
  };

  /* ---------- helpers ---------- */
  function qs(s, r) { return (r || document).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function readConfig() {
    var node = document.getElementById('mz-config');
    if (node) { try { return JSON.parse(node.textContent); } catch (e) { console.error('mz-config', e); } }
    return {};
  }
  function opt(name, fallback) {
    var o = cfg.options || {};
    if (o[name] != null) return o[name];
    var v = body.getAttribute('data-' + name);
    return v != null ? v : fallback;
  }
  function isTyping(t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var motion = opt('motion', 'calm');          // calm | lively | minimal
  var cuesMode = opt('cues', 'pulse');          // pulse | button | hover
  body.classList.add('mz-motion-' + motion, 'mz-cuesmode-' + cuesMode);
  if (reducedMotion()) body.classList.add('mz-reduced');

  /* =====================================================================
   * Components – everything that lives inside a page.
   * ctx.canvas : element whose box is the visible page area (overlays stay inside it)
   * ctx.layer  : element overlays are appended to
   * ctx.goto(n): jump to page n (1-based)
   * ===================================================================== */
  var openStack = [];      // open overlays (modal / lightbox / drawer)
  var tooltip = null;

  function canvasScale(ctx) {
    var r = ctx.canvas.getBoundingClientRect();
    return ctx.canvas.offsetWidth ? r.width / ctx.canvas.offsetWidth : 1;
  }
  // rect of element in unscaled canvas coordinates
  function rectInCanvas(node, ctx) {
    var c = ctx.canvas.getBoundingClientRect(), r = node.getBoundingClientRect(), s = canvasScale(ctx);
    return { left: (r.left - c.left) / s, top: (r.top - c.top) / s, width: r.width / s, height: r.height / s,
      right: (r.right - c.left) / s, bottom: (r.bottom - c.top) / s };
  }

  /* ----- overlays: popup, drawer, lightbox share one mechanism ----- */
  function openOverlay(kind, opts, ctx) {
    closeTooltip();
    var back = el('div', 'mz-overlay mz-overlay--' + kind);
    var box = el('div', 'mz-dialog mz-dialog--' + kind + (opts.size ? ' mz-size-' + opts.size : ''));
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    var head = el('div', 'mz-dialog-head');
    if (opts.title) {
      var h = el('h2', 'mz-dialog-title');
      h.textContent = opts.title;
      h.id = 'mz-dlg-' + Date.now();
      box.setAttribute('aria-labelledby', h.id);
      head.appendChild(h);
    } else if (opts.label) box.setAttribute('aria-label', opts.label);
    var x = el('button', 'mz-icon-btn mz-dialog-close', ICON.close);
    x.type = 'button';
    x.setAttribute('aria-label', L.close);
    x.title = L.close + ' (Esc)';
    head.appendChild(x);
    var content = el('div', 'mz-dialog-body');
    box.appendChild(head);
    box.appendChild(content);
    back.appendChild(box);
    ctx.layer.appendChild(back);

    var entry = { back: back, box: box, content: content, opener: opts.opener, onClose: opts.onClose, ctx: ctx, onKey: opts.onKey };
    openStack.push(entry);
    back.addEventListener('click', function (e) { if (e.target === back) closeOverlay(entry); });
    x.addEventListener('click', function () { closeOverlay(entry); });
    if (opts.fill) opts.fill(content, entry);
    requestAnimationFrame(function () { back.classList.add('mz-open'); });
    setTimeout(function () { x.focus({ preventScroll: true }); }, 30);
    body.classList.add('mz-has-overlay');
    return entry;
  }
  function closeOverlay(entry) {
    entry = entry || openStack[openStack.length - 1];
    if (!entry) return;
    var i = openStack.indexOf(entry);
    if (i < 0) return;
    openStack.splice(i, 1);
    entry.back.classList.remove('mz-open');
    entry.back.classList.add('mz-closing');
    var done = false;
    function finish() {
      if (done) return; done = true;
      if (entry.onClose) entry.onClose();
      if (entry.back.parentNode) entry.back.parentNode.removeChild(entry.back);
    }
    entry.back.addEventListener('transitionend', finish);
    setTimeout(finish, 400);
    if (!openStack.length) body.classList.remove('mz-has-overlay');
    if (entry.opener && entry.opener.focus) entry.opener.focus({ preventScroll: true });
  }
  function closeAllOverlays() { while (openStack.length) closeOverlay(openStack[openStack.length - 1]); }

  // Moves the popup's own children into the dialog and back on close,
  // so listeners/components inside a popup keep working.
  function openPopup(id, opener, ctx, kind) {
    var src = document.getElementById(id);
    if (!src) { console.warn('popup not found: #' + id); return; }
    var nodes = [];
    openOverlay(kind || 'popup', {
      title: src.getAttribute('data-title'),
      label: opener && (opener.getAttribute('aria-label') || opener.textContent.trim()),
      size: src.getAttribute('data-size'),
      opener: opener,
      fill: function (content) {
        while (src.firstChild) { nodes.push(src.firstChild); content.appendChild(src.firstChild); }
        initComponents(content, ctx, true);
      },
      onClose: function () { nodes.forEach(function (n) { src.appendChild(n); }); }
    }, ctx);
  }

  function openLightbox(trigger, ctx, scope) {
    var group = trigger.getAttribute('data-lightbox');
    var items = qsa('[data-lightbox="' + group + '"]', scope);
    var idx = Math.max(0, items.indexOf(trigger));
    openOverlay('lightbox', {
      label: L.slide, opener: trigger,
      fill: function (content, entry) {
        var fig = el('figure', 'mz-lb-figure');
        var img = el('img', 'mz-lb-img');
        var cap = el('figcaption', 'mz-lb-caption');
        fig.appendChild(img); fig.appendChild(cap); content.appendChild(fig);
        function show(i) {
          idx = (i + items.length) % items.length;
          var it = items[idx];
          var srcImg = it.tagName === 'IMG' ? it : qs('img', it);
          img.src = it.getAttribute('data-src') || (srcImg && (srcImg.currentSrc || srcImg.src)) || '';
          img.alt = (srcImg && srcImg.alt) || '';
          cap.textContent = it.getAttribute('data-caption') || img.alt || '';
          cap.hidden = !cap.textContent;
          if (count) count.textContent = (idx + 1) + ' / ' + items.length;
        }
        var count = null;
        if (items.length > 1) {
          var p = el('button', 'mz-icon-btn mz-lb-prev', ICON.prev), n = el('button', 'mz-icon-btn mz-lb-next', ICON.next);
          p.type = n.type = 'button';
          p.setAttribute('aria-label', L.prevImg); n.setAttribute('aria-label', L.nextImg);
          p.onclick = function () { show(idx - 1); }; n.onclick = function () { show(idx + 1); };
          count = el('div', 'mz-lb-count');
          content.appendChild(p); content.appendChild(n); content.appendChild(count);
          entry.onKey = function (k) {
            if (k === 'ArrowLeft') { show(idx - 1); return true; }
            if (k === 'ArrowRight') { show(idx + 1); return true; }
          };
          addSwipe(content, function (dir) { show(idx + dir); });
        }
        show(idx);
      }
    }, ctx);
  }

  /* ----- tooltip ----- */
  function showTooltip(target, ctx) {
    var text = target.getAttribute('data-tip');
    if (!text) return;
    if (!tooltip || tooltip.parentNode !== ctx.layer) {
      if (tooltip && tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      tooltip = el('div', 'mz-tooltip');
      tooltip.setAttribute('role', 'tooltip');
      ctx.layer.appendChild(tooltip);
    }
    tooltip.textContent = text;
    tooltip.classList.remove('mz-show', 'mz-below');
    tooltip.style.left = '0px'; tooltip.style.top = '0px';
    var r = rectInCanvas(target, ctx);
    var cw = ctx.canvas.offsetWidth, ch = ctx.canvas.offsetHeight;
    var tw = tooltip.offsetWidth, th = tooltip.offsetHeight, m = 12, gap = 12;
    var x = r.left + r.width / 2 - tw / 2;
    x = Math.max(m, Math.min(cw - tw - m, x));
    var y = r.top - th - gap, below = false;
    if (y < m) { y = r.bottom + gap; below = true; }
    if (y + th > ch - m) y = Math.max(m, ch - th - m);
    // the canvas may be scrolled (responsive mode); the layer is fixed to the viewport
    tooltip.style.left = Math.round(x) + 'px';
    tooltip.style.top = Math.round(y) + 'px';
    tooltip.style.setProperty('--arrow-x', Math.round(r.left + r.width / 2 - x) + 'px');
    tooltip.classList.toggle('mz-below', below);
    tooltip.classList.add('mz-show');
    tooltip._for = target;
  }
  function closeTooltip() { if (tooltip) { tooltip.classList.remove('mz-show'); tooltip._for = null; } }

  /* ----- swipe ----- */
  function addSwipe(node, cb) {
    var sx = 0, sy = 0, st = 0, active = false;
    node.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      active = true; sx = e.clientX; sy = e.clientY; st = Date.now();
    }, { passive: true });
    node.addEventListener('pointerup', function (e) {
      if (!active) return; active = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Date.now() - st < 800 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        e.stopPropagation();
        cb(dx < 0 ? 1 : -1);
      }
    });
    node.addEventListener('pointercancel', function () { active = false; });
  }

  /* ----- component init on a scope (page root or popup body) ----- */
  function initComponents(scope, ctx, inPopup) {
    if (scope._mzInit) return;
    scope._mzInit = true;

    // popups/drawers: hide sources, wire openers
    qsa('.mz-popup, .mz-drawer', scope).forEach(function (p) { p.hidden = true; });
    qsa('[data-popup]', scope).forEach(function (b) {
      makeClickable(b);
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function (e) { e.preventDefault(); openPopup(b.getAttribute('data-popup'), b, ctx); });
    });
    qsa('[data-drawer]', scope).forEach(function (b) {
      makeClickable(b);
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function (e) { e.preventDefault(); openPopup(b.getAttribute('data-drawer'), b, ctx, 'drawer'); });
    });

    // hotspots get an icon if empty
    qsa('.mz-hotspot', scope).forEach(function (h) {
      if (!h.innerHTML.trim()) h.innerHTML = '<span class="mz-hotspot-icon">' + ICON.plus + '</span>';
      if (h.tagName !== 'BUTTON') makeClickable(h);
      else h.type = 'button';
    });

    // tooltips
    qsa('[data-tip]', scope).forEach(function (t) {
      if (!t.hasAttribute('tabindex') && !/^(A|BUTTON)$/.test(t.tagName)) t.setAttribute('tabindex', '0');
      if (!t.getAttribute('aria-label') && !t.textContent.trim()) t.setAttribute('aria-label', t.getAttribute('data-tip'));
      t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') showTooltip(t, ctx); });
      t.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') closeTooltip(); });
      t.addEventListener('focus', function () { showTooltip(t, ctx); });
      t.addEventListener('blur', closeTooltip);
      t.addEventListener('pointerup', function (e) {
        // touch: tap toggles tooltip (unless element also opens something)
        if (e.pointerType !== 'mouse' && !t.matches('[data-popup],[data-drawer],[data-goto],[data-lightbox]')) {
          if (tooltip && tooltip._for === t && tooltip.classList.contains('mz-show')) closeTooltip(); else showTooltip(t, ctx);
        }
      });
    });

    // lightbox
    qsa('[data-lightbox]', scope).forEach(function (t) {
      makeClickable(t);
      t.addEventListener('click', function (e) { e.preventDefault(); openLightbox(t, ctx, scope); });
    });

    // jump links
    qsa('[data-goto]', scope).forEach(function (a) {
      makeClickable(a);
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (openStack.length) closeAllOverlays();
        ctx.goto(parseInt(a.getAttribute('data-goto'), 10));
      });
    });

    // accordions
    qsa('.mz-accordion', scope).forEach(function (acc) {
      var single = acc.hasAttribute('data-single');
      qsa('.mz-acc-item', acc).forEach(function (item, i) {
        var head = qs('.mz-acc-head', item), bodyEl = qs('.mz-acc-body', item);
        if (!head || !bodyEl) return;
        if (!bodyEl.firstElementChild || bodyEl.children.length !== 1 || !bodyEl.firstElementChild.classList.contains('mz-acc-inner')) {
          var inner = el('div', 'mz-acc-inner');
          while (bodyEl.firstChild) inner.appendChild(bodyEl.firstChild);
          bodyEl.appendChild(inner);
        }
        if (head.tagName !== 'BUTTON') makeClickable(head); else head.type = 'button';
        if (!qs('.mz-acc-chevron', head)) head.insertAdjacentHTML('beforeend', '<span class="mz-acc-chevron">' + ICON.chevron + '</span>');
        bodyEl.id = bodyEl.id || ('mz-acc-' + Math.random().toString(36).slice(2, 8));
        head.setAttribute('aria-controls', bodyEl.id);
        var open = item.classList.contains('mz-open');
        head.setAttribute('aria-expanded', open ? 'true' : 'false');
        head.addEventListener('click', function () {
          var willOpen = !item.classList.contains('mz-open');
          if (single && willOpen) qsa('.mz-acc-item.mz-open', acc).forEach(function (o) {
            o.classList.remove('mz-open'); var hh = qs('.mz-acc-head', o); if (hh) hh.setAttribute('aria-expanded', 'false');
          });
          item.classList.toggle('mz-open', willOpen);
          head.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
      });
    });

    // tabs
    qsa('.mz-tabs', scope).forEach(function (tabs) {
      var btns = qsa('.mz-tab', tabs);
      btns.forEach(function (b, i) {
        b.setAttribute('role', 'tab');
        if (b.tagName === 'BUTTON') b.type = 'button'; else makeClickable(b);
        var panel = document.getElementById(b.getAttribute('data-tab'));
        if (panel) { panel.setAttribute('role', 'tabpanel'); b.setAttribute('aria-controls', panel.id); }
        b.addEventListener('click', function () { selectTab(tabs, b); });
      });
      var list = qs('.mz-tablist', tabs); if (list) list.setAttribute('role', 'tablist');
      selectTab(tabs, qs('.mz-tab.mz-active', tabs) || btns[0]);
    });

    // flip cards
    qsa('.mz-flip', scope).forEach(function (f) {
      if (!qs('.mz-flip-inner', f)) {
        var inner = el('div', 'mz-flip-inner');
        while (f.firstChild) inner.appendChild(f.firstChild);
        f.appendChild(inner);
      }
      makeClickable(f);
      f.setAttribute('aria-pressed', 'false');
      if (!f.title) f.title = L.flip;
      f.addEventListener('click', function (e) {
        if (e.target.closest('a,[data-popup],[data-goto]') && e.target.closest('.mz-flip') === f && e.target !== f) return;
        var on = !f.classList.contains('mz-flipped');
        f.classList.toggle('mz-flipped', on);
        f.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });

    // reveal cards: hover/focus via CSS, tap toggles
    qsa('.mz-reveal', scope).forEach(function (r) {
      if (!r.hasAttribute('tabindex')) r.setAttribute('tabindex', '0');
      r.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') r.classList.toggle('mz-revealed'); });
    });

    // carousels
    qsa('.mz-carousel', scope).forEach(function (c) { initCarousel(c); });

    // entrance-animation delays
    qsa('[data-delay]', scope).forEach(function (n) { n.style.setProperty('--d', parseInt(n.getAttribute('data-delay'), 10) || 0); });
  }

  function makeClickable(n) {
    if (!/^(A|BUTTON)$/.test(n.tagName)) {
      if (!n.hasAttribute('tabindex')) n.setAttribute('tabindex', '0');
      if (!n.hasAttribute('role')) n.setAttribute('role', 'button');
      if (!n._mzKey) {
        n._mzKey = true;
        n.addEventListener('keydown', function (e) {
          if ((e.key === 'Enter' || e.key === ' ') && e.target === n) { e.preventDefault(); n.click(); }
        });
      }
    }
  }

  function selectTab(tabs, btn) {
    if (!btn) return;
    qsa('.mz-tab', tabs).forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('mz-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      var p = document.getElementById(b.getAttribute('data-tab'));
      if (p) { p.hidden = !on; p.classList.toggle('mz-active', on); }
    });
  }

  function initCarousel(c) {
    var slides = qsa('.mz-slide', c);
    if (!slides.length) return;
    var track = qs('.mz-track', c);
    if (!track) {
      track = el('div', 'mz-track');
      slides.forEach(function (s) { track.appendChild(s); });
      var vp = el('div', 'mz-viewport');
      vp.appendChild(track);
      c.insertBefore(vp, c.firstChild);
    }
    var idx = 0;
    var prev = el('button', 'mz-icon-btn mz-car-prev', ICON.prev), next = el('button', 'mz-icon-btn mz-car-next', ICON.next);
    prev.type = next.type = 'button';
    prev.setAttribute('aria-label', L.prevImg); next.setAttribute('aria-label', L.nextImg);
    var dots = el('div', 'mz-car-dots');
    slides.forEach(function (s, i) {
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' / ' + slides.length);
      var d = el('button', 'mz-car-dot');
      d.type = 'button';
      d.setAttribute('aria-label', L.slide + ' ' + (i + 1));
      d.onclick = function () { go(i); };
      dots.appendChild(d);
    });
    c.appendChild(prev); c.appendChild(next); c.appendChild(dots);
    c.setAttribute('aria-roledescription', 'carousel');
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * idx) + '%)';
      qsa('.mz-car-dot', dots).forEach(function (d, j) { d.classList.toggle('mz-active', j === idx); d.setAttribute('aria-current', j === idx ? 'true' : 'false'); });
      slides.forEach(function (s, j) { s.setAttribute('aria-hidden', j === idx ? 'false' : 'true'); });
    }
    prev.onclick = function () { go(idx - 1); };
    next.onclick = function () { go(idx + 1); };
    addSwipe(c, function (dir) { go(idx + dir); });
    go(0);
  }

  // restart entrance animations on a page root
  function playEntrance(rootEl) {
    rootEl.classList.remove('mz-in');
    void rootEl.offsetWidth;
    rootEl.classList.add('mz-in');
  }

  /* overlay-first key handling; returns true if consumed */
  function overlayKey(e) {
    var top = openStack[openStack.length - 1];
    if (!top) return false;
    if (e.key === 'Escape') { closeOverlay(top); e.preventDefault(); return true; }
    if (top.onKey && top.onKey(e.key)) { e.preventDefault(); return true; }
    if (e.key === 'Tab') trapFocus(e, top.box);
    // while an overlay is open, page navigation keys are swallowed
    if (NAV_KEYS[e.key]) { e.preventDefault(); return true; }
    return true;
  }
  function trapFocus(e, box) {
    var f = qsa('button,[href],[tabindex]:not([tabindex="-1"]),input,select,textarea', box).filter(function (n) { return n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  }

  function setCues(rootEl, on) { rootEl.classList.toggle('mz-cues-on', !!on); }

  /* =====================================================================
   * ROLE: page (folder mode, inside an iframe)
   * ===================================================================== */
  if (role === 'page') {
    var embedded = window.parent !== window;
    if (!embedded) {
      // opened directly: show it inside the magazine instead
      var shellFile = body.getAttribute('data-shell') || 'magazine.html';
      location.replace(shellFile + '#' + (body.getAttribute('data-index') || '1'));
      return;
    }
    var layer = el('div', 'mz-layer');
    var gridNav = false;   // set by the shell's 'enter' message when nav = grid
    body.appendChild(layer);
    var pageRoot = qs('.mz-page') || body;
    var pctx = {
      canvas: body, layer: layer,
      goto: function (n) { parent.postMessage({ mz: 'goto', page: n }, '*'); }
    };
    initComponents(pageRoot, pctx);
    window.addEventListener('message', function (e) {
      if (e.source !== parent || !e.data || !e.data.mz) return;
      var d = e.data;
      if (d.mz === 'cues') setCues(body, d.on);
      if (d.mz === 'enter') { setCues(body, d.cues); gridNav = !!d.grid; playEntrance(pageRoot); }
      if (d.mz === 'closeOverlays') closeAllOverlays();
    });
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (overlayKey(e)) return;
      if (NAV_KEYS[e.key] || (gridNav && GRID_KEYS[e.key])) { e.preventDefault(); parent.postMessage({ mz: 'key', key: e.key }, '*'); }
    });
    addSwipe(body, function (dir) {
      if (openStack.length) return;
      parent.postMessage({ mz: 'nav', dir: dir }, '*');
    });
    // a click inside the page closes the shell's menu
    document.addEventListener('pointerdown', function (e) {
      parent.postMessage({ mz: 'pagepointer' }, '*');
      if (tooltip && tooltip._for && !tooltip._for.contains(e.target)) closeTooltip();
    });
    parent.postMessage({ mz: 'ready', index: parseInt(body.getAttribute('data-index'), 10) }, '*');
    // exposed for automated tests
    window.MZ = { openStack: openStack, closeAll: closeAllOverlays };
    return;
  }

  /* =====================================================================
   * ROLE: shell / single – chrome, navigation, transitions
   * ===================================================================== */
  var pages = cfg.pages || [];
  var single = role === 'single';
  var layout = opt('layout', 'canvas');          // canvas | spread | responsive
  var navMode = opt('nav', 'menu');              // menu | thumbs | arrows | grid
  var grid = navMode === 'grid';
  var transition = opt('transition', 'slide');   // slide | flip | fade | none
  var progressMode = opt('progress', 'both');    // both | numbers | none
  if (motion === 'minimal' && transition !== 'none') transition = 'fade';
  if (reducedMotion()) transition = 'none';
  var W = layout === 'responsive' ? 0 : 1920, H = layout === 'responsive' ? 0 : 1080;
  var DUR = { calm: 650, lively: 560, minimal: 320 }[motion] || 600;
  if (transition === 'flip') DUR += 250;

  body.classList.add('mz-shell', 'mz-layout-' + layout, 'mz-nav-' + navMode, 'mz-tr-' + transition, 'mz-progress-' + progressMode);
  document.documentElement.style.setProperty('--mz-dur', DUR + 'ms');

  var cur = -1, cuesOn = false;
  var sections = single ? qsa('.mz-page', qs('#mz-pages') || body) : [];
  if (single && !pages.length) pages = sections.map(function (s, i) { return { title: s.getAttribute('data-title') || (L.page + ' ' + (i + 1)) }; });
  var total = pages.length;

  /* ----- build chrome ----- */
  var top = el('header', 'mz-topbar');
  var btnMenu = el('button', 'mz-btn mz-btn-menu', ICON.menu + '<span>' + L.menu + '</span>');
  btnMenu.setAttribute('aria-expanded', 'false');
  btnMenu.setAttribute('aria-controls', 'mz-menu');
  btnMenu.title = L.menu + ' (M)';
  var titleEl = el('div', 'mz-title');
  titleEl.textContent = cfg.title || document.title;
  var spacer = el('div', 'mz-spacer');
  var btnCues = el('button', 'mz-btn mz-btn-cues', ICON.hand + '<span>' + L.cues + '</span>');
  btnCues.setAttribute('aria-pressed', 'false');
  btnCues.title = L.cues + ' (I)';
  var btnHelp = el('button', 'mz-icon-btn mz-btn-help', ICON.help);
  btnHelp.setAttribute('aria-label', L.help); btnHelp.title = L.help + ' (H)';
  var btnFull = el('button', 'mz-icon-btn mz-btn-full', ICON.full);
  btnFull.setAttribute('aria-label', L.fullscreen); btnFull.title = L.fullscreen + ' (F)';
  [btnMenu, btnCues, btnHelp, btnFull].forEach(function (b) { b.type = 'button'; });
  top.appendChild(btnMenu); top.appendChild(titleEl); top.appendChild(spacer);
  if (cuesMode !== 'hover') top.appendChild(btnCues);
  top.appendChild(btnHelp); top.appendChild(btnFull);

  var stage = el('main', 'mz-stage');
  var canvas = qs('#mz-canvas') || el('div');
  canvas.id = 'mz-canvas';
  canvas.classList.add('mz-canvas');
  var pagesWrap = qs('#mz-pages') || el('div');
  pagesWrap.id = 'mz-pages';
  pagesWrap.classList.add('mz-pages');
  canvas.appendChild(pagesWrap);
  var layer = el('div', 'mz-layer');
  canvas.appendChild(layer);
  stage.appendChild(canvas);

  var arrowPrev = el('button', 'mz-arrow mz-arrow-prev', ICON.prev), arrowNext = el('button', 'mz-arrow mz-arrow-next', ICON.next);
  arrowPrev.setAttribute('aria-label', L.prev); arrowNext.setAttribute('aria-label', L.next);
  arrowPrev.title = L.prev + ' (←)'; arrowNext.title = L.next + ' (→)';
  arrowPrev.type = arrowNext.type = 'button';
  stage.appendChild(arrowPrev); stage.appendChild(arrowNext);
  // grid: a small "more below" button when the current section has a page under this one
  var arrowDown = null;
  if (grid) {
    arrowDown = el('button', 'mz-arrow mz-arrow-down', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>');
    arrowDown.type = 'button'; arrowDown.setAttribute('aria-label', L.kGridUD); arrowDown.title = L.kGridUD + ' (↓)';
    stage.appendChild(arrowDown);
  }

  var bar = el('footer', 'mz-pagebar');
  var pnum = el('div', 'mz-pagenum');
  pnum.setAttribute('aria-live', 'polite');
  var prog = el('div', 'mz-progress', '<div class="mz-progress-fill"></div>');
  prog.setAttribute('role', 'progressbar');
  prog.setAttribute('aria-valuemin', '1'); prog.setAttribute('aria-valuemax', String(total));
  var thumbs = null;
  if (navMode === 'thumbs') {
    thumbs = el('nav', 'mz-thumbs');
    thumbs.setAttribute('aria-label', L.contents);
    pages.forEach(function (p, i) {
      var b = el('button', 'mz-thumb');
      b.type = 'button';
      b.innerHTML = '<span class="mz-thumb-img"' + (p.thumb ? ' data-thumb' : '') + '></span><span class="mz-thumb-num">' + (i + 1) + '</span>';
      if (p.thumb) qs('.mz-thumb-img', b).style.backgroundImage = 'url("' + p.thumb + '")';
      b.title = p.title || '';
      b.setAttribute('aria-label', L.page + ' ' + (i + 1) + (p.title ? ': ' + p.title : ''));
      b.onclick = function () { go(i); };
      thumbs.appendChild(b);
    });
    bar.appendChild(thumbs);
  }
  var barLine = el('div', 'mz-barline');
  var barPrev = el('button', 'mz-icon-btn mz-bar-prev', ICON.prev), barNext = el('button', 'mz-icon-btn mz-bar-next', ICON.next);
  barPrev.type = barNext.type = 'button';
  barPrev.setAttribute('aria-label', L.prev); barNext.setAttribute('aria-label', L.next);
  barPrev.title = L.prev + ' (←)'; barNext.title = L.next + ' (→)';
  barLine.appendChild(barPrev); barLine.appendChild(pnum); barLine.appendChild(prog); barLine.appendChild(barNext);
  bar.appendChild(barLine);

  // menu drawer (TOC, sections expandable)
  var menuBack = el('div', 'mz-menu-back');
  var menu = el('nav', 'mz-menu');
  menu.id = 'mz-menu';
  menu.setAttribute('aria-label', L.contents);
  menu.setAttribute('aria-hidden', 'true');
  var mh = el('div', 'mz-menu-head', '<h2>' + L.contents + '</h2>');
  var menuClose = el('button', 'mz-icon-btn', ICON.close);
  menuClose.type = 'button'; menuClose.setAttribute('aria-label', L.close);
  mh.appendChild(menuClose);
  menu.appendChild(mh);
  var tocList = el('ol', 'mz-toc');
  var groups = {}, tocLinks = [];
  pages.forEach(function (p, i) {
    var li = el('li', 'mz-toc-item');
    var a = el('button', 'mz-toc-link');
    a.type = 'button';
    a.innerHTML = '<span class="mz-toc-num">' + pad(i + 1) + '</span><span class="mz-toc-title"></span>';
    qs('.mz-toc-title', a).textContent = p.title || (L.page + ' ' + (i + 1));
    a.onclick = function () { go(i); toggleMenu(false); };
    tocLinks.push(a);
    li.appendChild(a);
    if (p.section) {
      var g = groups[p.section];
      if (!g) {
        g = groups[p.section] = el('li', 'mz-toc-group mz-open');
        var gh = el('button', 'mz-toc-group-head', '<span></span>' + ICON.chevron);
        gh.type = 'button';
        qs('span', gh).textContent = p.section;
        gh.setAttribute('aria-expanded', 'true');
        gh.onclick = function () {
          var o = !g.classList.contains('mz-open');
          g.classList.toggle('mz-open', o); gh.setAttribute('aria-expanded', o ? 'true' : 'false');
        };
        g.appendChild(gh);
        g._list = el('ol', 'mz-toc-sub');
        g._wrap = el('div', 'mz-toc-sub-wrap');
        var inner = el('div', 'mz-toc-sub-inner');
        inner.appendChild(g._list); g._wrap.appendChild(inner);
        g.appendChild(g._wrap);
        tocList.appendChild(g);
      }
      g._list.appendChild(li);
    } else tocList.appendChild(li);
  });
  menu.appendChild(tocList);

  // help overlay
  var help = el('div', 'mz-help');
  help.setAttribute('role', 'dialog');
  help.setAttribute('aria-modal', 'true');
  help.setAttribute('aria-label', L.shortcuts);
  help.innerHTML = '<div class="mz-help-box"><div class="mz-help-head"><h2>' + L.shortcuts + '</h2></div>' +
    '<dl class="mz-keys">' +
    (grid
      ? '<dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>' + L.kGridLR + '</dd>' +
        '<dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>' + L.kGridUD + '</dd>' +
        '<dt><kbd>PgDn</kbd> <kbd>Space</kbd></dt><dd>' + L.kWalk + '</dd>'
      : '<dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>' + L.kPrevNext + '</dd>') +
    '<dt><kbd>Home</kbd> <kbd>End</kbd></dt><dd>' + L.kHomeEnd + '</dd>' +
    '<dt><kbd>M</kbd></dt><dd>' + L.kMenu + '</dd>' +
    '<dt><kbd>I</kbd></dt><dd>' + L.kCues + '</dd>' +
    '<dt><kbd>F</kbd></dt><dd>' + L.kFull + '</dd>' +
    '<dt><kbd>H</kbd></dt><dd>' + L.kHelp + '</dd>' +
    '<dt><kbd>Esc</kbd></dt><dd>' + L.kEsc + '</dd>' +
    '</dl><p class="mz-help-swipe">' + L.swipe + '</p></div>';
  var helpClose = el('button', 'mz-icon-btn mz-help-close', ICON.close);
  helpClose.type = 'button'; helpClose.setAttribute('aria-label', L.close);
  qs('.mz-help-head', help).appendChild(helpClose);

  var toast = el('div', 'mz-toast');
  toast.textContent = L.hint;

  body.insertBefore(top, body.firstChild);
  body.appendChild(stage);
  body.appendChild(bar);
  body.appendChild(menuBack);
  body.appendChild(menu);
  body.appendChild(help);
  body.appendChild(toast);

  /* ----- scaling ----- */
  var scale = 1;
  function fit() {
    if (!W) { canvas.style.width = ''; canvas.style.height = ''; canvas.style.transform = ''; return; }
    var sw = stage.clientWidth, sh = stage.clientHeight, m = window.innerWidth < 700 ? 0 : 16;
    scale = Math.min((sw - m * 2) / W, (sh - m * 2) / H);
    if (!(scale > 0)) scale = 0.1;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.style.transform = 'translate(-50%,-50%) scale(' + scale + ')';
    body.style.setProperty('--mz-scale', scale);
  }
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', function () { updateFullBtn(); fit(); });
  document.addEventListener('webkitfullscreenchange', function () { updateFullBtn(); fit(); });

  var sctx = { canvas: canvas, layer: layer, goto: function (n) { go(n - 1); } };

  /* ----- navigation ----- */
  var frames = [];   // folder mode: current iframe(s)
  var navToken = 0;

  function updateUI() {
    pnum.innerHTML = '<span class="mz-pn-label">' + L.page + '</span> <b>' + (cur + 1) + '</b> <span class="mz-pn-of">' + L.of + '</span> ' + total;
    qs('.mz-progress-fill', prog).style.transform = 'scaleX(' + (total ? (cur + 1) / total : 0) + ')';
    prog.setAttribute('aria-valuenow', String(cur + 1));
    [arrowPrev, barPrev].forEach(function (b) { b.disabled = cur <= 0; });
    [arrowNext, barNext].forEach(function (b) { b.disabled = cur >= total - 1; });
    if (arrowDown) arrowDown.hidden = !hasBelow();
    tocLinks.forEach(function (a, i) {
      a.classList.toggle('mz-current', i === cur);
      if (i === cur) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (thumbs) qsa('.mz-thumb', thumbs).forEach(function (t, i) {
      t.classList.toggle('mz-current', i === cur);
      if (i === cur) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    var t = pages[cur] && pages[cur].title;
    document.title = (cfg.title || '') + (t ? ' · ' + t : '');
    if (history.replaceState) history.replaceState(null, '', '#' + (cur + 1));
    else location.hash = String(cur + 1);
  }

  function animate(incoming, outgoing, dir, done) {
    var tr = transition;
    if (cur === -1 || tr === 'none' || !outgoing) {
      if (outgoing) outgoing.classList.remove('mz-current');
      incoming.classList.add('mz-current');
      done(); return;
    }
    var d = dir > 0 ? 'next' : 'prev';
    incoming.classList.add('mz-current', 'mz-enter', 'mz-enter-' + d);
    outgoing.classList.add('mz-leave', 'mz-leave-' + d);
    canvas.classList.add('mz-animating');
    setTimeout(function () {
      incoming.classList.remove('mz-enter', 'mz-enter-' + d);
      outgoing.classList.remove('mz-current', 'mz-leave', 'mz-leave-' + d);
      canvas.classList.remove('mz-animating');
      done();
    }, DUR + 30);
  }

  function go(n, opts) {
    if (!total) return;
    n = Math.max(0, Math.min(total - 1, n));
    if (n === cur) return;
    var dir = n > cur ? 1 : -1;
    closeAllOverlays(); closeTooltip();
    var token = ++navToken;
    if (single) {
      var inc = sections[n], out = sections[cur];
      qsa('.mz-page.mz-leave, .mz-page.mz-enter', pagesWrap).forEach(function (s) {
        s.className = s.className.replace(/\bmz-(enter|leave)(-\w+)?\b/g, '').trim();
        if (s !== out) s.classList.remove('mz-current');
      });
      sections.forEach(function (s) { s.setAttribute('aria-hidden', s === inc ? 'false' : 'true'); s.inert = s !== inc; });
      setCues(inc, cuesOn);
      playEntrance(inc);
      var prevCur = cur;
      cur = n; updateUI();
      animate(inc, prevCur >= 0 ? out : null, dir, function () {});
      return;
    }
    // folder mode
    frames.filter(function (f) { return f._pending; }).forEach(function (f) { f.remove(); });
    frames = frames.filter(function (f) { return !f._pending; });
    var frame = document.createElement('iframe');
    frame.className = 'mz-frame mz-page';
    frame.title = pages[n].title || (L.page + ' ' + (n + 1));
    frame._pending = true;
    frame._index = n;
    frame.setAttribute('tabindex', '-1');
    var started = false;
    function start() {
      if (started || token !== navToken) return;
      started = true;
      frame._pending = false;
      var out = frames.filter(function (f) { return f !== frame; });
      var outgoing = out[out.length - 1];
      try { frame.contentWindow.postMessage({ mz: 'enter', cues: cuesOn, grid: grid }, '*'); } catch (e) {}
      var prevCur = cur;
      cur = n; updateUI();
      animate(frame, prevCur >= 0 ? outgoing : null, dir, function () {
        out.forEach(function (f) { f.remove(); });
        frames = frames.filter(function (f) { return out.indexOf(f) < 0; });
      });
    }
    frame._start = start;
    frame.addEventListener('load', function () { setTimeout(start, 60); });
    setTimeout(start, 1500);   // safety: never get stuck if 'ready' is lost
    frame.src = pages[n].file;
    frames.push(frame);
    pagesWrap.appendChild(frame);
  }

  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }

  /* grid navigation: consecutive pages with the same `section` form one column.
     ←/→ go to the first page of the previous/next section, ↑/↓ move inside a section,
     PageUp/PageDown and Space walk every page in order (presenter clickers send PageDown). */
  function sectionOf(i) { return (pages[i] && pages[i].section) || ('#' + i); }
  function sectionStart(i) { while (i > 0 && sectionOf(i - 1) === sectionOf(i)) i--; return i; }
  function gridRight() { var i = cur; while (i < total - 1 && sectionOf(i + 1) === sectionOf(cur)) i++; if (i < total - 1) go(i + 1); }
  function gridLeft() { var s = sectionStart(cur); if (s > 0) go(sectionStart(s - 1)); }
  function gridDown() { if (cur < total - 1 && sectionOf(cur + 1) === sectionOf(cur)) go(cur + 1); }
  function gridUp() { if (cur > 0 && sectionOf(cur - 1) === sectionOf(cur)) go(cur - 1); }
  function hasBelow() { return grid && cur < total - 1 && sectionOf(cur + 1) === sectionOf(cur); }

  /* ----- menu, help, cues, fullscreen ----- */
  function toggleMenu(force) {
    var open = force != null ? force : !body.classList.contains('mz-menu-open');
    body.classList.toggle('mz-menu-open', open);
    btnMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menu.inert = !open;
    if (open) { closeHelp(); var c = qs('.mz-current', menu) || qs('button', menu); if (c) setTimeout(function () { c.focus({ preventScroll: false }); }, 50); }
    else if (menu.contains(document.activeElement)) btnMenu.focus();
  }
  function toggleHelp(force) {
    var open = force != null ? force : !body.classList.contains('mz-help-open');
    body.classList.toggle('mz-help-open', open);
    if (open) { toggleMenu(false); setTimeout(function () { helpClose.focus(); }, 50); }
  }
  function closeHelp() { body.classList.remove('mz-help-open'); }
  function toggleCues(force) {
    cuesOn = force != null ? force : !cuesOn;
    btnCues.classList.toggle('mz-active', cuesOn);
    btnCues.setAttribute('aria-pressed', cuesOn ? 'true' : 'false');
    qs('span', btnCues).textContent = cuesOn ? L.cuesOff : L.cues;
    if (single) sections.forEach(function (s) { setCues(s, cuesOn); });
    else frames.forEach(function (f) { try { f.contentWindow.postMessage({ mz: 'cues', on: cuesOn }, '*'); } catch (e) {} });
  }
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function toggleFull() {
    var d = document.documentElement;
    if (fsElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (d.requestFullscreen) d.requestFullscreen().catch(function () {});
    else if (d.webkitRequestFullscreen) d.webkitRequestFullscreen();
  }
  function updateFullBtn() {
    var on = !!fsElement();
    btnFull.innerHTML = on ? ICON.unfull : ICON.full;
    btnFull.setAttribute('aria-label', on ? L.exitFullscreen : L.fullscreen);
    btnFull.title = (on ? L.exitFullscreen : L.fullscreen) + ' (F)';
  }

  btnMenu.onclick = function () { toggleMenu(); };
  menuClose.onclick = function () { toggleMenu(false); };
  menuBack.onclick = function () { toggleMenu(false); };
  btnHelp.onclick = function () { toggleHelp(); };
  helpClose.onclick = function () { toggleHelp(false); };
  help.addEventListener('click', function (e) { if (e.target === help) toggleHelp(false); });
  btnCues.onclick = function () { toggleCues(); };
  btnFull.onclick = toggleFull;
  arrowPrev.onclick = barPrev.onclick = prev;
  arrowNext.onclick = barNext.onclick = next;
  if (arrowDown) arrowDown.onclick = gridDown;

  function handleKey(key) {
    switch (key) {
      case 'ArrowLeft': grid ? gridLeft() : prev(); break;
      case 'ArrowRight': grid ? gridRight() : next(); break;
      case 'PageUp': prev(); break;
      case 'PageDown': case ' ': next(); break;
      case 'ArrowDown': gridDown(); break;
      case 'ArrowUp': gridUp(); break;
      case 'Home': go(0); break;
      case 'End': go(total - 1); break;
      case 'm': case 'M': toggleMenu(); break;
      case 'i': case 'I': toggleCues(); break;
      case 'f': case 'F': toggleFull(); break;
      case 'h': case 'H': case '?': toggleHelp(); break;
      case 'Escape':
        if (body.classList.contains('mz-help-open')) toggleHelp(false);
        else if (body.classList.contains('mz-menu-open')) toggleMenu(false);
        break;
    }
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
    if (overlayKey(e)) return;
    if (e.key === 'Escape' || NAV_KEYS[e.key] || (grid && GRID_KEYS[e.key])) {
      // inside the menu, arrows should not turn pages behind it
      if (body.classList.contains('mz-menu-open') && /Arrow|Page|Home|End/.test(e.key)) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') return;
      }
      if (body.classList.contains('mz-help-open') && e.key !== 'Escape' && !/^[hH?]$/.test(e.key)) { toggleHelp(false); }
      e.preventDefault();
      handleKey(e.key);
    } else if (e.key === 'Tab' && body.classList.contains('mz-menu-open')) trapFocus(e, menu);
  });

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !d.mz) return;
    var fromFrame = frames.some(function (f) { return f.contentWindow === e.source; });
    if (!fromFrame) return;
    if (d.mz === 'key') {
      if (body.classList.contains('mz-help-open') && !/^[hH?]$/.test(d.key)) toggleHelp(false);
      handleKey(d.key);
    }
    else if (d.mz === 'nav') { d.dir > 0 ? next() : prev(); }
    else if (d.mz === 'goto') go(d.page - 1);
    else if (d.mz === 'pagepointer') { toggleMenu(false); closeHelp(); }
    else if (d.mz === 'ready') {
      var f = frames.filter(function (fr) { return fr.contentWindow === e.source; })[0];
      if (f && f._pending && f._start) f._start();
    }
  });

  if (single) {
    sections.forEach(function (s) { initComponents(s, sctx); });
    addSwipe(stage, function (dir) { if (!openStack.length) dir > 0 ? next() : prev(); });
    document.addEventListener('pointerdown', function (e) {
      if (tooltip && tooltip._for && !tooltip._for.contains(e.target)) closeTooltip();
    });
  } else {
    addSwipe(stage, function (dir) { dir > 0 ? next() : prev(); });
  }
  window.addEventListener('hashchange', function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (n && n - 1 !== cur) go(n - 1);
  });

  menu.inert = true;
  fit();
  var startAt = parseInt((location.hash || '').slice(1), 10);
  go(startAt > 0 ? startAt - 1 : 0);
  try {
    if (!sessionStorage.getItem('mz-hint')) {
      setTimeout(function () { toast.classList.add('mz-show'); }, 900);
      setTimeout(function () { toast.classList.remove('mz-show'); }, 5200);
      sessionStorage.setItem('mz-hint', '1');
    }
  } catch (e) {
    setTimeout(function () { toast.classList.add('mz-show'); }, 900);
    setTimeout(function () { toast.classList.remove('mz-show'); }, 5200);
  }

  // exposed for automated tests
  window.MZ = { go: go, next: next, prev: prev, grid: grid, current: function () { return cur; }, total: total,
    frames: function () { return frames; }, openStack: openStack, toggleMenu: toggleMenu, toggleCues: toggleCues,
    toggleHelp: toggleHelp, closeAll: closeAllOverlays, single: single, duration: DUR };
})();


/* =====================================================================
   CUSTOM – widgets made for this magazine
   ===================================================================== */
/* ==== GRASS magazine: custom interactive widgets ==== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function once(el, key) { if (!el || el['_g_' + key]) return false; el['_g_' + key] = 1; return true; }
  // run cb each time the page (root) gets its entrance class
  function onEnter(cb) {
    $$('.mz-page').forEach(function (pg) {
      var was = pg.classList.contains('mz-in');
      new MutationObserver(function () {
        var is = pg.classList.contains('mz-in');
        if (is && !was) cb(pg);
        was = is;
      }).observe(pg, { attributes: true, attributeFilter: ['class'] });
      if (was) cb(pg);
    });
  }
  // seeded random
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(c1, c2, t) { var a = hex(c1), b = hex(c2); return 'rgb(' + Math.round(lerp(a[0], b[0], t)) + ',' + Math.round(lerp(a[1], b[1], t)) + ',' + Math.round(lerp(a[2], b[2], t)) + ')'; }
  function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }

  /* ---------- p03: before/after slider ---------- */
  $$('.ba').forEach(function (ba) {
    if (!once(ba, 'ba')) return;
    function set(p) { p = clamp(p, 0, 100); ba.style.setProperty('--x', p + '%'); ba.setAttribute('aria-valuenow', Math.round(p)); }
    function at(e) { var r = ba.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
    var drag = false;
    ba.addEventListener('pointerdown', function (e) { drag = true; ba.setPointerCapture(e.pointerId); at(e); e.stopPropagation(); });
    ba.addEventListener('pointermove', function (e) { if (drag) { at(e); e.stopPropagation(); } });
    ba.addEventListener('pointerup', function () { drag = false; });
    ba.addEventListener('keydown', function (e) {
      var v = parseFloat(ba.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { set(v + (e.key === 'ArrowLeft' ? -5 : 5)); e.preventDefault(); e.stopPropagation(); }
    });
    // little intro sweep on enter
    onEnter(function () {
      if (reduced) return set(50);
      var t0 = performance.now();
      (function sweep(now) { var k = Math.min(1, (now - t0) / 2200); set(50 + Math.sin(k * Math.PI * 2) * 32 * (1 - k)); if (k < 1) requestAnimationFrame(sweep); })(t0);
    });
  });

  /* ---------- p04: 10% crowd ---------- */
  (function () {
    var btn = $('#p04-show'), crowd = $('#p04-crowd');
    if (!btn || !once(btn, 'c')) return;
    $$('i', crowd).forEach(function (d, i) { d.style.transitionDelay = (i * 6) + 'ms'; });
    function few() { crowd.classList.remove('all'); btn.textContent = 'Toon iedereen'; }
    btn.addEventListener('click', function () {
      var on = crowd.classList.toggle('all');
      btn.textContent = on ? 'Toon de kleine groep' : 'Toon iedereen';
    });
    onEnter(few); few();
  })();

  /* ---------- p05: illustrative network ---------- */
  (function () {
    var svg = $('#p05-net'); if (!svg || !once(svg, 'n')) return;
    var NS = 'http://www.w3.org/2000/svg', r = rng(7), nodes = [], edges = [];
    for (var i = 0; i < 30; i++) nodes.push({ x: 80 + r() * 840, y: 60 + r() * 440, r: 6 + r() * 12, ph: r() * 6.28 });
    nodes.forEach(function (a, i) {
      var d = nodes.map(function (b, j) { return { j: j, d: Math.hypot(a.x - b.x, a.y - b.y) }; }).sort(function (p, q) { return p.d - q.d; });
      for (var k = 1; k <= 2; k++) { var j = d[k].j; if (!edges.some(function (e) { return (e.a === i && e.b === j) || (e.a === j && e.b === i); })) edges.push({ a: i, b: j, t: r() }); }
    });
    var gE = document.createElementNS(NS, 'g'), gP = document.createElementNS(NS, 'g'), gN = document.createElementNS(NS, 'g');
    svg.appendChild(gE); svg.appendChild(gP); svg.appendChild(gN);
    edges.forEach(function (e) { var l = document.createElementNS(NS, 'line'); e.el = l; gE.appendChild(l); var p = document.createElementNS(NS, 'circle'); p.setAttribute('r', 4); e.p = p; gP.appendChild(p); });
    nodes.forEach(function (n, i) {
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', n.r); n.el = c; gN.appendChild(c);
      c.style.cursor = 'pointer';
      c.addEventListener('mouseenter', function () { edges.forEach(function (e) { e.hot = e.a === i || e.b === i; }); n.hot = 1; });
      c.addEventListener('mouseleave', function () { edges.forEach(function (e) { e.hot = 0; }); n.hot = 0; });
    });
    function neg() { var t = $('.mz-tab[data-tab="p05-neg"]'); return t && t.classList.contains('mz-active'); }
    var last = 0;
    function frame(now) {
      requestAnimationFrame(frame);
      if (now - last < 33) return; last = now;
      var N = neg(), col = N ? '#E64823' : '#2E9C74', acc = N ? '#F8931D' : '#FFCA08', s = now / 1000;
      nodes.forEach(function (n) {
        n.cx = n.x + Math.sin(s * .6 + n.ph) * 10; n.cy = n.y + Math.cos(s * .5 + n.ph) * 10;
        n.el.setAttribute('cx', n.cx); n.el.setAttribute('cy', n.cy);
        n.el.setAttribute('fill', n.hot ? acc : col); n.el.setAttribute('fill-opacity', n.hot ? 1 : .85);
      });
      edges.forEach(function (e) {
        var a = nodes[e.a], b = nodes[e.b];
        e.el.setAttribute('x1', a.cx); e.el.setAttribute('y1', a.cy); e.el.setAttribute('x2', b.cx); e.el.setAttribute('y2', b.cy);
        e.el.setAttribute('stroke', e.hot ? acc : col); e.el.setAttribute('stroke-opacity', e.hot ? .9 : .28); e.el.setAttribute('stroke-width', e.hot ? 4 : 2);
        e.t = (e.t + (N ? .012 : .008)) % 1;
        e.p.setAttribute('cx', lerp(a.cx, b.cx, e.t)); e.p.setAttribute('cy', lerp(a.cy, b.cy, e.t)); e.p.setAttribute('fill', acc);
      });
    }
    requestAnimationFrame(frame);
  })();

  /* ---------- p06: 4C model ---------- */
  (function () {
    var box = $('#p06-c4'); if (!box || !once(box, 'c')) return;
    var nodes = $$('.node', box), q = $('#p06-q'), lbl = $('#p06-lbl'), orbit = $('.c4-orbit', box), cur = 0, user = false;
    function sel(i) {
      cur = i; nodes.forEach(function (n, j) { n.classList.toggle('on', j === i); });
      q.textContent = nodes[i].getAttribute('data-q'); lbl.textContent = nodes[i].textContent.replace(/^C/, '').replace(/­/g, '');
    }
    nodes.forEach(function (n, i) {
      n.addEventListener('mouseenter', function () { user = true; sel(i); });
      n.addEventListener('click', function () { user = true; sel(i); });
      n.addEventListener('focus', function () { user = true; sel(i); });
    });
    setInterval(function () { if (!user) sel((cur + 1) % 4); }, 3200);
    var t0 = performance.now();
    (function spin(now) { var a = ((now - t0) / 6000) * Math.PI * 2; orbit.setAttribute('cx', 430 + Math.cos(a) * 270); orbit.setAttribute('cy', 410 + Math.sin(a) * 270); requestAnimationFrame(spin); })(t0);
  })();

  /* ---------- p08: reporting app chat ---------- */
  (function () {
    var chat = $('#p08-chat'); if (!chat || !once(chat, 'c')) return;
    var btns = $$('#p08-cats .catbtn'), tones = { pos: '#2E9C74', neu: '#C9962F', neg: '#D9534A' }, timer;
    btns.forEach(function (b) { $('.tone', b).style.background = tones[b.getAttribute('data-tone')]; });
    function show(b) {
      btns.forEach(function (x) { x.classList.toggle('on', x === b); });
      clearTimeout(timer);
      chat.innerHTML = '';
      var bot = document.createElement('div'); bot.className = 'bub'; bot.innerHTML = '<span class="cat">Club</span>Wat wil je melden? Kies een onderwerp.'; chat.appendChild(bot);
      var me = document.createElement('div'); me.className = 'bub me'; me.innerHTML = '<span class="cat">' + b.getAttribute('data-cat') + '</span>' + b.getAttribute('data-msg'); chat.appendChild(me);
      var ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<b></b><b></b><b></b>'; chat.appendChild(ty);
      timer = setTimeout(function () {
        ty.remove(); var ok = document.createElement('div'); ok.className = 'bub'; ok.innerHTML = '<span class="cat">Club</span>Bedankt, je melding is ontvangen. ✓'; chat.appendChild(ok);
      }, 1400);
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b); }); });
    onEnter(function () { show(btns[0]); });
  })();

  /* ---------- p10: checklist ---------- */
  $$('#p10-checks li').forEach(function (li) {
    if (!once(li, 'c')) return;
    function t() { var on = li.classList.toggle('on'); li.setAttribute('aria-checked', on); }
    li.addEventListener('click', t);
    li.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { t(); e.preventDefault(); } });
  });

  /* ---------- p14: radar canvas ---------- */
  (function () {
    var svg = $('#p14-radar'); if (!svg || !once(svg, 'r')) return;
    var NS = 'http://www.w3.org/2000/svg', inputs = $$('#p14-sl input'), n = inputs.length, R = 180, C = 180;
    var labels = ['Doel', 'Processen', 'Draagvlak', 'Moment', 'Technologie'];
    function pt(i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v]; }
    for (var k = 1; k <= 5; k++) { var p = document.createElementNS(NS, 'polygon'); p.setAttribute('class', 'ax'); p.setAttribute('points', inputs.map(function (_, i) { return pt(i, k / 5).join(','); }).join(' ')); svg.appendChild(p); }
    inputs.forEach(function (_, i) {
      var l = document.createElementNS(NS, 'line'), e = pt(i, 1); l.setAttribute('class', 'ax'); l.setAttribute('x1', C); l.setAttribute('y1', C); l.setAttribute('x2', e[0]); l.setAttribute('y2', e[1]); svg.appendChild(l);
      var t = document.createElementNS(NS, 'text'), q = pt(i, 1.22); t.setAttribute('class', 'lab'); t.setAttribute('x', q[0]); t.setAttribute('y', q[1] + 6); t.setAttribute('text-anchor', Math.abs(q[0] - C) < 20 ? 'middle' : (q[0] > C ? 'start' : 'end')); t.textContent = labels[i]; svg.appendChild(t);
    });
    var shape = document.createElementNS(NS, 'polygon'); shape.setAttribute('class', 'shape'); svg.appendChild(shape);
    var dots = inputs.map(function () { var d = document.createElementNS(NS, 'circle'); d.setAttribute('class', 'dot'); d.setAttribute('r', 7); svg.appendChild(d); return d; });
    function draw() {
      var vals = inputs.map(function (x) { return +x.value; }), sum = 0;
      shape.setAttribute('points', vals.map(function (v, i) { return pt(i, v / 5).join(','); }).join(' '));
      vals.forEach(function (v, i) { var p = pt(i, v / 5); dots[i].setAttribute('cx', p[0]); dots[i].setAttribute('cy', p[1]); $('#p14-v' + i).textContent = v; sum += v; });
      var avg = sum / n; $('#p14-score').textContent = avg.toFixed(1).replace('.', ',');
      var weak = inputs.filter(function (x) { return +x.value <= 2; }).map(function (x) { return x.getAttribute('data-crit'); });
      $('#p14-weak').innerHTML = weak.length ? '<b>Knelpunt' + (weak.length > 1 ? 'en' : '') + ':</b> ' + weak.join(', ') + '. Bepaal hier de vervolgstappen richting implementatie.' : (avg >= 4 ? '<b>Kansrijk:</b> geen knelpunten onder de 3.' : 'Geen criterium scoort onder de 3.');
    }
    inputs.forEach(function (x) { x.addEventListener('input', draw); x.addEventListener('keydown', function (e) { e.stopPropagation(); }); });
    draw();
  })();

  /* ---------- p15: crowd meter ---------- */
  (function () {
    var meter = $('#p15-meter'), btn = $('#p15-cheer'); if (!meter || !once(meter, 'm')) return;
    var cv = $('canvas', meter), ctx = cv.getContext('2d'), level = 0, goal = 0, hold = false, hist = [], last = 0;
    function down(e) { hold = true; btn.classList.add('down'); if (e) e.preventDefault(); }
    function up() { hold = false; btn.classList.remove('down'); }
    btn.addEventListener('pointerdown', down); window.addEventListener('pointerup', up); btn.addEventListener('pointerleave', up);
    btn.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { down(); e.preventDefault(); e.stopPropagation(); } });
    btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up(); });
    onEnter(function () { goal = 0; meter.classList.remove('win'); });
    function frame(now) {
      requestAnimationFrame(frame);
      if (now - last < 33) return; last = now;
      var base = 0.18 + Math.sin(now / 900) * 0.04;
      level = lerp(level, hold ? 0.92 + Math.random() * 0.08 : base, hold ? 0.12 : 0.05);
      if (hold && goal < 1) goal = Math.min(1, goal + 0.012);
      else if (!hold && goal < 1) goal = Math.max(0, goal - 0.002);
      if (goal >= 1) meter.classList.add('win');
      hist.push(level); if (hist.length > 94) hist.shift();
      var W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H);
      // bars
      for (var i = 0; i < hist.length; i++) {
        var v = hist[i] * (0.75 + 0.25 * Math.sin(i * 1.7 + now / 120)), h = v * (H - 140);
        ctx.fillStyle = v > .7 ? '#FFCA08' : v > .45 ? '#F8931D' : '#3a3029';
        ctx.fillRect(40 + i * 9.2, H - 40 - h, 6, h);
      }
      // goal progress bar
      ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(40, 70, W - 80, 10);
      ctx.fillStyle = '#FFCA08'; ctx.fillRect(40, 70, (W - 80) * goal, 10);
      $('#p15-goal').textContent = Math.round(goal * 100) + ' / 100%';
      $('#p15-db').textContent = Math.round(62 + level * 50);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------- p16: banner battle (in popup) ---------- */
  (function () {
    var ball = $('#p16-ball'); if (!ball || !once(ball, 'b')) return;
    var pos = 50, field = $('#p16-field'), done = false;
    function set() { ball.style.left = pos + '%'; }
    function push(d) {
      if (done) return; pos = clamp(pos + d, 6, 94); set();
      if (pos <= 6 || pos >= 94) { done = true; $('#p16-msg').textContent = pos >= 94 ? 'GOAL thuisvak!' : 'GOAL uitvak!'; field.classList.add('done'); }
    }
    function reset() { pos = 50; done = false; field.classList.remove('done'); set(); }
    $('#p16-home').addEventListener('click', function () { push(4); });
    $('#p16-away').addEventListener('click', function () { push(-4); });
    $('#p16-reset').addEventListener('click', reset);
    document.addEventListener('keydown', function (e) {
      if (!field.offsetParent) return;
      if (e.key === 'a' || e.key === 'A') push(4);
      if (e.key === 'l' || e.key === 'L') push(-4);
    });
    // the "away crowd" pushes back a little on its own
    setInterval(function () { if (field.offsetParent && !done) push(-(Math.random() * 1.6)); }, 350);
  })();

  /* ---------- p17: Safety-II cycle ---------- */
  (function () {
    var wrap = $('#p17-cycle'); if (!wrap || !once(wrap, 'c')) return;
    var svg = $('svg', wrap), NS = 'http://www.w3.org/2000/svg', cx = 360, cy = 360, R1 = 340, R0 = 205, steps = $$('#p17-steps .step3'), cur = 0, user = false, segs = [];
    function arc(a0, a1) {
      function p(r, a) { return (cx + Math.cos(a) * r) + ',' + (cy + Math.sin(a) * r); }
      return 'M' + p(R1, a0) + ' A' + R1 + ',' + R1 + ' 0 0 1 ' + p(R1, a1) + ' L' + p(R0, a1) + ' A' + R0 + ',' + R0 + ' 0 0 0 ' + p(R0, a0) + 'Z';
    }
    for (var i = 0; i < 3; i++) {
      var a0 = -Math.PI / 2 + i * 2 * Math.PI / 3 + .05, a1 = a0 + 2 * Math.PI / 3 - .1, am = (a0 + a1) / 2;
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'seg'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', 'Stap ' + (i + 1));
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', arc(a0, a1)); g.appendChild(p);
      var t = document.createElementNS(NS, 'text'); t.setAttribute('x', cx + Math.cos(am) * 272); t.setAttribute('y', cy + Math.sin(am) * 272 + 22); t.setAttribute('text-anchor', 'middle'); t.textContent = i + 1; g.appendChild(t);
      svg.appendChild(g); segs.push(g);
      (function (k) { g.addEventListener('click', function () { user = true; sel(k); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { user = true; sel(k); e.preventDefault(); } }); })(i);
    }
    var hub = document.createElementNS(NS, 'g'); hub.setAttribute('class', 'hub');
    hub.innerHTML = '<circle cx="360" cy="360" r="180" fill="#1E1A17"/><text x="360" y="345" text-anchor="middle" fill="#FFCA08" font-weight="900" font-size="54">Safety-II</text><text x="360" y="392" text-anchor="middle" fill="#F5F0E8" font-weight="600" font-size="27">leren van wat goed gaat</text>';
    svg.appendChild(hub);
    var orb = document.createElementNS(NS, 'g'); orb.setAttribute('class', 'orbit'); orb.innerHTML = '<circle cx="360" cy="5" r="11" fill="#FFCA08"/><circle cx="360" cy="715" r="7" fill="#F8931D"/>'; svg.appendChild(orb);
    function sel(k) { cur = k; segs.forEach(function (s, j) { s.classList.toggle('on', j === k); }); steps.forEach(function (s, j) { s.classList.toggle('on', j === k); }); }
    steps.forEach(function (s, k) { s.addEventListener('click', function () { user = true; sel(k); }); s.addEventListener('mouseenter', function () { user = true; sel(k); }); });
    sel(0);
    setInterval(function () { if (!user) sel((cur + 1) % 3); }, 3600);
  })();

  /* ---------- p18: pipeline visuals ---------- */
  (function () {
    var spec = $('#p18-spec'); if (!spec || !once(spec, 's')) return;
    var sc = spec.getContext('2d'), rings = $('#p18-rings').getContext('2d'), last = 0, r = rng(3);
    var pal = ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'];
    function cmap(v) { v = clamp(v, 0, .999) * (pal.length - 1); var i = Math.floor(v); return mix(pal[i], pal[i + 1], v - i); }
    sc.fillStyle = '#000004'; sc.fillRect(0, 0, 400, 250);
    var col = 0, bursts = 0;
    // classification bars animate in on enter
    var fills = $$('#p18-cls .fill'), cols = ['#2E9C74', '#C9962F', '#D9534A'];
    fills.forEach(function (f, i) { f.style.background = cols[i]; });
    onEnter(function () { fills.forEach(function (f) { f.style.width = '0'; }); setTimeout(function () { fills.forEach(function (f) { f.style.width = f.getAttribute('data-v') + '%'; }); }, 500); });
    var steps = $$('#p18-pipe .pstep'), cur = 0;
    setInterval(function () { cur = (cur + 1) % 4; steps.forEach(function (s, i) { s.classList.toggle('on', i === cur); }); }, 2600);
    var mini = $$('#p18-mini > div:not(.mp)'), states = ['#3f9a68', '#8f8d5c', '#b0705a'];
    function frame(now, pre) {
      if (!pre) requestAnimationFrame(frame);
      if (!pre && now - last < 40) return; last = now;
      // spectrogram: scroll left, paint new column
      var img = sc.getImageData(3, 0, 397, 250); sc.putImageData(img, 0, 0);
      col++; if (r() < .04) bursts = 18;
      var energy = bursts > 0 ? 1 : .55; bursts--;
      for (var b = 0; b < 50; b++) {
        var f = b / 50, v = (1 - f) * .65 * energy + Math.sin(col * .15 + b * .5) * .08 + r() * .25 + (bursts > 0 && b % 7 < 2 ? .35 : 0);
        sc.fillStyle = cmap(v); sc.fillRect(397, 250 - (b + 1) * 5, 3, 5);
      }
      // mic rings
      rings.clearRect(0, 0, 400, 250);
      [[110, 70], [290, 70], [110, 190], [290, 190]].forEach(function (m, i) {
        for (var k = 0; k < 3; k++) {
          var ph = ((now / 1400) + k / 3 + i * .17) % 1;
          rings.strokeStyle = 'rgba(255,202,8,' + (1 - ph) * .9 + ')'; rings.lineWidth = 3;
          rings.beginPath(); rings.arc(m[0], m[1], 6 + ph * 40, 0, 6.283); rings.stroke();
        }
        rings.fillStyle = '#FFCA08'; rings.beginPath(); rings.arc(m[0], m[1], 6, 0, 6.283); rings.fill();
      });
    }
    for (var pre = 0; pre < 135; pre++) frame(pre * 50, true);
    last = 0;
    requestAnimationFrame(frame);
    // minidash: N positive, S negative (as on the slide), sides drift
    mini.forEach(function (m) { m.style.background = m.classList.contains('n') ? states[0] : m.classList.contains('s') ? states[2] : states[1]; });
    setInterval(function () { mini.forEach(function (m) { if (m.classList.contains('w') || m.classList.contains('o')) m.style.background = states[Math.floor(Math.random() * 2)]; }); }, 1800);
  })();

  /* ---------- p19: live sentiment dashboard (simulated) ---------- */
  (function () {
    var dash = $('#p19-dash'); if (!dash || !once(dash, 'd')) return;
    var DUR = 300, ZONES = ['NW', 'N', 'NE', 'W', 'E', 'SW', 'S', 'SE'], AWAY = { E: 1, NE: 1, SE: 1 };
    var COL = { pos: '#3f9a68', neu: '#8f8d5c', neg: '#b0705a' };
    var TYPES = {
      'Trommels': ['#b45fc8', .25], 'Vuurwerk': ['#d96a50', -.35], 'Boegeroep': ['#5470d8', -.7], 'Fluitconcert': ['#2e9c90', -.45],
      'Spreekkoren': ['#5470d8', .35], 'Toeter': ['#2e9c74', .15], 'Zingen': ['#b45fc8', .45], 'Applaus': ['#2e9c74', .5], 'Publiek': ['#5470d8', .05], 'Goal': ['#FFCA08', 1.4]
    };
    var r = rng(42), events = [], effects = [];
    // deterministic base event list (~34 events)
    var names = Object.keys(TYPES).filter(function (k) { return k !== 'Goal'; });
    for (var t = 8; t < DUR - 4; t += 4 + r() * 10) {
      var nm = names[Math.floor(r() * names.length)], z = ZONES[Math.floor(r() * 8)];
      events.push({ t: Math.round(t), type: nm, zone: z, conf: Math.round(40 + r() * 35) });
    }
    events.push({ t: 196, type: 'Goal', zone: 'N', conf: 91 });
    // a natural tension episode in the south stand
    events.push({ t: 232, type: 'Boegeroep', zone: 'S', conf: 72 }, { t: 236, type: 'Fluitconcert', zone: 'SE', conf: 55 }, { t: 241, type: 'Boegeroep', zone: 'S', conf: 68 });
    events.sort(function (a, b) { return a.t - b.t; });
    events.forEach(function (e) { effects.push(effFrom(e)); });
    function effFrom(e) { return { t: e.t, zone: e.type === 'Goal' ? '*' : e.zone, amp: TYPES[e.type][1], len: e.type === 'Goal' ? 45 : 22, goal: e.type === 'Goal' }; }
    function mood(z, t) {
      var zi = ZONES.indexOf(z), m = .12 + .32 * Math.sin(t / 29 + zi * 1.3) + .2 * Math.sin(t / 9 + zi * 2.1);
      effects.forEach(function (f) {
        var dt = t - f.t; if (dt < 0 || dt > f.len) return;
        var k = Math.sin(Math.min(1, dt / 4) * Math.PI / 2) * (1 - dt / f.len);
        if (f.zone === '*') m += (AWAY[z] ? -.5 : 1) * f.amp * k;
        else if (f.zone === z) m += f.amp * 1.3 * k;
        else if (f.zone.length && (z.indexOf(f.zone) >= 0 || f.zone.indexOf(z) >= 0)) m += f.amp * .5 * k;
      });
      return clamp(m, -1, 1.2);
    }
    function split(m) { var g = clamp(.14 - .34 * m, .02, .8), p = clamp(.3 + .45 * m, .03, .95); var n = Math.max(.02, 1 - p - g); var s = p + n + g; return [p / s, n / s, g / s]; }
    function zoneS(z, t) { return split(mood(z, t)); }
    function all(t) { var a = [0, 0, 0]; ZONES.forEach(function (z) { var s = zoneS(z, t); a[0] += s[0]; a[1] += s[1]; a[2] += s[2]; }); return a.map(function (v) { return v / 8; }); }
    function colorOf(s) { var w = s[0] - s[2]; return w >= 0 ? mix(COL.neu, COL.pos, clamp(w * 1.6, 0, 1)) : mix(COL.neu, COL.neg, clamp(-w * 2.2, 0, 1)); }

    // DOM
    var zones = {}; $$('.zone', dash).forEach(function (b) { zones[b.getAttribute('data-z')] = b; });
    var strip = $('#p19-strip'), scv = $('canvas', strip), sctx = scv.getContext('2d'), head = $('#p19-head');
    var pitch = $('#p19-pitch'), pctx = pitch.getContext('2d');
    var evlist = $('#p19-ev'), clock = $('#p19-clock'), playBtn = $('#p19-play'), speedBtn = $('#p19-speed');
    var T = 0, playing = true, speed = 4, sel = null, shown = -1, lastNow = performance.now();
    function drawStrip() {
      var W = scv.width, H = scv.height;
      for (var x = 0; x < W; x++) { sctx.fillStyle = colorOf(all(x / W * DUR)); sctx.fillRect(x, 0, 1, H); }
    }
    drawStrip();
    function buildList() {
      evlist.innerHTML = '';
      events.forEach(function (e, i) {
        var b = document.createElement('button'); b.className = 'ev'; b.setAttribute('data-i', i); b.hidden = true;
        b.innerHTML = '<span class="t">' + fmt(e.t) + '</span><i style="background:' + TYPES[e.type][0] + '"></i><span>' + e.type + ' · ' + e.zone + '</span><span class="c">' + e.conf + '%</span>';
        b.addEventListener('click', function () { seek(e.t + .5); });
        evlist.appendChild(b); e.el = b;
      });
    }
    buildList();
    function seek(t) { T = clamp(t, 0, DUR - .01); shown = -2; render(); }
    function stripAt(e) { var rc = strip.getBoundingClientRect(); seek((e.clientX - rc.left) / rc.width * DUR); }
    var drag = false;
    strip.addEventListener('pointerdown', function (e) { drag = true; strip.setPointerCapture(e.pointerId); stripAt(e); e.stopPropagation(); });
    strip.addEventListener('pointermove', function (e) { if (drag) { stripAt(e); e.stopPropagation(); } });
    strip.addEventListener('pointerup', function () { drag = false; });
    playBtn.addEventListener('click', function () { playing = !playing; playBtn.textContent = playing ? '❚❚ Pauze' : '▶ Afspelen'; playBtn.classList.toggle('on', playing); });
    speedBtn.addEventListener('click', function () { speed = speed === 4 ? 10 : speed === 10 ? 1 : 4; speedBtn.textContent = 'Snelheid ' + speed + '×'; });
    function inject(type, zone) {
      var e = { t: Math.round(T) + 1, type: type, zone: zone, conf: type === 'Goal' ? 93 : 74 };
      if (e.t >= DUR - 2) { T = 0; e.t = 1; }
      events.push(e); events.sort(function (a, b) { return a.t - b.t; }); effects.push(effFrom(e));
      if (type === 'Boegeroep') { effects.push({ t: e.t + 4, zone: zone, amp: -.8, len: 30 }); effects.push({ t: e.t + 8, zone: zone, amp: -.6, len: 26 }); }
      buildList(); drawStrip(); shown = -2;
      if (!playing) playBtn.click();
    }
    $('#p19-goal').addEventListener('click', function () { inject('Goal', 'N'); });
    $('#p19-tension').addEventListener('click', function () { inject('Boegeroep', ['S', 'SW', 'SE', 'W'][Math.floor(Math.random() * 4)]); });
    Object.keys(zones).forEach(function (z) { zones[z].addEventListener('click', function () { sel = sel === z ? null : z; Object.keys(zones).forEach(function (k) { zones[k].classList.toggle('sel', k === sel); }); render(); }); });

    // players
    var pr = rng(9), players = [];
    for (var i = 0; i < 22; i++) players.push({ hx: (i < 11 ? .12 + pr() * .4 : .48 + pr() * .4), hy: .08 + pr() * .84, ph: pr() * 6.28, team: i < 11 ? 0 : 1 });
    var ballP = { x: .5, y: .5, tx: .5, ty: .5 };
    function drawPitch(now) {
      var W = pitch.width, H = pitch.height, c = pctx; c.clearRect(0, 0, W, H);
      for (var s = 0; s < 12; s++) { c.fillStyle = s % 2 ? '#1f7f46' : '#1b7540'; c.fillRect(s * W / 12, 0, W / 12, H); }
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.5;
      c.strokeRect(14, 14, W - 28, H - 28); c.beginPath(); c.moveTo(W / 2, 14); c.lineTo(W / 2, H - 14); c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, 62, 0, 6.283); c.stroke();
      c.strokeRect(14, H / 2 - 80, 80, 160); c.strokeRect(W - 94, H / 2 - 80, 80, 160);
      var s2 = now / 1000;
      if (Math.hypot(ballP.x - ballP.tx, ballP.y - ballP.ty) < .01) { var pl = players[Math.floor(Math.random() * 22)]; ballP.tx = pl.hx; ballP.ty = pl.hy; }
      ballP.x = lerp(ballP.x, ballP.tx, .03); ballP.y = lerp(ballP.y, ballP.ty, .03);
      players.forEach(function (p) {
        var x = (p.hx + Math.sin(s2 * .5 + p.ph) * .03 + (ballP.x - .5) * .08) * W, y = (p.hy + Math.cos(s2 * .4 + p.ph) * .04) * H;
        c.fillStyle = p.team ? '#4a6fd8' : '#d84a4a'; c.strokeStyle = '#fff'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(x, y, 9, 0, 6.283); c.fill(); c.stroke();
      });
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ballP.x * W, ballP.y * H, 6, 0, 6.283); c.fill();
    }
    var advice = $('#p19-advice'), flash = $('#p19-flash'), lastGoal = -1;
    function render() {
      clock.textContent = fmt(T);
      head.style.left = (T / DUR * 100) + '%';
      var alertZ = null, worst = 0;
      ZONES.forEach(function (z) { var s = zoneS(z, T); zones[z].style.background = colorOf(s); var bad = s[2] > .42; zones[z].classList.toggle('alert', bad); if (bad && s[2] > worst) { worst = s[2]; alertZ = z; } });
      advice.classList.toggle('on', !!alertZ); if (alertZ) $('#p19-az').textContent = alertZ;
      var s = sel ? zoneS(sel, T) : all(T), names = ['Positief', 'Neutraal', 'Negatief'], cols = ['#2E9C74', '#C9962F', '#D9534A'];
      var k = s.indexOf(Math.max.apply(null, s));
      var lab = $('#p19-lab'); $('span', lab).textContent = names[k]; lab.style.color = cols[k]; $('i', lab).style.background = cols[k];
      $('#p19-pc').textContent = Math.round(s[k] * 100) + '%';
      $('#p19-scope').textContent = sel ? 'Vak ' + sel + '' : 'Heel stadion';
      [['p', 0], ['n', 1], ['g', 2]].forEach(function (a) { $('#p19-f' + a[0]).style.width = (s[a[1]] * 100) + '%'; $('#p19-v' + a[0]).textContent = Math.round(s[a[1]] * 100) + '%'; });
      // events up to T
      var idx = -1, count = 0;
      events.forEach(function (e, i) { var vis = e.t <= T; e.el.hidden = !vis; if (vis) { idx = i; count++; } e.el.classList.remove('cur'); });
      if (idx >= 0) events[idx].el.classList.add('cur');
      $('#p19-evn').textContent = count + ' gedetecteerd';
      if (idx !== shown && idx >= 0) { shown = idx; var el = events[idx].el; evlist.scrollTop = el.offsetTop - evlist.clientHeight + el.offsetHeight + 4; }
      // goal flash
      var g = events.filter(function (e) { return e.type === 'Goal' && T >= e.t && T - e.t < 1.2; })[0];
      if (g && lastGoal !== g.t) { lastGoal = g.t; flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on'); }
    }
    var lastDraw = 0;
    function loop(now) {
      requestAnimationFrame(loop);
      var dt = Math.min(.2, (now - lastNow) / 1000); lastNow = now;
      if (playing) { T += dt * speed; if (T >= DUR) T = 0; }
      if (now - lastDraw < 50) return; lastDraw = now;
      drawPitch(now); render();
    }
    onEnter(function () { T = 186; });
    requestAnimationFrame(loop);
  })();
})();

/* ---------- p03: river & dam (morph from pitch slide 2 → 3) ---------- */
(function () {
  var rd = document.getElementById('p03-rd'); if (!rd || rd._g) return; rd._g = 1;
  /* gate positions follow the real width (1728 on the plate, narrower in the phone column) */
  var W = 1728, A = 576, B = 1152, x = A, anim = null;
  function dims() { var w = rd.offsetWidth || 1728; if (w !== W) { var k = (x - A) / (B - A); W = w; A = W / 3; B = 2 * W / 3; x = A + k * (B - A); } }
  var bDam = document.getElementById('p03-dam'), bRiv = document.getElementById('p03-river');
  function set(v) {
    dims();
    x = Math.max(W * 0.14, Math.min(B, v));
    var k = Math.max(0, Math.min(1, (x - A) / (B - A)));
    rd.style.setProperty('--x', x + 'px');
    rd.style.setProperty('--ro', (0.35 + 0.65 * k).toFixed(3));
    rd.style.setProperty('--rdim', (0.15 + 0.35 * k).toFixed(3));
    rd.setAttribute('aria-valuenow', Math.round(k * 100));
    if (bRiv) { bRiv.classList.toggle('on', k > .5); bDam.classList.toggle('on', k <= .5); }
  }
  function tween(to, ms) {
    cancelAnimationFrame(anim); var from = x, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      set(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(step);
    })(t0);
  }
  var drag = false;
  function at(e) { dims(); var r = rd.getBoundingClientRect(); set((e.clientX - r.left) / r.width * W); }
  window.addEventListener('resize', function () { set(x); });
  new MutationObserver(function () { setTimeout(function () { set(x); }, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  rd.addEventListener('pointerdown', function (e) { drag = true; cancelAnimationFrame(anim); rd.setPointerCapture(e.pointerId); at(e); e.stopPropagation(); });
  rd.addEventListener('pointermove', function (e) { if (drag) { at(e); e.stopPropagation(); } });
  rd.addEventListener('pointerup', function () { drag = false; });
  rd.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { cancelAnimationFrame(anim); set(x + (e.key === 'ArrowLeft' ? -40 : 40)); e.preventDefault(); e.stopPropagation(); }
  });
  if (bDam) bDam.addEventListener('click', function () { tween(A, 1400); });
  if (bRiv) bRiv.addEventListener('click', function () { tween(B, 1400); });
  set(A);
  // replay the morph each time the page is entered
  var pg = rd.closest('.mz-page'), was = false;
  function enter() { cancelAnimationFrame(anim); set(A); setTimeout(function () { tween(B, 2200); }, 900); }
  if (pg) {
    new MutationObserver(function () { var is = pg.classList.contains('mz-in'); if (is && !was) enter(); was = is; }).observe(pg, { attributes: true, attributeFilter: ['class'] });
    if (pg.classList.contains('mz-in')) { was = true; enter(); }
  }
})();

/* ---------- enquête roken (p09–p11) ---------- */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function nl(n) { return n.toLocaleString('nl-NL'); }
  function onEnter(cb) {
    $$('.mz-page').forEach(function (pg) {
      var was = pg.classList.contains('mz-in');
      new MutationObserver(function () { var is = pg.classList.contains('mz-in'); if (is && !was) cb(pg); was = is; }).observe(pg, { attributes: true, attributeFilter: ['class'] });
      if (was) cb(pg);
    });
  }
  function grow(root) {
    $$('[data-w]', root).forEach(function (el) { el.style.width = '0'; });
    setTimeout(function () { $$('[data-w]', root).forEach(function (el) { el.style.width = el.getAttribute('data-w') + '%'; }); }, 350);
  }
  // count-up numbers
  function count(root) {
    $$('.sv-count', root).forEach(function (el) {
      var to = +el.getAttribute('data-to'), suf = el.getAttribute('data-suf') || '', t0 = performance.now();
      (function step(now) { var k = Math.min(1, (now - t0) / 1200), e = 1 - Math.pow(1 - k, 3); el.textContent = nl(Math.round(to * e)) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }

  /* page 9 */
  var rounds = $('#p09-rounds');
  if (rounds && !rounds._g) {
    rounds._g = 1;
    var R = { all: [344, 2149, 'Totaal'], r1: [73, 216, '1e ronde · eigen netwerk'], r2: [271, 1933, '2e ronde · via de clubs'] };
    var setR = function (k) {
      var d = R[k], pct = Math.round(d[0] / d[1] * 100);
      $$('button', rounds).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-r') === k); });
      $('#p09-rbig').textContent = pct + '%';
      $('#p09-rfill').style.width = pct + '%';
      $('#p09-rtxt').textContent = nl(d[0]) + ' van de ' + nl(d[1]) + ' respondenten (' + d[2] + ', alle clubs samen)';
    };
    $$('button', rounds).forEach(function (b) { b.addEventListener('click', function () { setR(b.getAttribute('data-r')); }); });
    var OP = {
      regulier: ['72%', 'Ruime meerderheid staat achter het verbod', 'Op reguliere tribunes en kidsvakken is bijna driekwart van de niet-rokers positief over het rookverbod. Gezondheid en kindvriendelijkheid spelen hier een grote rol.', 10, 'Hoe ervaren niet-rokers het roken? →'],
      hardekern: ['43%', 'Verdeeld beeld op de fanatieke vakken', 'Ook onder niet-rokers op de harde kern en in het sfeerteam is de grootste groep positief (43%), maar een aanzienlijk deel (36%) is negatief over het verbod.', 10, 'Hoe reageren supporters op roken? →'],
      rokers: ['62%', 'Grote weerstand onder rokers zelf: negatief', 'Slechts 7% van de rokers is positief over het rookverbod; 62% is negatief. Veel rokers vinden dat roken in de open lucht gewoon moet kunnen.', 11, 'Wat zeggen rokers zelf? →']
    };
    var setO = function (k) {
      var d = OP[k];
      $$('#p09-ops .sv-op').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
      $('#p09-dbig').textContent = d[0]; $('#p09-dtitle').textContent = d[1]; $('#p09-ddesc').textContent = d[2];
      $('#p09-dbig').style.color = k === 'rokers' ? '#D9534A' : '';
    };
    $$('#p09-ops .sv-op').forEach(function (b) { b.addEventListener('click', function () { setO(b.getAttribute('data-k')); }); b.addEventListener('mouseenter', function () { setO(b.getAttribute('data-k')); }); });
    onEnter(function (pg) { setR('all'); setO('regulier'); grow(pg); count(pg); });
  }

  /* page 10 */
  var donut = $('#p10-donut');
  if (donut && !donut._g) {
    donut._g = 1;
    var RX = [
      [36, '622', 'Ik stoor me er niet aan, dus ik doe niets', 'Passief', '#6b625b'],
      [33, '576', 'Ik stoor me eraan, maar doe niets', 'Passief', '#F8931D'],
      [12, '205', 'Ik uit me niet, omdat ik bang ben voor de reactie', 'Passief', '#D9534A'],
      [15, '~261', 'Ik zeg er soms iets van', 'Actief', '#2E9C74'],
      [2, '~35', 'Ik zeg er altijd iets van', 'Actief', '#0E5C49'],
      [2, '~35', 'Ik meld het bij een steward', 'Actief', '#E0AD00']
    ];
    var NS = 'http://www.w3.org/2000/svg', r = 82, C = 2 * Math.PI * r, off = 0, list = $('#p10-rlist'), wrap = donut.parentNode, segs = [], rows = [];
    function act(i) {
      wrap.classList.toggle('has-on', i >= 0);
      segs.forEach(function (s, j) { s.classList.toggle('on', j === i); }); rows.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      if (i < 0) { $('#p10-dbig').textContent = '81%'; $('#p10-dcap').textContent = 'doet niets'; return; }
      $('#p10-dbig').textContent = RX[i][0] + '%'; $('#p10-dcap').textContent = RX[i][3] + ' · ' + RX[i][1];
    }
    RX.forEach(function (d, i) {
      var len = d[0] / 100 * C, c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', 110); c.setAttribute('cy', 110); c.setAttribute('r', r); c.setAttribute('stroke', d[4]);
      c.setAttribute('stroke-dasharray', (len - 2) + ' ' + (C - len + 2)); c.setAttribute('stroke-dashoffset', -off); off += len;
      c.addEventListener('mouseenter', function () { act(i); }); c.addEventListener('click', function () { act(i); });
      donut.appendChild(c); segs.push(c);
      var b = document.createElement('button'); b.className = 'sv-r'; b.style.setProperty('--rc', d[4]);
      b.innerHTML = '<b>' + d[0] + '%</b><span>' + d[2] + '<small>' + d[3] + ' · ' + d[1] + '</small></span>';
      b.addEventListener('mouseenter', function () { act(i); }); b.addEventListener('focus', function () { act(i); }); b.addEventListener('click', function () { act(i); });
      list.appendChild(b); rows.push(b);
    });
    list.addEventListener('mouseleave', function () { act(-1); });
    onEnter(function (pg) {
      act(-1); grow(pg);
      // sweep the donut in
      segs.forEach(function (s, i) { s.style.opacity = 0; setTimeout(function () { s.style.transition = 'opacity .4s'; s.style.opacity = ''; }, 300 + i * 120); });
    });
  }

  /* page 11 */
  var coms = $('#p11-coms');
  if (coms && !coms._g) { coms._g = 1; onEnter(function (pg) { grow(pg); }); }
})();

/* ---------- p08: steward concept switcher ---------- */
(function () {
  var tabs = document.getElementById('p08-tabs'); if (!tabs || tabs._g) return; tabs._g = 1;
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function sel(k) {
    all('#p08-tabs .pc-tab, .pc-frame, .pc-info').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-c') === k); });
  }
  all('#p08-tabs .pc-tab').forEach(function (b) { b.addEventListener('click', function () { sel(b.getAttribute('data-c')); }); });
})();


/* ---------- p16: interventielijst filter ---------- */
(function () {
  var tb = document.getElementById('p16-table'); if (!tb || tb._g) return; tb._g = 1;
  var btns = Array.prototype.slice.call(document.querySelectorAll('.cv-filter button'));
  btns.forEach(function (b) { b.addEventListener('click', function () {
    var f = b.getAttribute('data-f');
    btns.forEach(function (x) { x.classList.toggle('on', x === b); });
    Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (r) { r.classList.toggle('hide', f !== 'all' && r.getAttribute('data-' + f) !== '1'); });
  }); });
})();

/* ---------- p17: invulbaar evaluatiecanvas ---------- */
(function () {
  var grid = document.getElementById('p17-grid'); if (!grid || grid._g) return; grid._g = 1;
  var INT = [["Fan Cam", "Supporters delen live beelden die op schermen worden getoond"], ["Normatieve boodschap", "Positieve gedragsboodschappen via schermen of LED-boarding"], ["Live of na-doelpunt visualisatie van geluidsniveau", "Geluidsniveau van supporters zichtbaar maken"], ["Noise meter", "Geluidsniveau voorafgaand aan de wedstrijd meten en tonen"], ["Pre-match fan activatie met live fotoweergave", "Supportersfoto’s tonen voor de wedstrijd"], ["Refcam-beelden", "Beelden vanuit het perspectief van de scheidsrechter tonen"], ["Stadionquiz", "Interactieve quiz voor supporters via schermen of app"], ["Pushmeldingen via de clubapp met positieve boodschappen", "Positieve berichten sturen via de clubapp"], ["Live stemmen", "Supporters laten stemmen via app of schermen"], ["Half time challenge", "Challenge tijdens de rust met supporters"], ["Stadionkaraoke", "Liedteksten tonen zodat supporters kunnen meezingen"], ["Fan loyaliteitsprogramma", "Belonen van positief supportersgedrag en betrokkenheid"], ["Gepersonaliseerde fan-feedback", "Persoonlijke feedback geven aan supporters"], ["Detectie van ongewenste spreekkoren", "Automatische herkenning van discriminerende of ongewenste spreekkoren"]];
  var page = grid.closest('.mz-page') || document;
  var q = function (s) { return page.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(page.querySelectorAll(s)); };
  var sel = q('#p17-sel'), title = q('#p17-title'), desc = q('#p17-desc'), hint = q('#p17-hint'), dots = qa('.cv-dots button');
  function light(l) { dots.forEach(function (d) { d.classList.toggle('on', d.getAttribute('data-l') === l); }); }
  dots.forEach(function (d) { d.addEventListener('click', function () { light(d.classList.contains('on') ? '' : d.getAttribute('data-l')); }); });
  function vals(name) { return qa('input[name="' + name + '"]:checked').map(function (i) { return i.value; }); }
  function check() {
    var tips = [], t = vals('timing'), ty = vals('type'), inv = vals('invloed'), d = vals('doel');
    if (t.indexOf('Tijdens') >= 0 || inv.indexOf('Ja') >= 0) tips.push('<b>KNVB:</b> interventies mogen geen of nauwelijks invloed hebben op het verloop van de wedstrijd. Bij twijfel: navragen.');
    else if (t.length && t.indexOf('Tijdens') < 0) tips.push('<b>Kansrijk:</b> interventies buiten de directe wedstrijdcontext (vóór, in de rust) lijken de meeste kans van slagen te hebben.');
    if (ty.indexOf('Hoge risico wedstrijd') >= 0 && d.indexOf('Positieve support') >= 0) tips.push('<b>Observatie:</b> bij wedstrijden met veel rivaliteit wordt entertainment anders ontvangen dan bij internationale wedstrijden.');
    hint.innerHTML = tips.join(' &nbsp;·&nbsp; '); hint.classList.toggle('on', tips.length > 0);
  }
  grid.addEventListener('change', check); q('.cv-bottom').addEventListener('change', check);
  function clear() {
    qa('.cv-grid input, .cv-bottom input').forEach(function (i) { i.checked = false; });
    qa('.cv-grid textarea, .cv-bottom textarea').forEach(function (t) { t.value = ''; });
    light(''); sel.value = ''; desc.value = ''; title.value = ''; check();
  }
  function tick(name, list) { qa('input[name="' + name + '"]').forEach(function (i) { i.checked = list.indexOf(i.value) >= 0; }); }
  sel.addEventListener('change', function () {
    if (sel.value === '') return clear();
    var it = INT[+sel.value]; title.value = it[0]; desc.value = it[1] + '.';
  });
  sel.addEventListener('keydown', function (e) { e.stopPropagation(); });
  qa('.cv-head input, .cv-head textarea, .cv-bottom textarea, .cv-grid textarea').forEach(function (el) { el.addEventListener('keydown', function (e) { e.stopPropagation(); }); });
  q('#p17-pdf').addEventListener('click', function () { document.title = 'Evaluatiecanvas - ' + (title.value || 'interventie'); window.print(); });
  q('#p17-clear').addEventListener('click', clear);
  q('#p17-fan').addEventListener('click', function () {
    clear(); sel.value = '0'; title.value = 'Fan Cam';
    desc.value = 'Supporters scannen een QR-code en delen live beelden die op het grote scherm worden getoond, waardoor interactie en betrokkenheid in het stadion worden vergroot.';
    tick('doel', ['Loyaliteit (fanbinding)', 'Betrokkenheid', 'Positieve support']);
    tick('timing', ['Ervoor', 'In de rust']);
    tick('type', ['Lage risico wedstrijd', 'Internationale wedstrijd']);
    tick('sup', ['Icon imitators', 'Fomo followers', 'Main eventers']);
    tick('compl', ['Makkelijk']); tick('invloed', ['Nee']); tick('knvb', ['Nee']); tick('impl', ['Brede toepassing']);
    q('#p17-tech').value = 'De interventie vereist schermen, een QR-code en een digitaal platform waarin beelden gedeeld worden.';
    q('#p17-org').value = 'De club (media/communicatie), stadionorganisatie en mogelijk een externe techpartij zijn betrokken. De interventie past binnen bestaande werkwijzen rondom schermgebruik. Verantwoordelijkheid ligt bij de club, met mogelijke samenwerking voor techniek en contentbeheer.';
    q('#p17-todo').value = 'Nog bepalen hoe moderatie van beelden plaatsvindt en welk platform gebruikt wordt voor het delen van content.';
    q('#p17-why').value = 'Interventie wordt al toegepast in Engeland bij de wedstrijden van Chelsea vrouwen. Hier werd de interventie goed ontvangen en deed het publiek enthousiast mee. Interventie heeft ook geen invloed op het spel en is gemakkelijk te implementeren.';
    light('g'); check();
  });
})();

/* ---------- fan-interactie: GIF/video demo's met terugval op stilstaand beeld ---------- */
(function () {
  var PHOTOS = /\/pages\//.test(location.pathname) ? '../photos/' : 'photos/';
  var cache = {};
  // probe once per file; cb(true|false)
  function probe(file, type, cb) {
    if (cache[file] !== undefined) return cb(cache[file]);
    if (type === 'video' || type === 'loop') {
      var v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
      v.onloadedmetadata = function () { cache[file] = true; cb(true); };
      v.onerror = function () { cache[file] = false; cb(false); };
      v.src = PHOTOS + file;
    } else {
      var im = new Image();
      im.onload = function () { cache[file] = true; cb(true); };
      im.onerror = function () { cache[file] = false; cb(false); };
      im.src = PHOTOS + file;
    }
  }
  function upgrade(img) {
    if (img._anim) return; img._anim = 1;
    var file = img.getAttribute('data-anim'), type = img.getAttribute('data-anim-type'), controls = img.hasAttribute('data-anim-controls');
    probe(file, type, function (ok) {
      var miss = img.closest('.mz-popup, .mz-dialog-body') && img.parentNode.parentNode.querySelector('.media-miss');
      if (miss) miss.classList.toggle('hide', ok);
      if (!ok) return;
      if (type === 'video' || type === 'loop') {
        var v = document.createElement('video');
        v.src = PHOTOS + file; v.poster = img.src; v.playsInline = true; v.muted = !controls; v.loop = !controls; v.autoplay = !controls; v.controls = controls;
        v.setAttribute('aria-label', img.alt); img.replaceWith(v);
      } else { img.src = PHOTOS + file; }
    });
  }
  document.querySelectorAll('img[data-anim]').forEach(upgrade);
  // demo buttons on flip-card backs must not flip the card
  document.querySelectorAll('.concept .demo-btn').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); }); });
  // tabs in the gamification popup
  document.addEventListener('click', function (e) {
    var tab = e.target.closest && e.target.closest('.media-tab');
    if (!tab) return;
    var scope = tab.closest('.mz-dialog, .mz-popup') || document;
    var stage = scope.querySelector('.media-stage'), miss = scope.querySelector('.media-miss');
    scope.querySelectorAll('.media-tab').forEach(function (b) { b.classList.toggle('on', b === tab); });
    stage.querySelectorAll('video').forEach(function (v) { v.pause(); });
    var img = document.createElement('img');
    img.src = tab.getAttribute('data-still');
    if (tab.getAttribute('data-yt')) { var id = tab.getAttribute('data-yt'); stage.innerHTML = '<div class="yt-frame" data-yt="' + id + '"><img src="' + tab.getAttribute('data-still') + '" alt=""><a class="yt-play" href="https://youtu.be/' + id + '" target="_blank" rel="noopener">▶ Bekijk de video op YouTube ↗</a></div>'; if (miss) miss.classList.add('hide'); if (window.mzYtFill) window.mzYtFill(); return; }
    stage.classList.remove('yt-stage'); img.alt = tab.getAttribute('data-alt');
    img.setAttribute('data-anim', tab.getAttribute('data-file')); img.setAttribute('data-anim-type', tab.getAttribute('data-type'));
    if (tab.getAttribute('data-type') === 'video') img.setAttribute('data-anim-controls', '1');
    stage.innerHTML = ''; stage.appendChild(img);
    if (miss) miss.innerHTML = 'Demo-bestand <b>' + tab.getAttribute('data-file') + '</b> is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.';
    upgrade(img);
  });
  // pause any playing popup video when a dialog closes
  function pauseAll() { document.querySelectorAll('.mz-layer video[controls], .mz-dialog video[controls]').forEach(function (v) { v.pause(); }); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pauseAll(); });
  document.addEventListener('click', function (e) { if (e.target.closest && (e.target.closest('.mz-dialog-close') || e.target.classList.contains('mz-overlay'))) pauseAll(); });
})();

/* ---------- guest journey (p05–p07) ---------- */
(function () {
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  /* p05: route + stations */
  var road = document.getElementById('p05-road');
  if (road && !road._g) {
    road._g = 1;
    var walker = document.getElementById('p05-walker'), L = road.getTotalLength(), pos = 0, anim;
    var frac = { voor: 0.06, aankomst: 0.28, verblijf: 0.5, afscheid: 0.72, na: 0.94 };
    var svgTop = 400;
    qa('.gj-st').forEach(function (b) { var pt = road.getPointAtLength(frac[b.getAttribute('data-p')] * L); b.style.left = pt.x + 'px'; b.style.top = (svgTop + pt.y) + 'px'; });
    function walkTo(f) {
      cancelAnimationFrame(anim); var from = pos, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3); pos = from + (f - from) * e;
        var p = road.getPointAtLength(pos * L); walker.setAttribute('cx', p.x); walker.setAttribute('cy', p.y);
        if (k < 1) anim = requestAnimationFrame(step);
      })(t0);
    }
    function sel(k) {
      qa('.gj-st, .gj-panel').forEach(function (e) { e.classList.toggle('on', e.getAttribute('data-p') === k); });
      walkTo(frac[k]);
    }
    qa('.gj-st').forEach(function (b) { b.addEventListener('click', function () { sel(b.getAttribute('data-p')); }); });
    qa('[data-gjp]').forEach(function (a) { a.addEventListener('click', function () { store('gj-phase', a.getAttribute('data-gjp')); }); });
    var pg = road.closest('.mz-page'), was = false;
    function enter() { pos = 0; sel('voor'); }
    if (pg) { new MutationObserver(function () { var is = pg.classList.contains('mz-in'); if (is && !was) enter(); was = is; }).observe(pg, { attributes: true, attributeFilter: ['class'] }); if (pg.classList.contains('mz-in')) { was = true; enter(); } }
  }
  /* p06: scenario filter */
  var list = document.getElementById('p06-list');
  if (list && !list._g) {
    list._g = 1;
    function phase(k) {
      qa('.gs-tab').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-p') === k); });
      qa('.gs-card', list).forEach(function (c) { c.classList.toggle('hide', c.getAttribute('data-p') !== k); });
      list.scrollTop = 0;
    }
    qa('.gs-tab').forEach(function (b) { b.addEventListener('click', function () { phase(b.getAttribute('data-p')); }); });
    qa('.gs-mode button').forEach(function (b) { b.addEventListener('click', function () {
      qa('.gs-mode button').forEach(function (x) { x.classList.toggle('on', x === b); });
      list.classList.remove('m-dam', 'm-rivier'); var m = b.getAttribute('data-m'); if (m !== 'beide') list.classList.add('m-' + m);
    }); });
    var pg6 = list.closest('.mz-page'), was6 = false;
    function enter6() { var k = store('gj-phase'); phase(k === 'verblijf' || k === 'afscheid' ? k : 'aankomst'); store('gj-phase', ''); }
    if (pg6) { new MutationObserver(function () { var is = pg6.classList.contains('mz-in'); if (is && !was6) enter6(); was6 = is; }).observe(pg6, { attributes: true, attributeFilter: ['class'] }); if (pg6.classList.contains('mz-in')) { was6 = true; enter6(); } }
    phase('aankomst');
  }
  /* p07: mindmap */
  var map = document.getElementById('p07-map');
  if (map && !map._g) {
    map._g = 1;
    var svg = map.querySelector('.gb-lines'), NS = 'http://www.w3.org/2000/svg', lines = [];
    var DEF = { inviting: '<b>Inviting · je welkom voelen.</b> Openheid, vrijheid en uitgenodigd worden: hoe uitnodigend komt de club over? Een transparante, open entree verhoogt de ervaren gastvrijheid.', care: '<b>Care · je verzorgd voelen.</b> Ontzorgd, begrepen en erkend: merken dat er moeite voor je wordt gedaan. Ook veiligheid hoort erbij.', comfort: '<b>Comfort · je op je gemak voelen.</b> Ontspannen en comfortabel. Comfortabel zitten verhoogt het gevoel van comfort, en daarmee de ervaren gastvrijheid.' };
    function c(el) { return [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2, el.offsetWidth / 2]; }
    function line(x1, y1, x2, y2, k) { var l = document.createElementNS(NS, 'line'); l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); l.setAttribute('data-p', k); svg.appendChild(l); lines.push(l); }
    function draw() {
      svg.innerHTML = ''; lines = [];
      var cen = c(map.querySelector('.gb-center'));
      qa('.gb-pillar', map).forEach(function (p) {
        var k = p.getAttribute('data-p'), pc = c(p);
        line(cen[0] + cen[2], cen[1], pc[0] - pc[2], pc[1], k);
        qa('.gb-leaf[data-p="' + k + '"]', map).forEach(function (lf) { line(pc[0] + pc[2], pc[1], lf.offsetLeft, lf.offsetTop + lf.offsetHeight / 2, k); lines[lines.length - 1].setAttribute('data-leaf', '1'); });
      });
    }
    var cur = '';
    function sel(k) {
      cur = k;
      map.classList.toggle('f', !!k);
      map.classList.toggle('all', k === 'all');
      qa('.gb-pillar', map).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-p') === k); });
      qa('.gb-leaf', map).forEach(function (l) { l.classList.toggle('on', l.getAttribute('data-p') === k); });
      lines.forEach(function (l) { var lf = l.getAttribute('data-leaf'); l.style.opacity = lf ? ((cur === 'all' || l.getAttribute('data-p') === cur) && cur ? 1 : 0) : (k === 'all' || !k || l.getAttribute('data-p') === k ? 1 : .3); });
      document.getElementById('p07-def').innerHTML = (k === 'all' || !k) ? '<span class="muted">Inviting, Care en Comfort: de drie pijlers van gastvrijheid (Pijls e.a., 2017). Ze maken gastvrijheid meetbaar, bijvoorbeeld in belevingsonderzoek onder stadionbezoekers.</span>' : DEF[k];
    }
    qa('.gb-pillar, .gb-center', map).forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-p'); sel(cur === k ? '' : k); }); });
    draw(); setTimeout(function () { draw(); sel(cur); }, 400); sel(''); window.addEventListener('resize', function () { draw(); sel(cur); });
  }
})();

/* ---------- p02: negative ↔ positive spiral ---------- */
(function () {
  var sp = document.getElementById('p02-spiral'), b = document.getElementById('p02-flip');
  if (!sp || !b || sp._g) return; sp._g = 1;
  var mid = document.getElementById('p02-mid'), k = document.getElementById('p02-mid-k');
  function set(pos) {
    sp.classList.toggle('pos', pos);
    mid.textContent = pos ? 'Positieve spiraal' : 'Negatieve spiraal';
    k.textContent = pos ? 'Positieve veiligheid' : 'Nu vaak';
    b.textContent = pos ? '↺ Terug naar de negatieve spiraal' : 'Draai de spiraal om ↻';
  }
  b.addEventListener('click', function () { set(!sp.classList.contains('pos')); });
  var pg = sp.closest('.mz-page'), was = false;
  if (pg) new MutationObserver(function () { var is = pg.classList.contains('mz-in'); if (is && !was) set(false); was = is; }).observe(pg, { attributes: true, attributeFilter: ['class'] });
})();

/* p05: verdieping ESIM / Euro 2004, schakelaar laag/hoog profiel in popup #p05-esim (delegated; popup content is moved into the dialog) */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.es-sw button'); if (!b) return;
  var root = b.closest('.es-sw').parentNode, s = b.getAttribute('data-es');
  root.querySelector('.es-chain').className = 'es-chain es-' + s;
  root.querySelectorAll('.es-sw button').forEach(function (x) { x.classList.toggle('on', x === b); });
});

/* p04: na het laatste fluitsignaal (winst / verwacht verlies / onverwacht verlies) */
(function () {
  var box = document.getElementById('p04-res'); if (!box) return;
  var W = ['14%', '30%', '82%'];
  function set(r) {
    box.querySelectorAll('.vh-sw button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-r') == r); b.setAttribute('aria-selected', b.getAttribute('data-r') == r); });
    box.querySelectorAll('.vh-txt').forEach(function (p) { p.hidden = p.getAttribute('data-r') != r; });
    box.querySelector('.vh-fill').style.width = W[r];
  }
  box.querySelectorAll('.vh-sw button').forEach(function (b) { b.addEventListener('click', function () { set(+b.getAttribute('data-r')); }); });
  set(0);
})();

/* p07 hub: twee routes naar gedrag; klik op een stap toont betekenis en links */
(function () {
  var map = document.getElementById('p07h-map'); if (!map) return;
  var D = {
    open: ['Bewuste route · 1', 'Openstaan', 'Supporters moeten eerst zien dat er iets speelt, en dat het hen aangaat.', [[17, 'Bewustzijnsvideo'], [10, 'Campagne']]],
    begr: ['Bewuste route · 2', 'Begrijpen', 'Ze weten wat er van hen verwacht wordt, en waarom.', [[10, 'Campagne'], [11, 'Guest journey']]],
    wil:  ['Bewuste route · 2', 'Willen', 'Ze willen het zelf: omdat de groep het doet en de club het waard is.', [[5, 'De rivier en de dam'], [6, 'De kracht van de groep'], [12, 'Beleving']]],
    kun:  ['Bewuste route · 2', 'Kunnen', 'De omgeving maakt het gewenste gedrag makkelijk.', [[8, 'Ontwerpen voor gewenst gedrag'], [23, 'Interieur']]],
    doen: ['Beide routes', 'Doen', 'Het gedrag zelf, op het moment in het stadion. Steun het daar: met een steward, een seintje of een spel.', [[21, 'Stewards'], [28, 'Fan-interactie']]],
    vol:  ['Bewuste route · 4', 'Volhouden', 'Gedrag beklijft pas als de boodschap elke wedstrijd terugkomt. Dan wordt het een nieuwe gewoonte.', [[10, 'Campagne: continuïteit'], [13, 'Monitoring']]],
    auto: ['Automatische route', 'Gewoonte en omgeving', 'Veel gedrag gaat vanzelf: uit gewoonte, door de inrichting of omdat anderen het ook doen. Wie de omgeving ontwerpt, stuurt zonder dat iemand hoeft na te denken.', [[8, 'Ontwerpen voor gewenst gedrag'], [11, 'Guest journey'], [23, 'Interieur']]]
  };
  var pk = document.getElementById('p07h-pk'), ph = document.getElementById('p07h-ph'), pt = document.getElementById('p07h-pt'), pl = document.getElementById('p07h-pl');
  map.querySelectorAll('.hb-n').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = D[b.getAttribute('data-k')]; if (!d) return;
      map.querySelectorAll('.hb-n').forEach(function (x) { x.classList.toggle('on', x === b); });
      pk.textContent = d[0]; ph.textContent = d[1]; pt.textContent = d[2];
      pl.querySelectorAll('.hb-lg').forEach(function (g) { g.hidden = g.getAttribute('data-k') !== b.getAttribute('data-k'); });
    });
  });
})();

/* YouTube in popups: online (http/https) speelt de video in een iframe (youtube-nocookie);
   als los bestand (file://) weigert YouTube in te sluiten, dan blijft de knop «Bekijk op YouTube» staan. */
(function () {
  var WEB = /^https?:$/.test(location.protocol);
  function fill() {
    if (!WEB) return;
    document.querySelectorAll('.mz-dialog .yt-frame').forEach(function (fr) {
      if (fr.querySelector('iframe')) return;
      var i = document.createElement('iframe');
      i.src = 'https://www.youtube-nocookie.com/embed/' + fr.getAttribute('data-yt') + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      i.title = 'Video'; i.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; i.allowFullscreen = true;
      i.referrerPolicy = 'strict-origin-when-cross-origin';
      fr.appendChild(i); fr.classList.add('yt-live');
    });
  }
  function stop() { document.querySelectorAll('.yt-frame iframe').forEach(function (i) { var fr = i.parentNode; i.remove(); fr.classList.remove('yt-live'); }); }
  window.mzYtFill = fill;
  function sweep() { document.querySelectorAll('.yt-frame').forEach(function (fr) { if (!fr.closest('.mz-dialog')) { var i = fr.querySelector('iframe'); if (i) { i.remove(); fr.classList.remove('yt-live'); } } }); }
  new MutationObserver(function () { sweep(); fill(); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') stop(); });
  document.addEventListener('click', function (e) { if (e.target.closest && (e.target.closest('.mz-dialog-close') || e.target.classList.contains('mz-overlay'))) stop(); });
})();

/* p09: netwerkviewer laadt pas als de popup open is, en stopt weer bij sluiten */
(function () {
  function sync() {
    document.querySelectorAll('iframe.cn-frame').forEach(function (f) {
      var open = !!f.closest('.mz-dialog');
      if (open && !f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
      else if (!open && f.getAttribute('src')) { var c = f.cloneNode(false); c.removeAttribute('src'); f.replaceWith(c); }
    });
  }
  if (!document.querySelector('iframe.cn-frame')) return;
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
})();

/* Home-knop: stadionicoon + titel in de bovenbalk; klik = naar het startscherm */
(function () {
  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 4.4 22 15.2"><g stroke="none"><g transform="translate(0 0.5)"><g transform="translate(12 11) scale(1 0.58) rotate(-45) translate(-12 -12)"><ellipse cx="12" cy="12" rx="11.4" ry="8.4" fill="#A99F93"/></g></g><g transform="translate(0 1.0)"><g transform="translate(12 11) scale(1 0.58) rotate(-45) translate(-12 -12)"><ellipse cx="12" cy="12" rx="11.4" ry="8.4" fill="#A99F93"/></g></g><g transform="translate(0 1.5)"><g transform="translate(12 11) scale(1 0.58) rotate(-45) translate(-12 -12)"><ellipse cx="12" cy="12" rx="11.4" ry="8.4" fill="#A99F93"/></g></g><g transform="translate(0 2.0)"><g transform="translate(12 11) scale(1 0.58) rotate(-45) translate(-12 -12)"><ellipse cx="12" cy="12" rx="11.4" ry="8.4" fill="#A99F93"/></g></g><g transform="translate(12 11) scale(1 0.58) rotate(-45) translate(-12 -12)"> <ellipse cx="12" cy="12" rx="11.4" ry="8.4" fill="#D9534A"/><ellipse cx="12" cy="12" rx="9.9" ry="6.9" fill="#2E9C74"/> <rect x="5.0" y="7.500000000000001" width="14.0" height="9.0" rx="2.2" fill="#2b2522"/> <rect x="5.7" y="8.200000000000001" width="12.6" height="7.6000000000000005" rx="1.2" fill="#F5F0E8"/> <rect x="6.3" y="8.8" width="11.4" height="6.4" rx=".3" fill="#6A9A5E"/> <path d="M12 9.100000000000001V14.9" stroke="#F5F0E8" stroke-width=".4"/> <circle cx="12" cy="12" r="1.1" fill="none" stroke="#F5F0E8" stroke-width=".4"/> <rect x="6.6" y="10.3" width="1.6" height="3.4" fill="none" stroke="#F5F0E8" stroke-width=".4"/> <rect x="15.799999999999999" y="10.3" width="1.6" height="3.4" fill="none" stroke="#F5F0E8" stroke-width=".4"/></g></g></svg>';
  function init() {
    var t = document.querySelector('.mz-topbar .mz-title');
    if (!t || t.dataset.home) return !!t;
    t.dataset.home = '1';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'mz-home'; b.title = 'Naar het startscherm'; b.setAttribute('aria-label', 'Naar het startscherm');
    b.innerHTML = '<span class="mz-home-ic">' + SVG + '</span><span class="mz-home-t"></span>';
    b.querySelector('.mz-home-t').textContent = t.textContent;
    b.addEventListener('click', function () { if (window.MZ && window.MZ.go) window.MZ.go(0); });
    t.textContent = ''; t.appendChild(b);
    return true;
  }
  if (!init()) { var n = 0, iv = setInterval(function () { if (init() || ++n > 50) clearInterval(iv); }, 100); }
})();

/* v23: (i) in canvas labels must not toggle the checkbox */
(function(){document.querySelectorAll('.cv-i').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();});});})();
/* v24 · p09: pin op de stadionkaart opent het netwerk gefilterd op die plek */
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-popup="p09-kg"]'); if (!t) return;
    var f = document.querySelector('iframe.kg-frame'); if (!f) return;
    var base = (f.getAttribute('data-src') || '').split('#')[0], loc = t.getAttribute('data-kg-loc');
    f.setAttribute('data-src', base + (loc ? '#locatie=' + encodeURIComponent(loc) : '#magazine'));
  }, true);
})();
/* v24 · knoppen binnen een popup die een andere popup openen (via verborgen opener op de pagina) */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ond-open]'); if (!b) return;
    e.preventDefault();
    var o = document.querySelector('.ond-hid [data-popup="' + b.getAttribute('data-ond-open') + '"]');
    if (o) o.click();
  });
})();
/* v29 · p09 explorer full screen: the page asks the shell (top document) to show the tool over the whole window */
(function () {
  var isShell = document.body && document.body.getAttribute('data-mz-role') === 'shell';
  function absUrl(rel) { var a = document.createElement('a'); a.href = rel; return a.href; }
  if (!isShell) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.kg-full'); if (!b) return;
      var f = document.querySelector('iframe.kg-frame');
      var url = absUrl((f && (f.getAttribute('src') || f.getAttribute('data-src'))) || 'tools/causal-network/index.html#magazine');
      if (window.parent !== window) window.parent.postMessage({ grFull: url }, '*'); else window.open(url, '_blank');
    });
    /* the new-tab link follows the location chosen with a pin */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.kg-new'); if (!a) return;
      var f = document.querySelector('iframe.kg-frame');
      if (f && f.getAttribute('src')) a.href = absUrl(f.getAttribute('src'));
    }, true);
    return;
  }
  var ov = null;
  function close() { if (!ov) return; if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} } ov.remove(); ov = null; }
  window.addEventListener('message', function (e) {
    var url = e.data && e.data.grFull; if (!url || ov) return;
    if (!/^(file|https?):/.test(url)) return;
    ov = document.createElement('div'); ov.className = 'gr-full'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Causaal netwerk, volledig scherm');
    var back = !!e.data.back, ttl = e.data.title || 'Causaal netwerk · Van reis tot nazorg';
    ov.innerHTML = back
      ? '<div class="gr-full-bar"><button type="button">← Terug</button><span class="gr-full-t"></span></div><iframe allowfullscreen></iframe>'
      : '<div class="gr-full-bar"><span class="gr-full-t"></span><span><a target="_blank" rel="noopener">Nieuw tabblad ↗</a> <button type="button">✕ Sluiten</button></span></div><iframe allowfullscreen></iframe>';
    ov.querySelector('.gr-full-t').textContent = ttl; ov.querySelector('iframe').title = ttl;
    if (ov.querySelector('a')) ov.querySelector('a').href = url; ov.querySelector('iframe').src = url;
    ov.querySelector('button').addEventListener('click', close);
    document.body.appendChild(ov);
    if (!back) { try { if (ov.requestFullscreen) ov.requestFullscreen().catch(function () {}); } catch (err) {} }
    ov.querySelector('button').focus();
  });
  document.addEventListener('keydown', function (e) { if (ov && e.key === 'Escape') { e.stopPropagation(); close(); } }, true);
  document.addEventListener('fullscreenchange', function () { if (ov && !document.fullscreenElement) { /* user left fullscreen: keep the window overlay */ } });
})();
/* v29 · smartphone: rotate hint (shell) and 'small screen' signal from shell to pages */
(function () {
  var isShell = document.body && document.body.getAttribute('data-mz-role') === 'shell';
  if (isShell) {
    var r = document.createElement('div'); r.className = 'gr-rot'; r.setAttribute('role', 'note');
    r.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#FFCA08" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="17" rx="2"/><path d="M3 15a9 9 0 0 0 9 6.5"/><path d="M3 18.5V15h3.5"/></svg><span>Draai je telefoon voor een groter beeld.</span><button type="button" aria-label="Sluiten">×</button>';
    r.querySelector('button').addEventListener('click', function () { r.classList.add('gr-off'); });
    document.body.appendChild(r);
    var small = function () { return Math.min(window.innerWidth, window.innerHeight) < 520; };
    var tell = function () { var s = small(); document.querySelectorAll('iframe').forEach(function (f) { try { f.contentWindow.postMessage({ grSmall: s }, '*'); } catch (e) {} }); };
    window.addEventListener('resize', tell); setInterval(tell, 1500); setTimeout(tell, 300);
  } else {
    window.addEventListener('message', function (e) {
      if (e.data && typeof e.data.grSmall === 'boolean') document.documentElement.classList.toggle('gr-small', e.data.grSmall);
    });
  }
})();
/* v30 · phone portrait FLOW mode (pilot). Shell: gives FLOW pages the real screen size; page: stacks its blocks. */
(function () {
  var FLOW_PAGES = 'all';  /* 'all' or a list of page numbers, e.g. [2, 9, 13] */
  var isShell = document.body && document.body.getAttribute('data-mz-role') === 'shell';
  var FLOW_SKIP = [1];  /* pages that stay a scaled plate (picture hub) */
  function inFlow(n) { return n > 0 && FLOW_SKIP.indexOf(n) < 0 && (FLOW_PAGES === 'all' || FLOW_PAGES.indexOf(n) >= 0); }
  function phonePortrait() { return window.innerWidth < 700 && window.innerHeight > window.innerWidth; }
  if (isShell) {
    var state = null;
    function pageNo(f) { var m = /page-(\d+)\.html/.exec(f.getAttribute('src') || ''); return m ? parseInt(m[1], 10) : 0; }
    function tick() {
      if (!window.MZ || !window.MZ.current) return;
      var n = window.MZ.current() + 1, on = phonePortrait() && inFlow(n);
      var canvas = document.querySelector('.mz-canvas'), stage = document.querySelector('.mz-stage');
      if (!canvas || !stage) return;
      if (on) {
        var w = stage.clientWidth + 'px', h = stage.clientHeight + 'px', t = 'translate(-50%,-50%)';
        if (canvas.style.width !== w || canvas.style.height !== h || canvas.style.transform !== t) {
          canvas.style.width = w; canvas.style.height = h; canvas.style.transform = t;
        }
        document.body.style.setProperty('--mz-scale', 1);
      }
      if (on !== state) {
        state = on; document.body.classList.toggle('gr-flowshell', on);
        if (!on) window.dispatchEvent(new Event('resize'));  /* let the engine scale the plate again */
      }
      document.querySelectorAll('iframe.mz-frame').forEach(function (f) {
        var want = phonePortrait() && inFlow(pageNo(f));
        if (f._grFlow !== want) { try { f.contentWindow.postMessage({ grFlow: want }, '*'); f._grFlow = want; } catch (e) {} }
      });
    }
    setInterval(tick, 250); window.addEventListener('resize', function () { setTimeout(tick, 0); });
    /* a reloaded iframe must be told again */
    document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IFRAME') e.target._grFlow = undefined; }, true);
    return;
  }
  var page = document.querySelector('.mz-page'); if (!page) return;
  var prepared = false, moved = [], tweaked = [];
  function box(el) { var st = el.style; return { x: parseFloat(st.left) || 0, y: parseFloat(st.top) || 0, w: parseFloat(st.width) || 0, h: parseFloat(st.height) || 0 }; }
  function prepare() {
    if (prepared) return; prepared = true;
    var blocks = [];
    Array.prototype.forEach.call(page.children, function (el) {
      var st = el.style;
      if (el.classList.contains('ond-tab')) { el.classList.add('gr-blk'); st.order = 99999; return; }
      var b = box(el);
      if (!st.left && !st.top) {
        /* positioned by a class instead of inline: use its measured place on the plate */
        var cs = getComputedStyle(el);
        if (cs.position !== 'absolute' || cs.display === 'none' || el.classList.contains('mz-popup') || el.classList.contains('mz-layer')) return;
        b = { x: el.offsetLeft, y: el.offsetTop, w: 0, h: 0 };
      }
      if (el.classList.contains('mz-hotspot')) { el._grHot = b; return; }
      el.classList.add('gr-blk');
      st.order = String((b.x < 900 ? 0 : 10000) + Math.round(b.y));
      el._grW = b.w; el._grH = b.h; blocks.push(el);
      if (el.getAttribute('aria-hidden') === 'true' && !el.querySelector('a,button')) el.classList.add('gr-hide');
      /* empty decoration (dots, lines, glows) is left out of the column */
      if (!el.textContent.trim() && !/^(IMG|SVG|CANVAS|VIDEO|IFRAME|BUTTON|A)$/i.test(el.tagName) &&
          !el.querySelector('img,svg,canvas,video,iframe,button,a,input,select,textarea')) el.classList.add('gr-hide');
    });
    /* hotspots (pins) travel with the block they sit on */
    Array.prototype.forEach.call(page.querySelectorAll(':scope > .mz-hotspot'), function (h) {
      var p = h._grHot, host = null, area = Infinity;
      blocks.forEach(function (bl) {
        var b = box(bl); if (!b.w || !b.h) return;
        if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h && b.w * b.h < area) { host = bl; area = b.w * b.h; }
      });
      if (host) moved.push({ el: h, host: host, next: h.nextSibling, left: h.style.left, top: h.style.top, hb: box(host) });
      else h.classList.add('gr-blk', 'gr-hide');
    });
  }
  function movePins(on) {
    moved.forEach(function (m) {
      if (on) { m.host.appendChild(m.el); m.el.style.left = (parseFloat(m.left) - m.hb.x) + 'px'; m.el.style.top = (parseFloat(m.top) - m.hb.y) + 'px'; }
      else { page.insertBefore(m.el, m.next); m.el.style.left = m.left; m.el.style.top = m.top; }
    });
  }
  function untweak() { tweaked.forEach(function (t) { t.el.style.setProperty(t.p, t.v, t.pr); }); tweaked = []; }
  function tweak(el, p, v) { tweaked.push({ el: el, p: p, v: el.style.getPropertyValue(p), pr: el.style.getPropertyPriority(p) }); el.style.setProperty(p, v, 'important'); }
  function fitFixed() {
    untweak();
    var avail = page.clientWidth - 36;
    Array.prototype.forEach.call(page.querySelectorAll(':scope > .gr-blk'), function (el) {
      /* fixed-size widgets (a set width and height, with positioned parts or media inside) keep their shape and are zoomed to fit */
      var fixed = !el.classList.contains('gr-nofix') && el._grW && el._grH && (el.querySelector('svg,img,canvas,video,iframe') ||
        Array.prototype.some.call(el.querySelectorAll('*'), function (c) { return getComputedStyle(c).position === 'absolute'; }));
      el.classList.toggle('gr-fix', !!fixed);
      if (fixed) {
        el.style.setProperty('--gr-w', el._grW + 'px'); el.style.setProperty('--gr-h', el._grH + 'px');
        el.style.setProperty('--gr-z', Math.min(1, avail / el._grW).toFixed(3));
        return;
      }
      /* text blocks: wide grids get fewer columns, overflowing flex rows wrap */
      [el].concat(Array.prototype.slice.call(el.querySelectorAll('*'))).forEach(function (c) {
        if (c.closest('svg') || c.classList.contains('gr-tabbox') || c.classList.contains('og-acro') || c.classList.contains('bn-two')) return;
        var cs = getComputedStyle(c);
        if (cs.display === 'grid') {
          var n = cs.gridTemplateColumns.split(' ').filter(Boolean).length;
          var fitN = n <= 4 ? n : Math.max(1, Math.min(n, Math.floor(avail / 150)));
          if (n > fitN) tweak(c, 'grid-template-columns', 'repeat(' + fitN + ', minmax(0, 1fr))');
        } else if (cs.display.indexOf('flex') >= 0 && cs.flexDirection.indexOf('row') === 0 && c.scrollWidth > c.clientWidth + 2) {
          tweak(c, 'flex-wrap', 'wrap');
        }
      });
    });
  }
  /* ---- per-page phone rules (page number = data-mz-index + 1) ----
     order: [selector, order]  ·  unwrap: blocks whose children join the column  ·  hide: left out on the phone
     nofix: blocks that reflow instead of being zoomed  ·  row: items gathered in one tab row before the first one
     tabs: [container, items, label selector] turns a row of steps into a tab menu */
  var RULES = {
    3: { hide: ['.schets-note'] },
    6: { hide: ['#p04-show'] },
    7: { order: [['.hb-map', 500], ['.hb-panel', 600]] },
    9: { unwrap: ['.kg-txt'], order: [['.kg-txt .cn-k', 10600], ['.kg-txt h3', 10601], ['.kg-sub', 10602], ['.kg-map', 10603], ['.kg-btn', 10604], ['.les-blk', 10605], ['.gp-next', 20000]] },
    16: { hide: ['.vp-poster'], row2: '.vid-yt', order: [['.rj-take', 10500], ['.vp-links', 10600]], unwrap: [':scope > .abs:first-of-type'] },
    17: { follow: { items: '.sv-op', panel: '#p09-detail' } },
    8: { nofix: ['.vw-tabs'], sheet: { items: '.vw-q', panel: function (b) { return document.getElementById(b.getAttribute('data-tab')); } } },
    11: { hide: ['.gj-route'], nofix: ['.gj-panels'], row: '.gj-st', order: [['.gj-panels', 701], ['.les-blk', 20000]] },
    14: { hide: ['.pulse-run'], nofix: ['.pipe'], tabs: ['.pipe', '.pstep', 'h3'] },
    21: { hide: ['.pc-phone'], order: [['.pc-tabs', 700], ['.les-blk', 20000]], club: '.pc-tab' },
    22: { pop: { label: 'Het ontwerp moet … vink af ✓', title: 'Het ontwerp moet …', nodes: ['.small.muted', '#p10-checks'], order: 16 }, unwrap: [':scope > .abs:first-of-type'], order: [['.kicker:not(.abs)', 10], ['h2', 11], ['.lead', 12], ['.quote', 13], ['.abs.kicker', 14], ['.clubcards', 15], ['.small.muted', 16], ['#p10-checks', 17], [':scope > .abs[style*="left:1000px"]:not(.kicker)', 18], ['.gp-next', 19]], nofix: ['.clubcards'] },
    26: { hide: ['.fi-play', '.fi-demo'], nofix: ['.concepts'] },
    31: { nofix: ['.rs-grid'] },
    27: { nofix: ['.zb-steps'], tabs: ['.zb-steps', ':scope > li', 'h3', 'vert'] }
  };
  var undo = [];
  function rule() { return RULES[parseInt(document.body.getAttribute('data-index'), 10)] || {}; }
  function q(sel) { try { return Array.prototype.slice.call(page.querySelectorAll(sel)); } catch (e) { return []; } }
  function applyRules() {
    var R = rule();
    q(':scope > .sv-nav').forEach(function (n) { n.classList.add('gr-blk'); n.style.order = '-100'; });
    var nav = page.querySelector(':scope > .sv-nav'), kick = nav && page.querySelector(':scope > .abs .kicker');
    if (kick) {
      var kh = { parent: kick.parentNode, next: kick.nextSibling };
      page.insertBefore(kick, nav); kick.classList.add('gr-blk', 'gr-kick'); kick.style.order = '-101';
      undo.push(function () { kh.parent.insertBefore(kick, kh.next); kick.classList.remove('gr-blk', 'gr-kick'); kick.style.order = ''; });
    }
    if (R.follow) {
      var fp = page.querySelector(R.follow.panel);
      if (fp) {
        var fh = { parent: fp.parentNode, next: fp.nextSibling }, fo = fp.style.order;
        var place = function (it) { if (it) { it.parentNode.insertBefore(fp, it.nextSibling); fp.classList.add('gr-follow'); } };
        place(page.querySelector(R.follow.items + '.on') || page.querySelector(R.follow.items));
        var onClick = function (e) { var it = e.target.closest && e.target.closest(R.follow.items); if (it) setTimeout(function () { place(it); }, 0); };
        page.addEventListener('click', onClick);
        undo.push(function () { page.removeEventListener('click', onClick); fh.parent.insertBefore(fp, fh.next); fp.classList.remove('gr-follow'); fp.style.order = fo; });
      }
    }
    (R.unwrap || []).forEach(function (sel) { q(sel).forEach(function (el) { el.classList.add('gr-unwrap'); undo.push(function () { el.classList.remove('gr-unwrap'); }); }); });
    (R.hide || []).forEach(function (sel) { q(sel).forEach(function (el) { el.classList.add('gr-ph-hide'); undo.push(function () { el.classList.remove('gr-ph-hide'); }); }); });
    (R.nofix || []).forEach(function (sel) { q(sel).forEach(function (el) { el.classList.add('gr-nofix'); }); });
    (R.order || []).forEach(function (o) { q(o[0]).forEach(function (el) { var v = el.style.order; el.style.order = String(o[1]); undo.push(function () { el.style.order = v; }); }); });
    if (R.row) {
      var items = q(R.row);
      if (items.length) {
        var row = document.createElement('div'); row.className = 'gr-row gr-blk'; row.style.order = '700';
        var homes = items.map(function (el) { return { el: el, next: el.nextSibling, parent: el.parentNode }; });
        items[0].parentNode.insertBefore(row, items[0]); items.forEach(function (el) { row.appendChild(el); });
        undo.push(function () { homes.forEach(function (h) { h.parent.insertBefore(h.el, h.next); }); row.remove(); });
      }
    }
    if (R.pop) {
      var nodes = []; R.pop.nodes.forEach(function (sel) { nodes = nodes.concat(q(sel)); });
      if (nodes.length) {
        var pb = document.createElement('button'); pb.type = 'button'; pb.className = 'btn yellow gr-popbtn gr-blk'; pb.textContent = R.pop.label; pb.style.order = String(R.pop.order);
        nodes.forEach(function (n) { n.classList.add('gr-ph-hide'); });
        page.appendChild(pb);
        pb.addEventListener('click', function () { openSheet(nodes, R.pop.title); });
        undo.push(function () { pb.remove(); nodes.forEach(function (n) { n.classList.remove('gr-ph-hide'); }); });
      }
    }
    if (R.row2) {
      var vs = q(R.row2);
      if (vs.length) {
        var r2 = document.createElement('div'); r2.className = 'gr-row2 gr-blk'; r2.style.order = '10400';
        var hs = vs.map(function (el) { return { el: el, next: el.nextSibling, parent: el.parentNode }; });
        vs[0].parentNode.insertBefore(r2, vs[0]); vs.forEach(function (el) { r2.appendChild(el); });
        undo.push(function () { hs.forEach(function (h) { h.parent.insertBefore(h.el, h.next); }); r2.remove(); });
      }
    }
    if (R.tabs) {
      var box = page.querySelector(R.tabs[0]); if (box) {
        var its = Array.prototype.slice.call(box.querySelectorAll(R.tabs[1]));
        var bar = document.createElement('div'); bar.className = 'gr-tabbar';
        its.forEach(function (it, i) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'gr-tabbtn';
          var lab = it.querySelector(R.tabs[2]); b.innerHTML = (R.tabs[3] === 'vert' ? '<i>' + (i + 1) + '</i>' : '') + (lab ? lab.innerHTML : String(i + 1));
          b.addEventListener('click', function () { show(i); });
          bar.appendChild(b);
        });
        function show(k) { its.forEach(function (it, i) { it.classList.toggle('gr-tab-on', i === k); bar.children[i].classList.toggle('on', i === k); }); }
        box.classList.add('gr-tabbox'); if (R.tabs[3] === 'vert') box.classList.add('gr-vert');
        box.insertBefore(bar, box.firstChild); show(0);
        undo.push(function () { bar.remove(); box.classList.remove('gr-tabbox', 'gr-vert'); its.forEach(function (it) { it.classList.remove('gr-tab-on'); }); });
      }
    }
  }
  function clearRules() { undo.reverse().forEach(function (f) { f(); }); undo = []; }
  /* p08: a quadrant opens its explanation as a sheet over the page */
  var sheet = null;
  document.addEventListener('click', function (e) {
    var R = rule(); if (!document.documentElement.classList.contains('gr-flow')) return;
    if (R.sheet) {
      var b = e.target.closest && e.target.closest(R.sheet.items); if (!b) return;
      var panel = R.sheet.panel(b); if (!panel) return;
      if (sheet) closeSheet();
      sheet = document.createElement('div'); sheet.className = 'gr-sheet'; sheet.setAttribute('role', 'dialog');
      sheet.innerHTML = '<button type="button" class="gr-sheet-x" aria-label="Sluiten">✕ Sluiten</button>';
      var home = { parent: panel.parentNode, next: panel.nextSibling };
      sheet.appendChild(panel); panel.classList.add('gr-in-sheet'); document.body.appendChild(sheet);
      sheet._home = home; sheet._panel = panel;
      sheet.querySelector('.gr-sheet-x').addEventListener('click', closeSheet);
    }
    if (R.club) {
      var t = e.target.closest && e.target.closest(R.club); if (!t) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var c = t.getAttribute('data-c'), a = document.createElement('a');
      a.href = '../tools/reporting-concepts/' + c + '.html';
      window.parent.postMessage({ grFull: a.href, title: (t.textContent || '').trim(), back: true }, '*');
    }
  }, true);
  function openSheet(nodes, title) {
    if (sheet) closeSheet();
    sheet = document.createElement('div'); sheet.className = 'gr-sheet'; sheet.setAttribute('role', 'dialog');
    sheet.innerHTML = '<button type="button" class="gr-sheet-x" aria-label="Sluiten">✕ Sluiten</button>' + (title ? '<h3 class="gr-sheet-h"></h3>' : '');
    if (title) sheet.querySelector('.gr-sheet-h').textContent = title;
    sheet._moved = nodes.map(function (n) { var h = { el: n, parent: n.parentNode, next: n.nextSibling }; n.classList.add('gr-in-sheet'); sheet.appendChild(n); return h; });
    document.body.appendChild(sheet);
    sheet.querySelector('.gr-sheet-x').addEventListener('click', closeSheet);
  }
  function closeSheet() {
    if (!sheet) return;
    if (sheet._moved) sheet._moved.forEach(function (h) { h.el.classList.remove('gr-in-sheet'); h.parent.insertBefore(h.el, h.next); });
    else { var h = sheet._home; sheet._panel.classList.remove('gr-in-sheet'); h.parent.insertBefore(sheet._panel, h.next); }
    sheet.remove(); sheet = null;
  }
  var flowOn = false;
  function set(on) {
    if (on === flowOn) { if (on) fitFixed(); return; }
    flowOn = on;
    if (on) prepare();
    document.documentElement.classList.toggle('gr-flow', on);
    movePins(on);
    if (on) { applyRules(); fitFixed(); window.scrollTo(0, 0); } else { closeSheet(); clearRules(); untweak(); }
  }
  window.addEventListener('message', function (e) { if (e.data && typeof e.data.grFlow === 'boolean') set(e.data.grFlow); });
  window.addEventListener('resize', function () { if (document.documentElement.classList.contains('gr-flow')) fitFixed(); });
})();
