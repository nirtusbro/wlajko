/* =========================================================================
   VLAJKO PORTFOLIO — RENDERING & INTERACTION
   Pages are thin HTML shells; everything is built from window.SITE.
   ========================================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const projectUrl = (slug) => `project.html?p=${encodeURIComponent(slug)}`;

  const STAR = `<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><polygon fill="currentColor" points="50,0 56.1,35.2 85.4,14.6 64.8,43.9 100,50 64.8,56.1 85.4,85.4 56.1,64.8 50,100 43.9,64.8 14.6,85.4 35.2,56.1 0,50 35.2,43.9 14.6,14.6 43.9,35.2"/></svg>`;

  /* ------------------------------------------------------------- shared */
  function nav(theme) {
    const page = document.body.dataset.page;
    const link = (href, label, key) =>
      `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`;
    return `<nav class="nav ${theme === "light" ? "nav--light" : ""}" aria-label="Main">
      <a class="nav__logo" href="index.html" aria-label="${esc(S.person.nickname)} — home"><span aria-hidden="true">${drum("WL")}</span></a>
      <div class="nav__links">${link("work.html", "WORK", "work")}${link("accolades.html", "ACCOLADES", "accolades")}${link("contact.html", "CONTACT", "contact")}</div>
    </nav>`;
  }

  function footer() {
    const c = S.contact, p = S.person;
    return `<footer class="footer section">
      <div class="wrap">
        <div class="footer__row" data-reveal>
          <div>
            <p class="display footer__thanks">${esc(c.thanks)}</p>
            <p class="footer__sub">${esc(c.thanksSub)}</p>
          </div>
          <div class="footer__outro">${STAR}<p>${esc(c.outro[0])}</p><p><strong>${esc(c.outro[1])}</strong></p></div>
        </div>
        <div class="footer__links">
          <a href="mailto:${p.email}">${esc(p.email)}</a>
          <a href="tel:${p.phoneHref}">${esc(p.phone)}</a>
          <a href="${p.instagram.url}" target="_blank" rel="noopener">${esc(p.instagram.label)} ↗</a>
          <a href="${p.linkedin.url}" target="_blank" rel="noopener">${esc(p.linkedin.label)} ↗</a>
          <span>© ${new Date().getFullYear()} ${esc(p.nickname)}</span>
        </div>
      </div>
    </footer>`;
  }

  function card(p, opts = {}) {
    const size = opts.size || p.size;
    const shapeCls = `shape-${p.shape}`;
    const tall = size === "small" && p.shape === "pill" ? " shape-tall" : "";
    const sizeCls = p.slug === "misc" && !opts.size ? "wide" : size;
    const front = p.cover
      ? `<img src="${p.cover}" alt="" loading="lazy">`
      : `<span>${esc(p.local)}</span>`;
    const back = p.back
      ? `<img src="${p.back}" alt="" loading="lazy">`
      : `<span>${esc(p.local === p.title ? p.client : p.local)}<br><span class="card__cta">Read the case →</span></span>`;
    return `<a class="card card--${sizeCls}${tall}" href="${projectUrl(p.slug)}" style="${opts.offset ? `--offset:${opts.offset}px` : ""}" data-reveal>
      <div class="card__lift"><div class="card__flip">
        <div class="card__face ${shapeCls}" style="background:${p.bg};color:${p.fg}">${front}</div>
        <div class="card__face card__face--back ${shapeCls}" style="background:${p.fg};color:${p.bg}">${back}</div>
      </div></div>
      <div class="card__meta">
        <p class="label card__client">${esc(p.client)}</p>
        <p class="card__title">${esc(p.title)}${p.local && p.local !== p.title && p.slug !== "misc" ? ` <span class="card__local">/ ${esc(p.local)}</span>` : ""}</p>
      </div>
    </a>`;
  }

  /* --------------------------------------------------------------- HOME */
  function renderHome() {
    const h = S.home, p = S.person;
    const app = $("#app");
    app.innerHTML = `
      <div class="intro-track is-loading" id="intro-track"><div class="intro-stage">
      <header class="hero on-dark" id="hero">
        ${nav("light")}
        <div class="hero__img"><img src="assets/img/portrait.jpg" alt="Portrait of ${esc(p.fullName)}" id="hero-img"></div>
        <div class="hero__star">${STAR.replace('class="star"', 'class="star" style="width:100%;height:auto"')}</div>
        <div class="hero__text">
          <div class="hero__word">
            <p class="hero__small hero__callme">${esc(h.callMe)}</p>
            <h1 class="hero__name">${esc(p.nickname)}</h1>
          </div>
          <p class="hero__small hero__story">${esc(h.nameStory)}</p>
        </div>
      </header>
      ${introMarkup()}
      </div></div>

      <main>
        <section class="section status on-blue">
          <div class="wrap">
            <p class="label" style="margin-bottom:28px;opacity:.85">01 — Status</p>
            <p class="status__line" data-reveal>${esc(h.status.before)}</p>
            <p class="display status__word" data-reveal>${esc(h.status.word)}</p>
            <div class="status__row" data-reveal>
              <p class="status__line status__after">${esc(h.status.after)}</p>
              <a class="btn" href="contact.html">Let’s talk →</a>
            </div>
          </div>
          <div class="status__star">${STAR.replace('class="star"', 'class="star" style="width:100%;height:auto"')}</div>
        </section>

        <section class="section exp">
          <div class="wrap">
            <p class="label" style="margin-bottom:28px">02 — Experience</p>
            <div class="exp__head">
              <div data-reveal>
                <p class="exp__small">${esc(h.experience.long)}</p>
                <p class="display exp__word">${esc(h.experience.word)}</p>
                <p class="exp__small exp__short">${esc(h.experience.short)}</p>
              </div>
              <div class="exp__copy" data-reveal>${h.experience.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
            </div>
            <ol class="timeline" data-reveal>
              ${S.timeline.map((t) => `<li><p class="label">${esc(t.period)}</p><p class="timeline__co">${esc(t.company)}</p><p class="timeline__role">${esc(t.role)}</p></li>`).join("")}
            </ol>
          </div>
        </section>

        <section class="section teaser on-dark">
          <div class="wrap">
            <div class="teaser__head">
              <h2 class="display teaser__title">${esc(S.work.title)}</h2>
              <a class="label" href="work.html">All ${S.projects.length} projects →</a>
            </div>
            <div class="teaser__grid">
              ${S.projects.filter((p) => p.size === "big" && p.slug !== "misc").slice(0, 3).map((p) => card(p, { size: "teaser" })).join("")}
            </div>
          </div>
        </section>
      </main>
      ${footer()}`;
    runIntro();
  }

  /* ----------------------------------------------------- intro sequence */
  // The "drum" animation used by the loader and the logo, after the
  // reference: a word turns in as if on a drum, growing from the right
  // edge, and turns away to the left. --d delays it, in steps of 75ms.
  const drum = (text, d = 0) => `<span class="drum" style="--d:${d}">${esc(text)}</span>`;

  function introMarkup() {
    const h = S.home, p = S.person;
    const helloHalf = (pos) => `<div class="intro__half intro__half--${pos}"><p class="intro__hello">${esc(h.hello)}</p><p class="intro__sub">${esc(h.intro)}</p></div>`;
    return `<div class="intro" id="intro" aria-hidden="true">
      <div class="intro__panel intro__panel--hello" id="intro-hello">${helloHalf("top")}${helloHalf("bottom")}</div>
      <div class="intro__loader" id="intro-loader"><p class="intro__name">${drum(p.handle)}</p></div>
      <p class="label intro__skip">Scroll ↓</p>
    </div>`;
  }

  // First the loader: WLAJKOLIJA turns in on its drum in the middle of the
  // screen, turns away the same way, and WL turns in as the logo, top left.
  // Then HELLO fades in. LOADER holds the timings in milliseconds.
  //
  // After that the intro is driven by scroll: the hero stays pinned while
  // the page scrolls through #intro-track, and the scroll position decides
  // how far each step has got. Where each step starts and ends (as a share
  // of that scroll, 0 to 1) is set in STEPS.
  //
  // The hello halves have weight. The page position hangs on a spring
  // (SPRING), so it sets off slowly and glides on after a scroll. The halves
  // hold together like magnets (MAGNET): the first stretch of scrolling only
  // just parts them, then they break free. On the way back, however hard the
  // scroll, once the gap is narrower than MAGNET.zone they glide shut on
  // their own, slowly, and land with no speed left: one clean edge.
  function runIntro() {
    const LOADER = { nameIn: 150, nameOut: 1700, logoIn: 2350, helloIn: 2650, done: 3300 };
    const STEPS = {
      tear: [0.03, 0.70],  // the hello panel opens, showing the portrait
      zoom: [0.03, 0.97],  // the portrait pulls back from the eye
      rise: [0.66, 0.97],  // hero text settles into place
    };
    // stiffness: higher follows the scroll more tightly, lower feels heavier.
    // Damping is set for the fastest settle with no overshoot.
    const SPRING = { stiffness: 30 };
    // pull: how hard the halves hold together while they are being parted
    // (higher holds longer). zone: below this opening (0 to 1) they close by
    // themselves. glide: seconds that closing takes from the edge of the zone.
    const MAGNET = { pull: 2.6, zone: 0.2, glide: 2.0 };
    // Where the portrait starts: zoomed into this point (the lit eye, as a
    // share of the photo's width and height), this many times larger.
    const EYE = { x: 0.512, y: 0.205, zoom: 2.4 };

    const track = $("#intro-track"), intro = $("#intro"), hero = $("#hero"), img = $("#hero-img");
    const loader = $("#intro-loader"), hello = $("#intro-hello");

    // Seen once already and now arriving by a link (e.g. the logo): skip it.
    // A reload or back/forward keeps it, so the restored scroll position fits.
    let seen = false;
    try { seen = sessionStorage.getItem("vk-intro") === "1"; } catch (e) {}
    const entry = performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
    const viaLink = !entry || entry.type === "navigate";
    if (reduced || (seen && viaLink)) { track.classList.remove("is-loading"); track.classList.add("is-static"); return; }

    /* --- loader */
    const root = document.documentElement;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let loading = true;
    const finishLoading = (instant) => {
      if (!loading) return;
      loading = false;
      timers.forEach(clearTimeout);
      if (instant) track.classList.add("no-anim");
      loader.classList.add("is-in", "is-out");
      track.classList.add("logo-in");
      hello.classList.add("is-in");
      track.classList.remove("is-loading");
      root.style.overflow = "";
      if (instant) requestAnimationFrame(() => requestAnimationFrame(() => track.classList.remove("no-anim")));
    };
    if (window.scrollY > track.offsetTop + 2) finishLoading(true); // came back mid-page
    else {
      track.classList.add("is-loading");
      root.style.overflow = "hidden"; // no scrolling until hello is there
      at(LOADER.nameIn, () => loader.classList.add("is-in"));
      at(LOADER.nameOut, () => loader.classList.add("is-out"));
      at(LOADER.logoIn, () => track.classList.add("logo-in"));
      at(LOADER.helloIn, () => hello.classList.add("is-in"));
      at(LOADER.done, () => finishLoading(false));
    }

    /* --- scroll */
    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
    const part = (p, [from, to]) => clamp((p - from) / (to - from));
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const magnet = (u) => Math.pow(u, MAGNET.pull);
    const endY = () => track.offsetTop + track.offsetHeight - window.innerHeight;

    // The portrait: where the eye sits on screen once the photo is at rest.
    let box = { w: 1, h: 1, ex: 0, ey: 0 };
    const layout = () => {
      const w = img.clientWidth || window.innerWidth, h = img.clientHeight || window.innerHeight;
      const iw = img.naturalWidth || 1611, ih = img.naturalHeight || 2000;
      const c = Math.max(w / iw, h / ih), dw = iw * c, dh = ih * c;
      const ox = (w - dw) * 0.5, oy = (h - dh) * 0.22; // matches object-position: 50% 22%
      box = { w, h, ex: ox + EYE.x * dw, ey: oy + EYE.y * dh };
    };
    const paintImg = (z) => {
      // zoom out at an even pace (by ratio), while the eye travels from the
      // middle of the screen, where the panels open, to its place at rest
      const s = Math.pow(EYE.zoom, 1 - z);
      const f = (EYE.zoom - s) / (EYE.zoom - 1);
      const x = box.w / 2 + (box.ex - box.w / 2) * f, y = box.h / 2 + (box.ey - box.h / 2) * f;
      const tx = clamp(x - s * box.ex, box.w - s * box.w, 0), ty = clamp(y - s * box.ey, box.h - s * box.h, 0);
      img.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
    };

    // pos: the page position on its spring. gap: how far the halves are open.
    let target = 0, pos = 0, vel = 0, gap = 0, gapVel = 0, last = 0, frame = 0, open = false;
    // The closing glide: a curve from where the halves are to where they
    // meet that starts at their current speed and ends with no speed and no
    // pull left (a quintic), so the edges touch without the slightest knock.
    let glide = null;
    const startGlide = (to, now) => {
      const dist = gap - to;
      const T = MAGNET.glide * (0.45 + 0.55 * Math.min(1, dist / MAGNET.zone));
      const m = clamp(gapVel * T / dist, -2, 0);
      glide = { from: gap, to, dist, T, m, t0: now };
    };
    const glideAt = (g, now) => {
      const u = clamp((now - g.t0) / 1000 / g.T), m = g.m;
      const a = -10 - 6 * m, b = 15 + 8 * m, c = -6 - 3 * m;
      const h = 1 + m * u + a * u ** 3 + b * u ** 4 + c * u ** 5;
      const dh = m + 3 * a * u ** 2 + 4 * b * u ** 3 + 5 * c * u ** 4;
      return { u, gap: g.to + g.dist * h, vel: g.dist * dh / g.T };
    };
    const paint = () => {
      track.style.setProperty("--t2", gap.toFixed(5));
      track.style.setProperty("--rise", easeOut(part(pos, STEPS.rise)).toFixed(4));
      paintImg(easeInOut(part(pos, STEPS.zoom)));
      track.classList.toggle("is-moving", gap > 0.004 || pos > 0.01);
      open = gap >= 0.999;
      track.classList.toggle("is-open", open);
    };
    const measure = () => {
      const distance = track.offsetHeight - window.innerHeight;
      target = distance > 0 ? clamp((window.scrollY - track.offsetTop) / distance) : 1;
    };
    const k = SPRING.stiffness;
    const step = (now) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      // the page position
      vel += (k * (target - pos) - 2 * Math.sqrt(k) * vel) * dt;
      pos = clamp(pos + vel * dt);
      if (pos === 0 || pos === 1) vel = 0;
      // the halves: follow the page, except when closing the last stretch
      const want = magnet(part(pos, STEPS.tear));
      // aim the glide where the page is headed, not where it is on the way
      const goal = magnet(part(target, STEPS.tear));
      if (glide && goal > glide.to + 0.002) glide = null;              // pulled apart again: let go
      else if (glide && goal < glide.to - 0.01) startGlide(goal, now);  // closing further: re-aim
      if (!glide && goal < gap && want < gap && gap <= MAGNET.zone) startGlide(goal, now);
      if (glide) {
        const g = glideAt(glide, now);
        gap = g.gap; gapVel = g.vel;
        if (g.u >= 1) { gap = glide.to; gapVel = 0; glide = null; }
      } else {
        gapVel += (90 * (want - gap) - 2 * Math.sqrt(90) * gapVel) * dt;
        gap = clamp(gap + gapVel * dt);
        if (gap === 0 || gap === 1) gapVel = 0;
      }
      const done = !glide && Math.abs(target - pos) < 0.0002 && Math.abs(vel) < 0.0005 &&
                   Math.abs(want - gap) < 0.0002 && Math.abs(gapVel) < 0.0005;
      if (done) { pos = target; vel = 0; gapVel = 0; }
      paint();
      if (done) {
        frame = 0; last = 0;
        if (pos >= 1) { try { sessionStorage.setItem("vk-intro", "1"); } catch (e) {} }
      } else frame = requestAnimationFrame(step);
    };
    const kick = () => { if (!frame) { last = 0; frame = requestAnimationFrame(step); } };
    const onScroll = () => { measure(); kick(); };

    layout(); measure(); pos = target; gap = magnet(part(pos, STEPS.tear)); paint();
    if (!img.complete) img.addEventListener("load", () => { layout(); paint(); });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { layout(); measure(); paint(); kick(); });
    // The edge of the intro holds. A scroll that reaches the finished hero
    // (going down) or comes back up to it (going up) stops there, however
    // hard it was: the rest of that flick, momentum included, is swallowed.
    // Only a fresh scroll, after a pause of EDGE.pause ms, goes past it.
    const EDGE = { pause: 320 };
    let holding = 0, lastWheel = 0, side = 0; // side: -1 above the edge, 1 below
    const sideOf = () => { const e = endY(), y = window.scrollY; return y < e - 1 ? -1 : y > e + 1 ? 1 : side; };
    side = sideOf();
    window.addEventListener("wheel", (ev) => {
      if (loading) return;
      const now = performance.now(), e = endY(), y = window.scrollY, dir = Math.sign(ev.deltaY);
      if (holding) {
        if (now - lastWheel < EDGE.pause && dir === holding) { lastWheel = now; ev.preventDefault(); return; }
        holding = 0; side = dir; // a fresh scroll: let it through
        return;
      }
      const crossing = (dir > 0 && side < 0 && y + ev.deltaY > e) || (dir < 0 && side > 0 && y + ev.deltaY < e);
      if (crossing) {
        ev.preventDefault();
        window.scrollTo(0, e);
        holding = dir; lastWheel = now;
      }
    }, { passive: false });
    window.addEventListener("scroll", () => { if (!holding) side = sideOf(); }, { passive: true });

    // Click: during the loader, skip to hello; after it, scroll on to the finished hero.
    intro.addEventListener("click", () => {
      if (loading) return finishLoading(true);
      window.scrollTo({ top: endY(), behavior: "smooth" });
    });
    // Keyboard focus landing on the hero (its nav) while it is still covered: uncover it at once.
    hero.addEventListener("focusin", () => {
      if (loading) finishLoading(true);
      if (!open) window.scrollTo(0, endY());
    });
  }

  /* --------------------------------------------------------------- WORK */
  function renderWork() {
    // Gentle stagger, Kirschberg-style: per-position vertical offsets (desktop only)
    const offsets = [0, 96, 0, 120, 40, 0, 160, 40, 0, 140, 48, 80, 200, 0, 24];
    const c = S.work.clients;
    $("#app").innerHTML = `
      ${nav()}
      <main class="wrap page-top">
        <div class="work-head">
          <h1 class="display work-head__title">${esc(S.work.title)}</h1>
          <div class="work-head__intro">
            <p class="lead">${esc(c.before)} <span class="work-head__word">${esc(c.word)}</span></p>
            <p class="work-head__text">${esc(c.text)}</p>
          </div>
        </div>
        <div class="work-grid">${S.projects.map((p, i) => card(p, { offset: offsets[i] || 0 })).join("")}</div>
      </main>
      <div class="strip"><div class="wrap label"><span>Like what you read?</span><a href="contact.html">Let’s talk →</a></div></div>`;
  }

  /* ------------------------------------------------------------ PROJECT */
  function renderProject() {
    const slug = new URLSearchParams(location.search).get("p") || S.projects[0].slug;
    const idx = Math.max(0, S.projects.findIndex((x) => x.slug === slug));
    const p = S.projects[idx];
    const next = S.projects[(idx + 1) % S.projects.length];
    const awards = S.accolades.filter((a) => a.project === p.slug);
    document.title = `${p.title} — ${p.client} · Vlajko`;

    const hero = p.hero
      ? `<img src="${p.hero}" alt="${esc(p.client)} — ${esc(p.title)}">`
      : `<div class="p-hero__fill" style="background:${p.bg}"></div>`;
    const titleColor = p.hero ? "var(--lime)" : p.fg;

    const side = `
      <aside class="p-side" data-reveal>
        ${p.contribution.length ? `<div><p class="label">My contribution</p><ul class="p-side__contrib">${p.contribution.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
        ${awards.length ? `<div><p class="label">Recognition</p><ul class="p-side__awards">${awards.map((a) => `<li>${esc(a.show)} ${esc(a.year)} — ${esc(a.category)}${a.result ? `<span class="tag ${a.result === "Grand Prix" ? "tag--gp" : ""}">${esc(a.result)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        <div><p class="label">Client</p><p style="font-size:28px;font-weight:600">${esc(p.client)}</p></div>
      </aside>`;

    const text = p.text.length
      ? `<div class="p-text" data-reveal>${p.question ? `<p class="p-question">${esc(p.question)}</p>` : ""}${p.text.map((t) => `<p>${t}</p>`).join("")}</div>`
      : `<div class="p-soon" data-reveal><p class="lead">The full case is on its way.</p><p style="margin-top:12px">Until then, ask me about it — it’s a better story told live. <a href="contact.html" style="color:var(--blue);border-bottom:1px solid">Get in touch →</a></p></div>`;

    const punch = p.punchline ? `<p class="p-punch" data-reveal>${esc(p.punchline[0])} <mark>${esc(p.punchline[1])}</mark></p>` : "";
    const misc = p.items ? `<div class="p-misc">${p.items.map((it) => `<div class="p-misc__item" data-reveal><p class="label">${esc(it.client)}</p><h3>${esc(it.title)}</h3></div>`).join("")}</div>` : "";

    const media = p.media.map((m) => `<figure class="media__item shape-${m.shape}${m.contain ? " media__item--contain" : ""}${m.offset ? " media__item--offset" : ""}" style="grid-column:span ${m.span};aspect-ratio:${m.ratio};margin-left:0;margin-right:0;margin-bottom:0" data-reveal><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></figure>`).join("");
    const video = p.video
      ? `<div class="video" data-reveal>${p.video.embed
          ? `<iframe src="${p.video.embed}" title="${esc(p.title)} case video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
          : `<span class="video__play" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#0A0A0A"/></svg></span><p class="label">${esc(p.video.label)}</p>`}</div>`
      : "";

    $("#app").innerHTML = `
      <header class="p-hero on-dark">
        ${hero}
        ${nav(p.hero || isDark(p.bg) ? "light" : "")}
        <div class="p-hero__text">
          ${p.partner ? `<p class="label p-hero__tag">${esc(p.partner)}</p>` : `<p class="label p-hero__tag">${esc(p.client)}</p>`}
          <h1 class="display p-hero__title" style="color:${titleColor}">${esc(p.title)}</h1>
          ${p.local && p.local !== p.title && p.slug !== "misc" ? `<p class="p-hero__local" style="color:${p.hero ? "var(--paper)" : p.fg}">${esc(p.local)}</p>` : ""}
        </div>
      </header>
      <main>
        <section class="section wrap p-body">${side}${text}${punch}${misc}</section>
        ${media || video ? `<section class="wrap media">${media}${video}</section>` : ""}
      </main>
      <a class="next" href="${projectUrl(next.slug)}">
        <span><span class="label">Next project · ${esc(next.client)}</span><span class="display next__title" style="display:block">${esc(next.title)}</span></span>
        <span class="next__arrow" aria-hidden="true">→</span>
      </a>`;
  }

  function isDark(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b < 140;
  }

  /* ---------------------------------------------------------- ACCOLADES */
  function renderAccolades() {
    const A = S.accolades;
    const titleFor = (slug) => (S.projects.find((p) => p.slug === slug) || {}).title;
    $("#app").innerHTML = `
      <div class="acc on-blue">
        ${nav("light")}
        <main class="wrap page-top" style="padding-bottom:clamp(100px,10vw,150px)">
          <h1 class="display acc__title">accolades</h1>
          <table class="acc__table" id="acc-table">
            <caption class="sr-only">All awards and recognitions</caption>
            <thead><tr><th scope="col">Year</th><th scope="col">Show</th><th scope="col">Category</th><th scope="col">Project</th></tr></thead>
            <tbody>${A.map((a, i) => `<tr style="--i:${i}">
              <td class="acc__year">${esc(a.year || "—")}</td>
              <td class="acc__show">${esc(a.show)}</td>
              <td class="acc__cat">${esc(a.category)}${a.result ? `<span class="tag ${a.result === "Grand Prix" ? "tag--gp" : ""}">${esc(a.result)}</span>` : ""}</td>
              <td class="acc__credit">${a.project && titleFor(a.project) ? `<a href="${projectUrl(a.project)}">${esc(a.credit)}</a>` : esc(a.credit || "—")}</td>
            </tr>`).join("")}</tbody>
          </table>
        </main>
      </div>
      <div class="strip"><div class="wrap label"><span>Next one could be yours.</span><a href="contact.html">Let’s talk →</a></div></div>`;

    const table = $("#acc-table");
    onVisible(table, () => table.classList.add("is-in"));
  }

  /* ------------------------------------------------------------ CONTACT */
  function renderContact() {
    const c = S.contact, p = S.person;
    const item = (label, val, href, ext) =>
      `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}><span class="label">${label}</span><span class="c-card__val">${esc(val)}${ext ? " ↗" : ""}</span></a>`;
    const [w1, ...rest] = c.word.split(" ");
    $("#app").innerHTML = `
      <header class="c-hero">
        <img src="assets/img/phones.jpg" alt="Three vintage payphones on a wall">
        ${nav()}
        <div class="c-hero__star">${STAR.replace('class="star"', 'class="star" style="width:100%;height:auto"')}</div>
        <div class="c-hero__text">
          <p class="c-hero__before">${esc(c.before)}</p>
          <h1 class="display c-hero__word"><span>${esc(w1)}</span><br><span>${esc(rest.join(" "))}</span></h1>
        </div>
        <div class="c-card">
          ${item("Email", p.email, `mailto:${p.email}`)}
          ${item("Phone", p.phone, `tel:${p.phoneHref}`)}
          ${item("Instagram", p.instagram.label, p.instagram.url, true)}
          ${item("LinkedIn", p.linkedin.label, p.linkedin.url, true)}
        </div>
      </header>
      ${footer()}`;
  }

  /* ------------------------------------------------------------ helpers */
  function onVisible(el, fn) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { fn(); io.disconnect(); } });
    }, { threshold: 0.15 });
    io.observe(el);
  }

  function initReveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
  }

  const pages = { home: renderHome, work: renderWork, project: renderProject, accolades: renderAccolades, contact: renderContact };
  (pages[document.body.dataset.page] || renderHome)();
  initReveal();
})();
