/* ZarasiLife prototype v3: motion layer. Vanilla JS, no libraries.
   Everything here is progressive enhancement: the page is complete without it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var R = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('mo');            // tells the failsafe in <head> that this script ran
  if (R) { root.classList.remove('js'); return; }   // reduced motion: leave the static page exactly as it is

  var digital = document.body.classList.contains('digital');
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var wide = window.matchMedia('(min-width:1000px)');
  var raf = window.requestAnimationFrame.bind(window);

  /* ---------- nav: shrink + blur on scroll ---------- */
  var nav = document.querySelector('.nav');
  var heroEl = document.querySelector('.h-hero');
  var ticking = false, lastY = -1;
  function onScroll() {
    if (ticking) return; ticking = true;
    raf(function () {
      ticking = false;
      var y = window.pageYOffset;
      if (nav) nav.classList.toggle('sm', y > 24);
      if (heroEl && heroOn) parallaxScroll(y);
    });
  }

  /* ---------- mobile menu: slides in (details stays the no-JS fallback) ---------- */
  var det = document.getElementById('menu');
  if (det) {
    var sum = det.querySelector('summary'), closeT;
    var openM = function () { clearTimeout(closeT); det.setAttribute('open', ''); void det.offsetWidth; det.classList.add('shown'); };
    var closeM = function () { det.classList.remove('shown'); closeT = setTimeout(function () { if (!det.classList.contains('shown')) det.removeAttribute('open'); }, 420); };
    sum.addEventListener('click', function (e) {
      if (wide.matches) return;
      e.preventDefault();
      det.classList.contains('shown') ? closeM() : openM();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && det.classList.contains('shown')) { closeM(); sum.focus(); } });
    document.addEventListener('click', function (e) { if (det.classList.contains('shown') && !det.contains(e.target)) closeM(); });
    var syncMenu = function () { if (wide.matches) det.classList.remove('shown'); };
    wide.addEventListener ? wide.addEventListener('change', syncMenu) : wide.addListener(syncMenu);
  }

  /* ---------- scroll reveals ---------- */
  var SEL = '.universe .intro,.ucard,.ai .wrap>div,.ai li,.story2 .ph-img,.story2 .st>*,.fitem,main .wrap>h2,main .wrap>.eyebrow,main .wrap>.lead,' +
    '.card,.door,.essay,.grid>*,.story li,.steps li,details.faq,.notice,.btn-row,.split>div,.alt .wrap>*,footer .cols>div';
  var vh = window.innerHeight;
  var list = [].slice.call(document.querySelectorAll(SEL)).filter(function (el) {
    if (el.closest('.h-hero')) return false;
    if (el.closest('.hero')) return false;
    return el.getBoundingClientRect().top > vh * 0.92;           // only things below the fold
  });
  var seen = new Set(list), groups = new Map();
  list = list.filter(function (el) { var p = el.parentElement; while (p) { if (seen.has(p)) return false; p = p.parentElement; } return true; });
  list.forEach(function (el) {
    var p = el.parentElement, i = groups.get(p) || 0; groups.set(p, i + 1);
    el.style.setProperty('--d', Math.min(i, 6) * 90 + 'ms');
    el.classList.add('rv');
  });
  var special = [].slice.call(document.querySelectorAll('.quote,.ai'));
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.add('in');
      if (el.classList.contains('rv')) {
        var d = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
        setTimeout(function () { el.classList.remove('rv'); }, d + 1100);   // hand control back to hover transitions
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;
  if (io) { list.concat(special).forEach(function (el) { io.observe(el); }); }
  else { list.concat(special).forEach(function (el) { el.classList.remove('rv'); el.classList.add('in'); }); }

  /* ---------- hero: parallax, handwritten extras, pausing ---------- */
  var heroOn = false;
  var vis = heroEl && heroEl.querySelector('.vis');
  var mx = 0, my = 0, cx = 0, cy = 0, sy = 0, running = false;
  function paint() {
    if (!vis) return;
    var s = vis.style;
    s.setProperty('--bx', (-cx * 14 + 0).toFixed(1) + 'px');
    s.setProperty('--by', (-cy * 8 + sy * 0.1).toFixed(1) + 'px');
    s.setProperty('--px', (cx * 7).toFixed(1) + 'px');
    s.setProperty('--py', (cy * 4 + sy * 0.03).toFixed(1) + 'px');
    s.setProperty('--cx', (cx * 16).toFixed(1) + 'px');
    s.setProperty('--cy', (cy * 9 + sy * 0.05).toFixed(1) + 'px');
  }
  function loop() {
    cx += (mx - cx) * 0.07; cy += (my - cy) * 0.07; paint();
    if (Math.abs(mx - cx) > 0.002 || Math.abs(my - cy) > 0.002) raf(loop); else running = false;
  }
  function kick() { if (!running) { running = true; raf(loop); } }
  function parallaxScroll(y) { sy = Math.min(y, 220); paint(); }
  if (heroEl && vis) {
    if (fine) {
      heroEl.addEventListener('pointermove', function (e) {
        if (!heroOn) return;
        var r = heroEl.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2; my = ((e.clientY - r.top) / r.height - 0.5) * 2; kick();
      });
      heroEl.addEventListener('pointerleave', function () { mx = 0; my = 0; kick(); });
    }
    // pause loops (glow, motes, cycling words) when the hero is off-screen or the tab is hidden
    var inView = true;
    var setHero = function () {
      heroOn = inView && !document.hidden;
      heroEl.classList.toggle('is-paused', !heroOn);
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; setHero(); }, { threshold: 0 }).observe(heroEl);
    document.addEventListener('visibilitychange', setHero);
    setHero();

    // extra versions cycle under "… and a few more versions"
    var ul = heroEl.querySelector('.checklist');
    if (ul) {
      var extra = ['Founder', 'Dreamer', 'Seeker', 'Storyteller'], k = 0;
      var li = document.createElement('li'); li.className = 'cyc'; li.setAttribute('aria-hidden', 'true');
      li.innerHTML = '<span class="cw"></span> ✓';
      ul.appendChild(li);
      var cw = li.querySelector('.cw');
      var step = function () {
        if (!heroOn) return;
        li.classList.remove('on');
        setTimeout(function () { cw.textContent = extra[k++ % extra.length]; li.classList.add('on'); }, 650);
      };
      setTimeout(function () { cw.textContent = extra[k++ % extra.length]; li.classList.add('on'); setInterval(step, 3000); }, 4800);
    }
  }
  /* ---------- AI strip: pause its travelling light off-screen ---------- */
  var ai = document.querySelector('.ai');
  if (ai && 'IntersectionObserver' in window) {
    var aiView = true;
    var setAi = function () { ai.classList.toggle('is-paused', !aiView || document.hidden); };
    new IntersectionObserver(function (es) { aiView = es[0].isIntersecting; setAi(); }, { threshold: 0 }).observe(ai);
    document.addEventListener('visibilitychange', setAi);
  }

  /* ---------- universe cards: subtle 3D tilt (desktop pointer only) ---------- */
  if (fine && !digital) {
    [].slice.call(document.querySelectorAll('.ucard')).forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        if (!wide.matches) return;
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
      });
      c.addEventListener('pointerleave', function () { c.style.removeProperty('--ry'); c.style.removeProperty('--rx'); });
    });
  }

  /* ---------- page transitions: CSS View Transitions where supported, otherwise a short fade-out ---------- */
  if (!root.classList.contains('vt')) {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      var u; try { u = new URL(a.href, location.href); } catch (_) { return; }
      if (u.origin !== location.origin || u.pathname === location.pathname && u.hash) return;
      if (u.href === location.href) return;
      e.preventDefault(); root.classList.add('leaving');
      setTimeout(function () { location.href = a.href; }, 240);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('leaving'); });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
