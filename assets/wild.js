/* Danny Skilton portfolio, wildcard: rendering, routing, layout, viewer.
   Content comes from content.js (window.SITE), shared with the classic design. */
(() => {
  'use strict';

  const S = window.SITE;
  const doc = document;
  const projects = S.projects;
  const films = (S.film && S.film.items) || [];
  const bySlug = Object.fromEntries(projects.map(p => [p.slug, p]));
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  // Where the site lives: the folder above assets/wild.js. Each page has its
  // own address one level down (about/, film/, held-against-the-earth/), so
  // every file path and link is built from here.
  const ROOT = new URL('../', doc.currentScript.src);
  const at = p => new URL(p, ROOT).href;
  const route = key => ROOT.pathname + (key ? key + '/' : '');

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  function h(tag, attrs, ...kids) {
    const n = doc.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k === 'style') for (const [p, val] of Object.entries(v)) n.style.setProperty(p, val);
        else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) n.append(kid);
    return n;
  }

  const fullPath = (folder, file) => at(`photos/${folder}/${file}`);
  const thumbPath = (folder, file) => at(`photos/${folder}/thumbs/${file}`);
  const widthAt = (ratio, longEdge) => Math.round(ratio >= 1 ? longEdge : longEdge * ratio);
  const pad = n => String(n).padStart(2, '0');

  // Text with [words](https://...) links in it, as page nodes.
  function rich(t) {
    const out = []; let last = 0;
    String(t).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, words, url, at) => {
      if (at > last) out.push(t.slice(last, at));
      out.push(h('a', { href: url, target: '_blank', rel: 'noopener', text: words }));
      last = at + m.length; return m;
    });
    if (last < t.length) out.push(t.slice(last));
    return out;
  }

  function photo(folder, item, opts = {}) {
    // A photo is a file in photos/<folder>/, or a web address in `src` (with
    // an optional smaller `thumb`), such as a frame hosted on Vimeo.
    const remote = /^https?:/.test(item.src || '');
    const full = remote ? item.src : fullPath(folder, item.file);
    const thumb = remote ? (item.thumb || item.src) : thumbPath(folder, item.file);
    const r = item.ratio || 1.5;
    const img = h('img', {
      alt: item.alt || item.caption || opts.alt || '',
      decoding: 'async',
      loading: opts.eager ? 'eager' : 'lazy',
      draggable: S.protectImages ? 'false' : null,
    });
    if (opts.priority) img.setAttribute('fetchpriority', 'high');
    if (item.pos) img.style.objectPosition = item.pos;  // which part stays in view when cropped
    img.sizes = opts.sizes || '100vw';
    img.srcset = `${thumb} ${widthAt(r, S.imageSizes.thumb)}w, ${full} ${widthAt(r, S.imageSizes.full)}w`;
    img.src = full;
    let retried = false;
    img.addEventListener('error', () => {
      if (retried) return;
      retried = true;
      img.removeAttribute('srcset');
      img.removeAttribute('sizes');
      img.src = full;
    });
    const done = () => {
      img.classList.add('is-loaded');
      if (img.parentElement) img.parentElement.classList.add('is-done');
    };
    img.addEventListener('load', done);
    if (img.complete && img.naturalWidth) requestAnimationFrame(done);
    return img;
  }

  function measure(folder, items) {
    const missing = items.filter(i => !i.ratio);
    return Promise.all(missing.map(item => new Promise(resolve => {
      const probe = new Image();
      let triedFull = false;
      probe.onload = () => { item.ratio = probe.naturalWidth / probe.naturalHeight || 1.5; resolve(); };
      probe.onerror = () => {
        if (!triedFull) { triedFull = true; probe.src = fullPath(folder, item.file); }
        else { item.ratio = 1.5; resolve(); }
      };
      probe.src = thumbPath(folder, item.file);
    })));
  }

  function fitBox(ratio, W, H) {
    let w = W, hh = W / ratio;
    if (hh > H) { hh = H; w = H * ratio; }
    return [Math.floor(w), Math.floor(hh)];
  }

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  /* ------------------------------------------------------------------
     Header and menu
     ------------------------------------------------------------------ */
  const navItems = () => [
    { href: route('') + '#work', key: 'work', text: 'Work', count: projects.length },
    films.length ? { href: route('film'), key: 'film', text: 'Film', count: films.length } : null,
    { href: route('prints'), key: 'prints', text: 'Prints' },
    { href: route('about'), key: 'about', text: 'About' },
  ].filter(Boolean);

  const navLink = it => h('a', { href: it.href, 'data-route': it.key }, it.text, it.count ? h('sup', { text: String(it.count) }) : null);

  const menuBtn = h('button', { class: 'menu-btn', type: 'button', text: 'Menu', 'aria-expanded': 'false', 'aria-controls': 'menu', onclick: () => openMenu() });
  const top = h('header', { class: 'top' },
    h('a', { class: 'mark', href: route(''), text: S.name, 'aria-label': `${S.name}, home` }),
    h('nav', { 'aria-label': 'Main' }, navItems().map(navLink)),
    menuBtn
  );

  const menu = h('div', { class: 'menu', id: 'menu', hidden: true, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu' },
    h('div', { class: 'menu-head' },
      h('a', { class: 'mark', href: route(''), text: S.name }),
      h('button', { type: 'button', text: 'Close', onclick: () => closeMenu() })),
    h('ul', null, navItems().map(it => h('li', null, navLink(it)))),
    h('div', { class: 'menu-foot' },
      h('a', { href: S.instagram.url, target: '_blank', rel: 'noopener', text: S.instagram.handle }),
      h('span', { text: S.location }))
  );

  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('is-locked');
    menu.querySelector('button').focus();
  }
  function closeMenu(silent) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('is-locked');
    if (!silent) menuBtn.focus();
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  const LB = (() => {
    const frame = h('div', { class: 'lb-img ph' });
    const cap = h('p', { class: 'lb-cap' });
    const count = h('span', { 'aria-live': 'polite' });
    const closeBtn = h('button', { class: 'lb-close', type: 'button', text: 'Close', onclick: () => close() });
    const prevBtn = h('button', { type: 'button', text: 'Previous', onclick: () => go(-1) });
    const nextBtn = h('button', { type: 'button', text: 'Next', onclick: () => go(1) });
    const stage = h('div', { class: 'lb-stage' },
      h('button', { class: 'lb-zone prev', type: 'button', tabindex: '-1', 'aria-hidden': 'true', onclick: () => go(-1) }),
      h('button', { class: 'lb-zone next', type: 'button', tabindex: '-1', 'aria-hidden': 'true', onclick: () => go(1) }),
      frame);
    const root = h('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Photograph viewer', hidden: true },
      h('div', { class: 'lb-top' }, h('span', { class: 'mark', text: S.name }), closeBtn),
      stage,
      h('div', { class: 'lb-bar' }, cap, h('div', { class: 'lb-nav' }, prevBtn, nextBtn, count)));

    let folder = '', list = [], i = 0, captionFor = () => [], rightsLine, lastFocus = null, isOpen = false;

    function fit() {
      if (!isOpen) return;
      const [w, hh] = fitBox(list[i].ratio || 1.5, stage.clientWidth, stage.clientHeight);
      frame.style.width = w + 'px';
      frame.style.height = hh + 'px';
      const img = frame.querySelector('img');
      if (img) img.sizes = w + 'px';
    }
    function preload(k) {
      const item = list[(k + list.length) % list.length];
      if (!item) return;
      const r = item.ratio || 1.5;
      const [w] = fitBox(r, stage.clientWidth, stage.clientHeight);
      const im = new Image();
      im.sizes = w + 'px';
      const f = item.folder || folder;
      im.srcset = `${thumbPath(f, item.file)} ${widthAt(r, S.imageSizes.thumb)}w, ${fullPath(f, item.file)} ${widthAt(r, S.imageSizes.full)}w`;
    }
    function show() {
      frame.classList.remove('is-done');
      frame.replaceChildren(photo(list[i].folder || folder, list[i], { eager: true }));
      fit();
      const own = (list[i].folder || folder) !== 'film/bts';   // behind-the-scenes photos may be by others
      // A series with its own credit line shows that instead of the © line.
      const line = rightsLine || (S.protectImages && own ? `© ${S.name}` : null);
      cap.replaceChildren(...[...captionFor(list[i], i),
        line ? h('span', { class: 'lb-rights', text: line }) : null].filter(Boolean));
      count.textContent = `${pad(i + 1)} / ${pad(list.length)}`;
      preload(i + 1);
      preload(i - 1);
    }
    function go(step) { i = (i + step + list.length) % list.length; show(); }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'Tab') {
        const f = [closeBtn, prevBtn, nextBtn];
        const at = f.indexOf(doc.activeElement);
        e.preventDefault();
        f[e.shiftKey ? (at <= 0 ? f.length - 1 : at - 1) : (at + 1) % f.length].focus();
      }
    }
    let tx = 0, ty = 0;
    stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    window.addEventListener('resize', fit);

    function open(f, items, index, captionFn, rights) {
      folder = f; list = items; i = index; captionFor = captionFn || (() => []); rightsLine = rights || null;
      lastFocus = doc.activeElement;
      root.hidden = false;
      isOpen = true;
      doc.body.classList.add('is-locked');
      show();
      requestAnimationFrame(() => root.classList.add('is-open'));
      doc.addEventListener('keydown', onKey);
      closeBtn.focus({ preventScroll: true });
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      root.classList.remove('is-open');
      doc.removeEventListener('keydown', onKey);
      doc.body.classList.remove('is-locked');
      setTimeout(() => { root.hidden = true; frame.replaceChildren(); }, 300);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    return { root, open, close, get isOpen() { return isOpen; } };
  })();

  /* ------------------------------------------------------------------
     Film: hover cue and inline player
     ------------------------------------------------------------------ */
  function embedUrl(u) {
    // Vimeo, including private links: vimeo.com/<id>/<hash> or ...?h=<hash>
    let m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]{6,}))?/);
    if (m) {
      const hash = m[2] || (u.match(/[?&]h=([0-9a-f]+)/) || [])[1];
      return `https://player.vimeo.com/video/${m[1]}?${hash ? `h=${hash}&` : ''}autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
    }
    m = u.match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/);
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`;
    return null;
  }

  // A ring that draws itself around a play mark, with a label underneath.
  function cue(label) {
    const s = h('span', { class: 'cue', 'aria-hidden': 'true' });
    s.innerHTML = '<svg viewBox="0 0 72 72"><circle class="ring" cx="36" cy="36" r="32" fill="none" stroke="currentColor" stroke-width="1.2"/><path class="tri" d="M30 25 L48 36 L30 47 Z" fill="currentColor"/></svg>';
    s.append(h('span', { class: 'cue-label', text: label }));
    return s;
  }

  // Poster frame with a play button; swaps in the film when pressed.
  function screen(f) {
    const box = h('div', { class: 'screen', style: { '--r': String(f.still.ratio || 1.7778) } });
    const ready = !!f.video;
    const btn = h('button', {
      class: 'screen-play' + (ready ? '' : ' is-waiting'), type: 'button',
      'aria-label': ready ? `${f.label || 'Play trailer'}: ${f.title}` : 'Trailer coming soon',
      onclick: () => { if (ready) playInto(box, f); },
    }, cue(ready ? (f.label || 'Play trailer') : 'Trailer coming soon'));
    box.append(h('div', { class: 'screen-poster ph' }, photo('film', f.still, { eager: true, priority: true, sizes: '100vw', alt: `Still from ${f.title}` })), btn);
    return box;
  }

  // Puts the video into a .screen box and starts it.
  function playInto(box, f) {
    const url = f.video.trim();
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) {
      const v = h('video', { src: /^https?:/.test(url) ? url : fullPath('film', url), controls: true, autoplay: true, playsinline: true });
      v.addEventListener('loadedmetadata', () => { if (v.videoWidth) box.style.setProperty('--r', String(v.videoWidth / v.videoHeight)); });
      box.replaceChildren(v);
      return;
    }
    const src = embedUrl(url);
    if (!src) { window.open(url, '_blank', 'noopener'); return; }
    box.style.setProperty('--r', String(f.videoRatio || 1.7778));
    box.replaceChildren(h('iframe', { src, title: f.title, allow: 'autoplay; fullscreen; picture-in-picture', allowfullscreen: true }));
  }

  /* ------------------------------------------------------------------
     Views
     ------------------------------------------------------------------ */
  const view = h('div', { class: 'view' });
  let cleanups = [];
  const onCleanup = fn => cleanups.push(fn);

  function pageHead(title, facts, text) {
    return headParts(title, facts, text).filter(Boolean);
  }
  function headParts(title, facts, text) {
    return [
      h('header', { class: 'p-head grid' }, h('h1', { class: 'display', text: title })),
      (facts && facts.length) || (text && text.length) ? h('div', { class: 'p-info grid' },
        facts && facts.length ? h('dl', { class: `facts n${facts.length}` }, facts.map(([k, v]) => h('div', null, h('dt', { text: k }), h('dd', { text: v })))) : null,
        text && text.length ? h('div', { class: facts && facts.length ? 'p-text' : 'p-text solo' }, text.map(t => h('p', null, rich(t)))) : null
      ) : null,
    ];
  }

  // Cursor-following preview for the index (mouse only). Resting on a name
  // shows its cover, then slowly crossfades through the rest of the project.
  // Each name remembers where it got to.
  function previews(index, entries) {
    if (!finePointer.matches) return;
    const hold = (Number(S.previewCycle) || 0) * 1000;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = h('div', { class: 'preview', 'aria-hidden': 'true' });
    doc.body.append(box);
    onCleanup(() => box.remove());

    const cache = new Map();
    const imgFor = ({ folder, item }) => {
      const key = folder + '/' + item.file;
      if (!cache.has(key)) {
        const r = item.ratio || 1.5, w = r >= 1 ? 340 : 230;
        const img = photo(folder, item, { eager: true, sizes: '340px' });
        img.classList.add('pv');
        img.style.width = w + 'px';
        img.style.height = Math.round(w / r) + 'px';
        cache.set(key, img);
      }
      return cache.get(key);
    };
    entries.forEach(e => imgFor(e.frames[e.pos]));   // covers load up front

    let fw = 340, fh = 227, mx = 0, my = 0;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, running = false;
    let active = -1, timer = 0, token = 0, shown = null;

    const target = () => {
      tx = mx + 28 + fw > innerWidth ? mx - 28 - fw : mx + 28;
      ty = Math.min(Math.max(my, 12 + fh / 2), innerHeight - 12 - fh / 2);
    };
    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      box.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const fit = item => {
      const r = item.ratio || 1.5;
      fw = r >= 1 ? 340 : 230;
      fh = Math.round(fw / r);
      target();
    };

    // Show entry k's current photo: at once when the name is first entered,
    // as a slow crossfade while resting on it.
    const show = (k, fade) => {
      const e = entries[k], fr = e.frames[e.pos], img = imgFor(fr), mine = ++token;
      clearTimeout(timer);
      const put = () => {
        if (mine !== token) return;
        box.classList.toggle('instant', !fade);
        fit(fr.item);
        const old = [...box.children].filter(c => c !== img);
        shown = img;
        img.classList.remove('in', 'out');
        box.append(img);   // the new photo sits on top of the old one
        if (fade) {
          requestAnimationFrame(() => requestAnimationFrame(() => {
            img.classList.add('in');
            old.forEach(o => { o.classList.remove('in'); o.classList.add('out'); });
          }));
          setTimeout(() => old.forEach(o => { if (o !== shown) { o.classList.remove('out'); o.remove(); } }), 1600);
        } else {
          img.classList.add('in');
          old.forEach(o => { o.classList.remove('in', 'out'); o.remove(); });
        }
        if (hold && !still && e.frames.length > 1) {
          imgFor(e.frames[(e.pos + 1) % e.frames.length]);   // fetch the next one early
          timer = setTimeout(() => { e.pos = (e.pos + 1) % e.frames.length; show(k, true); }, hold);
        }
      };
      if (fade && img.decode) img.decode().then(put, put); else put();
    };

    index.addEventListener('mousemove', ev => { mx = ev.clientX; my = ev.clientY; target(); });
    entries.forEach(({ el }, k) => {
      el.addEventListener('mouseenter', ev => {
        mx = ev.clientX; my = ev.clientY;
        if (k !== active) { active = k; show(k, false); }
        if (!running) { target(); x = tx; y = ty; running = true; raf = requestAnimationFrame(loop); }
        box.classList.add('on');
      });
    });
    index.addEventListener('mouseleave', () => {
      box.classList.remove('on');
      clearTimeout(timer);
      token++;
      active = -1;
      cancelAnimationFrame(raf);
      running = false;
    });
    onCleanup(() => { cancelAnimationFrame(raf); clearTimeout(timer); });
  }

  function renderHome(scrollToWork) {
    const homeCaption = (it) => {
      const p = it.project && bySlug[it.project];
      return [it.title || (p ? p.title : ''), it.title && p ? h('span', { text: `, ${p.title}` }) : null];
    };
    const label = it => {
      const p = it.project && bySlug[it.project];
      return [it.title, p && p.title].filter(Boolean).join(', ');
    };

    // Hero photo cycle. Landscape frames fill the band edge to edge; upright
    // frames pair up in order and sit side by side as a diptych, uncropped.
    // A landscape of a different shape from the band (5:4, say) sits alone
    // on paper the same way, so nothing is cropped and no edge runs under
    // the menu, unless it is marked fill: true, in which case it fills the
    // band (trimmed top and bottom) and opens uncropped in the viewer.
    const cycle = [];
    let open = null;
    S.home.forEach(it => {
      if ((it.ratio || 1.5) >= 1.2) cycle.push([it]);
      else if (open) { open.push(it); open = null; }
      else { open = [it]; cycle.push(open); }
    });
    const firstWide = cycle.find(sl => (sl[0].ratio || 1.5) >= 1.2);
    const R = firstWide ? firstWide[0].ratio || 1.5 : 1.5;
    let at = 0;
    const capL = h('span'), capR = h('span');
    const isDip = sl => (sl[0].ratio || 1.5) < 1.2;
    const onPaper = sl => isDip(sl) || (!sl[0].fill && Math.abs((sl[0].ratio || 1.5) - R) > 0.02);
    const layers = cycle.map(sl => h('div', { class: 'hero-layer' + (onPaper(sl) ? ' diptych' : ' ph') }));
    const altOf = it => it.alt || it.title || '';
    const ensure = k => {
      const L = layers[k], sl = cycle[k];
      if (L.firstChild) return L;
      if (onPaper(sl)) {
        sl.forEach(it => L.append(h('div', { class: 'dip ph', style: { '--r': String(it.ratio || 0.6667) } },
          photo('home', it, { eager: true, sizes: sl.length > 1 ? '50vw' : '80vw', alt: altOf(it) }))));
        sizeDip(L, sl);
      } else {
        L.append(photo('home', sl[0], { eager: true, priority: k === 0, sizes: '100vw', alt: altOf(sl[0]) }));
      }
      return L;
    };
    // Fit a diptych inside the band, clear of the menu, with equal space
    // above and below on larger screens.
    const sizeDip = (L, sl) => {
      const W = heroBtn.clientWidth, H = heroBtn.clientHeight;
      if (!W || !H) return;
      const gap = parseFloat(getComputedStyle(doc.body).getPropertyValue('--g')) || 24;
      const menuH = top.offsetHeight || 60;
      const narrow = W < 760;
      const above = Math.max(menuH + (narrow ? 6 : 20), H * 0.1);
      const below = narrow ? 10 : above;
      L.style.paddingTop = above + 'px';
      L.style.paddingBottom = below + 'px';
      const sum = sl.reduce((t, it) => t + (it.ratio || 0.6667), 0);
      const hh = Math.min(H - above - below, (W - gap * (sl.length + 1)) / sum);
      [...L.children].forEach((d, j) => { d.style.height = hh + 'px'; d.style.width = (hh * (sl[j].ratio || 0.6667)) + 'px'; });
    };
    const heroBtn = h('button', {
      class: 'hero', type: 'button', style: { '--r': String(R) }, 'aria-label': 'Open selected photographs',
      onclick: () => { stopCycle(); LB.open('home', S.home, S.home.indexOf(cycle[at][0]), homeCaption); },
    }, layers);
    const ro = new ResizeObserver(() => layers.forEach((L, k) => { if (L.firstChild && onPaper(cycle[k])) sizeDip(L, cycle[k]); }));
    ro.observe(heroBtn);
    onCleanup(() => ro.disconnect());
    function showHero(k) {
      at = (k + cycle.length) % cycle.length;
      const L = ensure(at);
      const imgs = [...L.querySelectorAll('img')];
      const go = () => layers.forEach(x => x.classList.toggle('on', x === L));
      const pending = imgs.filter(im => !im.complete);
      if (!pending.length) go();
      else { let left = pending.length; pending.forEach(im => im.addEventListener('load', () => { if (--left === 0) go(); }, { once: true })); }
      capL.textContent = cycle[at].map(label).filter(Boolean).join(', ');
      capR.textContent = cycle.length > 1 ? `${pad(at + 1)} / ${pad(cycle.length)}` : '';
      ensure((at + 1) % cycle.length);
    }
    let timer = 0;
    const stopCycle = () => { clearInterval(timer); timer = 0; };
    const secs = Number(S.homeCycle) || 0;
    if (secs > 0 && cycle.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => { if (!doc.hidden && !LB.isOpen) showHero(at + 1); }, secs * 1000);
      onCleanup(stopCycle);
    }
    showHero(0);

    const entries = [];
    const coverOf = p => p.images.find(i => i.file === p.cover) || p.images[0];
    const rows = projects.map(p => {
      const cover = coverOf(p);
      const el = h('a', { class: 'row', href: route(p.slug) },
        h('span', { class: 'meta', text: [p.place, p.years].filter(Boolean).join(', ') }),
        h('span', { class: 'title display', text: p.title }),
        h('span', { class: 'count', text: plural(p.images.length, 'photograph', 'photographs') }));
      entries.push({ el, frames: p.images.map(item => ({ folder: p.slug, item })), pos: Math.max(0, p.images.indexOf(cover)) });
      return el;
    });
    if (films.length) {
      const el = h('a', { class: 'row', href: route('film') },
        h('span', { class: 'meta', text: 'Directing and cinematography' }),
        h('span', { class: 'title display', text: 'Film' }),
        h('span', { class: 'count', text: plural(films.length, 'film', 'films') }));
      const frames = [
        ...films.map(f => ({ folder: 'film', item: f.still })),
        ...films.flatMap(f => (f.bts || []).map(item => ({ folder: 'film/bts', item }))),
      ];
      entries.push({ el, frames, pos: 0 });
      rows.push(el);
    }
    const index = h('nav', { class: 'index', id: 'work', 'aria-label': 'Work' }, rows);

    view.append(
      heroBtn,
      h('div', { class: 'hero-cap' }, capL, capR),
      h('section', { class: 'statement grid' },
        h('h1', null, h('span', { class: 'vh', text: `${S.name}, ` }), S.subtitle.flatMap((line, n) => n ? [h('br'), line] : [line])),
        h('p', null, `Based in ${S.location}. `, S.about.commissions || '')),
      index
    );
    previews(index, entries);
    if (scrollToWork) requestAnimationFrame(() => index.scrollIntoView());
  }

  // Sequence: landscapes alternate full width and offset, portraits pair or sit alone.
  function sequence(folder, items, onOpen, credit) {
    const blocks = [];
    let land = 0, solo = 0, k = 0;
    const isLand = i => (items[i].ratio || 1.5) >= 1.15;
    while (k < items.length) {
      if (isLand(k)) { blocks.push({ kind: ['full', 'right', 'full', 'left'][land++ % 4], idx: [k] }); k += 1; }
      else if (k + 1 < items.length && !isLand(k + 1)) { blocks.push({ kind: 'pair', idx: [k, k + 1] }); k += 2; }
      else { blocks.push({ kind: solo++ % 2 ? 'solo-l' : 'solo-r', idx: [k] }); k += 1; }
    }
    const figure = (i, sizes) => {
      const it = items[i];
      return h('figure', { class: 'item', style: { '--r': String(it.ratio || 1.5) } },
        h('button', { class: 'frame ph', type: 'button', 'aria-label': `Open photograph ${i + 1} of ${items.length}`, onclick: () => onOpen(i) },
          photo(folder, it, { sizes })),
        h('figcaption', { class: 'cap' }, h('span', { text: pad(i + 1) }), it.caption ? h('span', { text: it.caption }) : null,
          credit ? h('span', { class: 'credit', text: credit }) : null));
    };
    return h('div', { class: 'seq' }, blocks.map(b => {
      const fig = h('div', { class: 'fig' }, b.idx.map(i => figure(i, b.kind === 'full' ? '100vw' : b.kind === 'pair' ? '50vw' : '70vw')));
      if (b.kind === 'pair') {
        const sum = b.idx.reduce((s, i) => s + (items[i].ratio || 1.5), 0);
        fig.style.maxWidth = `calc(86vh * ${sum.toFixed(4)} + var(--g))`;
      }
      return h('div', { class: `blk grid ${b.kind}` }, fig);
    }));
  }

  function renderProject(p) {
    const k = projects.indexOf(p);
    const next = k + 1 < projects.length ? { href: route(projects[k + 1].slug), title: projects[k + 1].title }
      : films.length ? { href: route('film'), title: 'Film' } : { href: route(projects[0].slug), title: projects[0].title };
    const caption = (item, i) => [p.title, h('span', { text: item.caption ? `, ${item.caption}` : '' })];
    const facts = [['For', p.client], ['Place', p.place], ['Years', p.years || p.meta], ['Photographs', String(p.images.length)]].filter(([, v]) => v);
    view.append(...pageHead(p.title, facts, p.text));
    const slot = h('div');
    view.append(slot, h('nav', { class: 'onward grid', 'aria-label': 'Next' },
      h('span', { class: 'label', text: 'Next' }),
      h('a', { class: 'display', href: next.href, text: next.title })));
    measure(p.slug, p.images).then(() => slot.replaceWith(sequence(p.slug, p.images, i => LB.open(p.slug, p.images, i, caption, p.credit), p.credit)));
  }

  function renderFilm() {
    const F = S.film;
    // Every thumbnail on this page shares one shape (film.thumbRatio).
    const shape = f => String(F.thumbRatio || f.still.ratio || 1.7778);
    view.append(
      ...pageHead('Film', null, F.text),
      h('div', { class: 'films' }, films.map(f => h('article', { class: 'film' },
        h('a', {
          class: 'still film-link ph', href: route(f.slug), style: { '--r': shape(f) },
          'aria-label': `${f.title}, open film page`,
        }, photo('film', f.still, { sizes: '100vw', alt: `Still from ${f.title}` }), cue('View film')),
        h('div', { class: 'f-meta grid' },
          h('h2', { class: 'f-title' }, h('a', { href: route(f.slug), text: f.title })),
          h('p', { class: 'f-role', text: f.role }),
          h('div', { class: 'f-more' },
            f.detail ? h('p', { text: f.detail }) : null,
            f.status ? h('p', { text: f.status }) : null,
            f.notes && f.notes.length ? h('ul', null, f.notes.map(n => h('li', { text: n }))) : null)
        )
      )), reelTile(F.reel, shape))
    );
  }

  // The reel closes the Film page. It looks like the films above it and
  // plays in place, opening out to the video's own shape.
  function reelTile(R, shape) {
    if (!R || !R.video || !R.still) return null;
    const name = [R.title, R.year].filter(Boolean).join(', ');
    const label = R.label || 'Play reel';
    const play = () => {
      if (!frame.isConnected) return;
      const box = h('div', { class: 'screen' });
      frame.replaceWith(box);
      playInto(box, { ...R, title: name });
    };
    const frame = h('button', {
      class: 'still film-link ph', type: 'button', style: { '--r': shape(R) },
      'aria-label': `${label}: ${name}`, onclick: play,
    }, photo('film', R.still, { sizes: '100vw', alt: `Still from ${R.title}` }), cue(label));
    return h('article', { class: 'film reel' }, frame,
      h('div', { class: 'f-meta grid' },
        h('h2', { class: 'f-title' }, h('button', { type: 'button', text: R.title, onclick: play })),
        R.role ? h('p', { class: 'f-role', text: R.role }) : null,
        h('div', { class: 'f-more' }, R.year ? h('p', { text: R.year }) : null)));
  }

  // One film: player at the top, then credits, write-up and behind-the-scenes photos.
  function renderFilmDetail(f) {
    const k = films.indexOf(f);
    const next = films.length > 1 ? films[(k + 1) % films.length] : null;
    const bts = f.bts || [];
    // Up to four photos share a row; longer sets split into even rows.
    const perRow = Math.ceil(bts.length / Math.ceil(bts.length / 4));
    const btsRows = [];
    for (let j = 0; j < bts.length; j += perRow) btsRows.push(bts.slice(j, j + perRow));
    const facts = [['Role', f.role], ['Status', f.status]].filter(([, v]) => v);
    const by = f.btsBy && f.btsBy.name ? f.btsBy : null;
    const caption = (item, i) => [f.title, h('span', { text: `, behind the scenes ${i + 1}` }),
      by ? h('span', { class: 'lb-rights', text: `© ${by.name}` }) : null].filter(Boolean);
    view.append(...[
      h('div', { class: 'f-top' }, screen(f)),
      h('header', { class: 'f-head grid' }, h('h1', { class: 'display', text: f.title })),
      h('div', { class: 'p-info grid' },
        h('div', { class: 'f-side' },
          h('dl', { class: `facts n${facts.length}` }, facts.map(([a, b]) => h('div', null, h('dt', { text: a }), h('dd', { text: b })))),
          f.notes && f.notes.length ? h('ul', { class: 'f-notes' }, f.notes.map(n => h('li', { text: n }))) : null),
        h('div', { class: 'p-text' },
          f.detail ? h('p', { class: 'f-detail', text: f.detail }) : null,
          (f.text || []).map(t => h('p', null, rich(t))))
      ),
      bts.length ? h('section', { class: 'bts', 'aria-label': 'Behind the scenes' },
        h('div', { class: 'bts-head' },
          h('h2', { class: 'bts-label', text: 'Behind the scenes' }),
          by ? h('p', { class: 'bts-by' }, 'Photos by ',
            by.url ? h('a', { href: by.url, target: '_blank', rel: 'noopener', text: by.name }) : by.name) : null),
        btsRows.map((row, r) => h('div', { class: `bts-row n${row.length}` }, row.map((it, c) => {
          const i = r * perRow + c;
          return h('figure', { class: 'item', style: { '--r': String(it.ratio || 1.5) } },
            h('button', { class: 'frame ph', type: 'button', 'aria-label': `Open behind-the-scenes photograph ${i + 1}`, onclick: () => LB.open('film/bts', bts, i, caption) },
              photo('film/bts', it, { sizes: row.length === 1 ? '70vw' : Math.ceil(100 / row.length) + 10 + 'vw' })));
        })))) : null,
      h('nav', { class: 'onward grid', 'aria-label': 'Next' },
        h('span', { class: 'label', text: next ? 'Next film' : 'Film' }),
        h('a', { class: 'display', href: route(next ? next.slug : 'film'), text: next ? next.title : 'All films' })),
    ].filter(Boolean));
  }

  function renderPrints() {
    const P = S.prints;
    const caption = item => [item.title, item.from ? h('span', { text: `, ${item.from}` }) : null];
    const cards = P.items.map((it, k) => h('article', { class: 'print' },
      h('button', {
        class: 'print-frame ph', type: 'button', style: { 'aspect-ratio': String(it.ratio || 1.5) },
        'aria-label': `Open ${it.title}`, onclick: () => LB.open('prints', P.items, k, caption),
      }, photo(it.folder || 'prints', it, { sizes: '(max-width: 760px) 100vw, 33vw', alt: it.alt || it.title })),
      h('div', { class: 'print-text' },
        h('h2', { class: 'print-title', text: it.title }),
        h('p', { class: 'print-from', text: it.from || '' }),
        // One line per size: size, edition, price.
        (it.sizes || []).length ? h('div', { class: 'print-sizes' }, it.sizes.map((size, n) => [
          h('span', { text: size }),
          h('span', { class: 'print-ed', text: (it.editions || P.editions || [])[n] || '' }),
          h('span', { class: 'print-price', text: (it.prices || P.prices || [])[n] || '' }),
        ])) : h('p', { class: 'print-price', text: it.price || '' }),
        h('a', {
          class: 'print-enquire',
          href: `mailto:${S.email}?subject=${encodeURIComponent('Print enquiry: ' + it.title + (it.from ? ' (' + it.from + ')' : ''))}`,
          text: 'Enquire',
        }))
    ));
    const wrap = h('div', { class: 'masonry' });
    let cols = 0;
    function layout() {
      const W = wrap.clientWidth;
      const n = W >= 1000 ? 3 : W >= 600 ? 2 : 1;
      if (n === cols) return;
      cols = n;
      const columns = Array.from({ length: n }, () => h('div', { class: 'mcol' }));
      wrap.replaceChildren(...columns);
      cards.forEach(card => {
        let best = columns[0];
        for (const c of columns) if (c.offsetHeight < best.offsetHeight) best = c;
        best.append(card);
      });
    }
    const ro = new ResizeObserver(() => requestAnimationFrame(layout));
    ro.observe(wrap);
    onCleanup(() => ro.disconnect());
    view.append(...pageHead('Prints', null, P.text), wrap);
    measure('prints', P.items).then(() => {
      P.items.forEach((it, k) => cards[k].firstChild.style.setProperty('aspect-ratio', String(it.ratio)));
      cols = 0; layout();
    });
  }

  // Clients: six cells. Every few seconds one logo fades out and, once it
  // has gone, the next client fades in. Each logo links to the client's site. Pointing at or
  // tabbing into the grid holds it still.
  function clientGrid(list) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slots = still ? list.length : Math.min(6, list.length);
    const src = c => at('photos/clients/' + c.logo);
    const logo = c => {
      const r = c.ratio || 2;
      const lh = Math.min(54 * Math.pow(r, -0.45) * (c.scale || 1), 60);   // wide marks shorter, compact ones taller
      return h('img', { class: 'cl-logo', src: src(c), alt: '', decoding: 'async', style: { '--lh': lh.toFixed(1) } });
    };
    const show = (cell, c, fade) => {
      const box = cell.firstChild, img = logo(c), old = [...box.children];
      const link = () => {
        cell.href = c.url;
        cell.title = c.name;
        cell.setAttribute('aria-label', `${c.name} (opens in a new tab)`);
      };
      if (!fade) { link(); old.forEach(o => o.remove()); img.classList.add('in'); box.append(img); return; }
      old.forEach(o => { o.classList.remove('in'); o.classList.add('out'); });
      const ready = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      const gone = new Promise(r => setTimeout(r, 1150));   // fade out, then a short rest
      Promise.all([ready, gone]).then(() => {
        old.forEach(o => o.remove());
        link();
        box.append(img);
        requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('in')));
      });
    };

    const showing = list.slice(0, slots), queue = list.slice(slots);
    const cells = showing.map(c => {
      const cell = h('a', { class: 'cl', target: '_blank', rel: 'noopener' }, h('span', { class: 'cl-in' }));
      show(cell, c, false);
      return cell;
    });
    const grid = h('div', { class: 'clients' }, cells);
    if (still || !queue.length) return grid;

    queue.forEach(c => { const i = new Image(); i.src = src(c); });
    let order = [], last = -1, held = false, visible = false;
    const nextSlot = () => {
      if (!order.length) {
        order = cells.map((_, i) => i).sort(() => Math.random() - 0.5);
        if (order[0] === last) order.push(order.shift());
      }
      return (last = order.shift());
    };
    const timer = setInterval(() => {
      if (held || !visible || doc.hidden) return;
      const k = nextSlot(), incoming = queue.shift();
      queue.push(showing[k]);
      showing[k] = incoming;
      show(cells[k], incoming, true);
    }, 2600);
    grid.addEventListener('pointerenter', () => { held = true; });
    grid.addEventListener('pointerleave', () => { held = false; });
    grid.addEventListener('focusin', () => { held = true; });
    grid.addEventListener('focusout', () => { held = false; });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(grid);
    onCleanup(() => { clearInterval(timer); io.disconnect(); });
    return grid;
  }

  function renderAbout() {
    const A = S.about;
    const [lead, ...rest] = A.text;
    view.append(
      ...pageHead('About'),
      h('div', { class: 'a-body grid' },
        h('div', { class: 'a-photo ph', style: { '--r': String(A.portrait.ratio || 0.8) } },
          photo('about', A.portrait, { eager: true, sizes: '(max-width: 760px) 90vw, 40vw' })),
        h('div', { class: 'a-text' },
          h('p', { class: 'lead', text: lead }),
          h('div', { class: 'more' }, rest.map(t => h('p', null, rich(t))), A.commissions ? h('p', { text: A.commissions }) : null),
          A.recognition && A.recognition.length ? [
            h('h2', { text: 'Selected recognition' }),
            h('ul', { class: 'rec' }, A.recognition.map(r => h('li', null,
              h('span', { class: 'yr', text: r.year }),
              h('span', null, r.what, r.work ? h('span', { class: 'work', text: `, ${r.work}` }) : null)))),
          ] : null,
          A.clients && A.clients.length ? [h('h2', { text: A.clientsTitle || 'Worked with' }), clientGrid(A.clients)] : null
        )
      )
    );
  }

  const footer = h('footer', { class: 'foot', id: 'contact' },
    h('p', { class: 'ask', text: 'For commissions, prints and screenings' }),
    h('a', { class: 'mail', href: `mailto:${S.email}`, text: S.email }),
    h('div', { class: 'base' },
      h('a', { href: S.instagram.url, target: '_blank', rel: 'noopener', text: `Instagram ${S.instagram.handle}` }),
      h('span', { text: S.location }),
      h('span', { text: `© ${new Date().getFullYear()} ${S.name}. All rights reserved.` }))
  );

  /* ------------------------------------------------------------------
     Router
     ------------------------------------------------------------------ */
  // The page comes from the address: /about/, /film/, /<project>/ and so on.
  // A # on the home page is either #work (the project list) or an old-style
  // link such as #about, which is moved to its own address.
  const pageKey = () => decodeURIComponent(location.pathname.slice(ROOT.pathname.length))
    .replace(/index\.html$/, '').split('/')[0];
  const hashKey = () => decodeURIComponent(location.hash.replace(/^#/, ''));
  const isPage = key => !!(bySlug[key] || films.some(f => f.slug === key) || (key === 'film' && films.length)
    || key === 'prints' || key === 'about');

  function legacy() {
    const key = hashKey();
    if (pageKey() || !key || key === 'work') return;
    if (isPage(key)) history.replaceState(null, '', route(key));
    else if (key === 'contact') history.replaceState(null, '', route('about') + '#contact');
  }

  function parse() {
    const key = pageKey();
    if (bySlug[key]) return { view: 'project', key, nav: 'work' };
    if (key === 'film' && films.length) return { view: 'film', key, nav: 'film' };
    const film = films.find(f => f.slug === key);
    if (film) return { view: 'filmdetail', key, nav: 'film', film };
    if (key === 'prints') return { view: 'prints', key, nav: 'prints' };
    if (key === 'about') return { view: 'about', key, nav: 'about', toFooter: hashKey() === 'contact' };
    if (!key && hashKey() === 'work') return { view: 'home', key, nav: 'work', toWork: true };
    return { view: 'home', key: '', nav: '' };
  }

  const baseTitle = `${S.name}, Photographer and Filmmaker, ${S.location.split(',')[0]}`;

  /* Visitor statistics (GoatCounter). The script in each page counts the
     page it first opens on; pages opened from inside the site, without a
     reload, are counted here. */
  let lastView = null;
  function trackView() {
    const path = location.pathname;
    if (lastView === null) { lastView = path; return; }   // first page: GoatCounter counts it
    if (path === lastView) return;                          // same page, e.g. a jump to the footer
    const from = location.origin + lastView;
    lastView = path;
    const gc = window.goatcounter;
    if (gc && typeof gc.count === 'function') gc.count({ path: path, title: doc.title, referrer: from });
  }

  function render() {
    legacy();
    cleanups.forEach(fn => fn());
    cleanups = [];
    if (LB.isOpen) LB.close();
    closeMenu(true);
    const r = parse();
    view.replaceChildren();
    doc.body.classList.toggle('night', r.view === 'film' || r.view === 'filmdetail');

    if (r.view === 'project') { renderProject(bySlug[r.key]); doc.title = `${bySlug[r.key].title} | ${S.name}`; }
    else if (r.view === 'film') { renderFilm(); doc.title = `Film | ${S.name}`; }
    else if (r.view === 'filmdetail') { renderFilmDetail(r.film); doc.title = `${r.film.title} | ${S.name}`; }
    else if (r.view === 'prints') { renderPrints(); doc.title = `Prints | ${S.name}`; }
    else if (r.view === 'about') { renderAbout(); doc.title = `About | ${S.name}`; }
    else { renderHome(r.toWork); doc.title = baseTitle; }

    doc.querySelectorAll('[data-route]').forEach(a => {
      if (a.dataset.route === r.nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (r.toFooter) requestAnimationFrame(() => footer.scrollIntoView());
    else if (!r.toWork) window.scrollTo(0, 0);
    trackView();
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  const main = doc.getElementById('main');
  main.replaceChildren(view, footer);   // in place of the page's plain-text copy
  doc.body.prepend(top, menu);
  doc.body.append(LB.root);
  if (S.protectImages) {
    doc.body.classList.add('no-save');
    const guarded = '.hero, .frame, .print-frame, .lb-stage, .preview, .bts';   // not links, so 'open in new tab' still works
    doc.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest(guarded)) e.preventDefault(); });
    doc.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
  }
  // Links inside the site change the page without reloading it.
  doc.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith(ROOT.pathname)) return;
    const key = decodeURIComponent(url.pathname.slice(ROOT.pathname.length)).replace(/index\.html$/, '').split('/')[0];
    if (key && !isPage(key)) return;
    e.preventDefault();
    if (url.href !== location.href) history.pushState(null, '', url.href);
    render();
  });
  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', render);
  render();
})();
