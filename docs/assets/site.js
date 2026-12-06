// Monkey Player website. No tracking, no third-party scripts.
(() => {
  'use strict';
  const REPO = 'robinjoseph1998/monkey-player-releases';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // ---------- which system is this visitor on? ----------
  const ua = navigator.userAgent || '';
  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const os = /Android|iPhone|iPad|iPod/i.test(ua) ? 'mobile'
    : /Win/i.test(plat) || /Windows/i.test(ua) ? 'windows'
    : /Mac/i.test(plat) ? 'mac'
    : /Linux|X11|CrOS/i.test(plat + ua) ? 'ubuntu' : 'unknown';

  // ---------- release assets (static v0.1.0 fallback, refreshed from GitHub) ----------
  const assets = {
    winexe: { re: /-windows-x64-setup\.exe$/ }, winzip: { re: /-windows-x64\.zip$/ },
    deb: { re: /_amd64\.deb$/ }, tar: { re: /-linux-amd64\.tar\.gz$/ }, sums: { re: /^SHA256SUMS$/ },
  };
  const mb = (bytes) => (bytes / 1048576).toFixed(1) + ' MB';

  function setPrimary() {
    const btn = $('#primary-dl'), label = $('#primary-label'), note = $('#primary-note');
    if (!btn) return;
    const pick = { windows: ['winexe', 'Download for Windows'], ubuntu: ['deb', 'Download for Ubuntu'] }[os];
    if (pick) {
      const a = $(`.dl[data-asset="${pick[0]}"]`);
      if (a) btn.href = a.href;
      label.textContent = pick[1];
      const size = $(`[data-size="${pick[0]}"]`);
      note.textContent = `${size ? size.textContent + ' · ' : ''}Free (MIT license) · No ads · No telemetry`;
      btn.addEventListener('click', () => setTimeout(() => location.hash = '#install', 400));
    } else if (os === 'mac') {
      label.textContent = 'See downloads'; note.textContent = 'macOS is coming next. Ubuntu and Windows builds are ready.';
    } else if (os === 'mobile') {
      label.textContent = 'See downloads'; note.textContent = 'Monkey Player is a desktop app for Ubuntu and Windows.';
    }
  }

  async function refreshRelease() {
    try {
      const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) return;
      const rel = await r.json();
      if (rel.tag_name) $$('[data-version]').forEach((el) => (el.textContent = rel.tag_name));
      for (const [key, a] of Object.entries(assets)) {
        const hit = (rel.assets || []).find((x) => a.re.test(x.name));
        if (!hit) continue;
        $$(`[data-asset="${key}"]`).forEach((el) => (el.href = hit.browser_download_url));
        $$(`[data-name="${key}"]`).forEach((el) => (el.textContent = hit.name));
        $$(`[data-size="${key}"]`).forEach((el) => (el.textContent = mb(hit.size)));
      }
      setPrimary();
    } catch (_) { /* offline or rate-limited: the static v0.1.0 links still work */ }
  }

  // ---------- install tabs ----------
  function initTabs() {
    const tabs = $$('.tabs [role="tab"]');
    if (!tabs.length) return;
    const show = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    const want = { windows: 'tab-windows', ubuntu: 'tab-ubuntu', mac: 'tab-mac' }[os];
    if (want && $('#' + want)) show($('#' + want));
  }

  // ---------- copy buttons ----------
  function initCopy() {
    $$('.copy').forEach((b) => b.addEventListener('click', async () => {
      const text = b.parentElement.querySelector('code').innerText.trim();
      try { await navigator.clipboard.writeText(text); } catch (_) {
        const ta = Object.assign(document.createElement('textarea'), { value: text });
        document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      b.textContent = 'Copied'; b.classList.add('ok');
      setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1600);
    }));
  }

  // ---------- screenshot lightbox ----------
  function initLightbox() {
    $$('.gallery img, img[data-zoom]').forEach((img) => img.addEventListener('click', () => {
      const lb = document.createElement('div');
      lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', img.alt);
      lb.innerHTML = `<img src="${img.currentSrc || img.src}" alt="">`;
      const close = () => { lb.remove(); document.removeEventListener('keydown', esc); };
      const esc = (e) => e.key === 'Escape' && close();
      lb.addEventListener('click', close); document.addEventListener('keydown', esc);
      document.body.append(lb);
    }));
  }

  // ---------- guide: highlight the section being read ----------
  function initScrollSpy() {
    const links = $$('.toc a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove('on'));
        const a = map.get(e.target.id);
        if (a) { a.classList.add('on'); const t = a.parentElement; const l = a.offsetLeft - t.offsetLeft - t.clientWidth / 2 + a.clientWidth / 2; if (t.scrollWidth > t.clientWidth) t.scrollTo({ left: Math.max(0, l), behavior: 'smooth' }); else if (a.offsetTop < t.parentElement.scrollTop || a.offsetTop > t.parentElement.scrollTop + t.parentElement.clientHeight - 40) t.parentElement.scrollTo({ top: a.offsetTop - 80, behavior: 'smooth' }); }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // ---------- annotated screenshots: hover a legend row to light up its pin ----------
  function initPins() {
    $$('.annot').forEach((box) => {
      $$('[data-pin]', box).forEach((row) => {
        const pin = $(`.pin[data-n="${row.dataset.pin}"]`, box);
        if (!pin) return;
        const on = () => pin.classList.add('hot'), off = () => pin.classList.remove('hot');
        row.addEventListener('mouseenter', on); row.addEventListener('mouseleave', off);
        row.addEventListener('focusin', on); row.addEventListener('focusout', off);
      });
    });
  }

  // ---------- gentle fade-in as sections scroll into view ----------
  function initReveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = $$('.card, .stat, .gallery figure, .steps > li, .note, .g-card, .annot, .keys > div');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight) return; // already on screen: never hide it
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 60 + 'ms';
      io.observe(el);
    });
  }

  setPrimary(); initTabs(); initCopy(); initLightbox(); initScrollSpy(); initPins(); initReveal();
  refreshRelease();
})();
