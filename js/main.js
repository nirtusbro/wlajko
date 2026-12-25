/* =========================================================================
   VLAJKO PORTFOLIO — RENDERING & INTERACTION
   Pages are thin HTML shells; everything is built from window.SITE.
   ========================================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  // 1% of the page's width without the scrollbar: 100vw counts the scrollbar
  // on systems that show one, and full-width blocks would lose their edges
  const setVw = () => document.documentElement.style.setProperty("--vw", document.documentElement.clientWidth / 100 + "px");
  setVw();
  // the scrollbar appears once the page is long, which fires no resize
  new ResizeObserver(setVw).observe(document.documentElement);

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
      <a class="nav__logo" href="index.html" aria-label="${esc(S.person.nickname)} — home">WL</a>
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

  /* --------------------------------------------------------------- HOME */
  function renderHome() {
    const h = S.home, p = S.person;
    const app = $("#app");
    app.innerHTML = `
      ${nav("light")}
      <div class="intro-track" id="intro-track"><div class="intro-stage">
      <header class="hero on-dark" id="hero">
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
        <section class="exp">
          <header class="wk-head exp__head" data-reveal>
            <div class="exp__word">
              <p class="wk-small exp__long">${esc(h.experience.long)}</p>
              <h2 class="wk-head__title exp__title">${esc(h.experience.word)}</h2>
              <p class="wk-small exp__short">${esc(h.experience.short)}</p>
            </div>
            <div class="exp__copy">${h.experience.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          </header>
          ${timelineMarkup()}
        </section>

        <section class="wk wk--teaser">
          <header class="wk-head">
            <h2 class="wk-head__title">${esc(S.work.title)}</h2>
          </header>
          <div class="wk-grid">${workRows(S.work.teaser)}</div>
          <p class="wk-more"><a class="wk-small" href="work.html">See all projects →</a></p>
        </section>
      </main>
      ${footer()}
      <div class="wk-cursor" aria-hidden="true"><span>View<br>case</span></div>`;
    runIntro();
    workCursor();
    fitTeaser();
  }

  /* ----------------------------------------------------------- timeline */
  // Oldest on the left. Each step is as long on the line as it lasted (with
  // a floor, so the short ones still have room for their text); the current
  // one runs pink to the edge. Above each step a photo frame of its own
  // shape and height (FRAMES), a dashed drop from it to the step's dot.
  const FRAMES = [
    { w: 92, h: 128, y: 56 },   // portrait, low
    { w: 150, h: 104, y: 0 },   // landscape, high
    { w: 104, h: 104, y: 92 },  // square, lowest
    { w: 104, h: 172, y: 8 },   // tall
    { w: 160, h: 112, y: 64 },  // landscape, low
    { w: 220, h: 160, y: 20 }   // big landscape: the current step
  ];
  const MONTHS = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
  function timelineMarkup() {
    const h = S.home;
    const toM = (txt) => {
      const m = /([A-Z]{3})\s+(\d{4})/.exec(txt || "");
      if (!m) { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); }
      return +m[2] * 12 + (MONTHS[m[1]] || 0);
    };
    const steps = S.timeline.slice().reverse().map((t) => {
      const [from, to] = t.period.split(/[–-]/);
      const start = toM(from), end = toM(/present/i.test(to || "") ? "" : to) + 1;
      return { ...t, start, end, now: /present/i.test(to || ""), months: Math.max(1, end - start) };
    });
    const total = steps.reduce((n, t) => n + t.months, 0);
    const FLOOR = 0.1; // every step gets at least a tenth of the line
    const rest = 1 - FLOOR * steps.length;
    return `<ol class="tl" data-reveal>${steps.map((t, i) => {
      const f = FRAMES[i % FRAMES.length];
      const width = (FLOOR + rest * (t.months / total)) * 100;
      const photo = t.photo ? `<img src="${t.photo}" alt="${esc(t.company)}" loading="lazy">` : "";
      const show = photo || h.experience.photoSlots;
      return `<li class="tl__item${t.now ? " is-now" : ""}" style="width:${width.toFixed(2)}%;--fw:${f.w};--fh:${f.h};--fy:${f.y}">
        <div class="tl__top">
          <p class="tl__year">${Math.floor(t.start / 12)}</p>
          ${show ? `<div class="tl__photo${photo ? "" : " is-empty"}">${photo}</div>` : ""}
          <span class="tl__drop" aria-hidden="true"></span>
        </div>
        <span class="tl__dot" aria-hidden="true"></span>
        <ul class="tl__what"><li><b>${esc(t.company)}</b></li><li>${esc(t.role)}</li></ul>
        <p class="tl__period">${esc(t.period)}</p>
      </li>`;
    }).join("")}</ol>`;
  }

  /* ----------------------------------------------------- intro sequence */
  function introMarkup() {
    const h = S.home;
    const helloHalf = (pos) => `<div class="intro__half intro__half--${pos}"><p class="intro__hello">${esc(h.hello)}</p><p class="intro__sub">${esc(h.intro)}</p></div>`;
    return `<div class="intro" id="intro" aria-hidden="true">
      <div class="intro__panel intro__panel--hello" id="intro-hello">${helloHalf("top")}${helloHalf("bottom")}</div>
      <p class="label intro__skip">Scroll ↓</p>
    </div>`;
  }

  // The home page opens on HELLO, which fades in. The hero stays pinned
  // while the page scrolls through #intro-track.
  //
  // 1. Parting hello is driven by scroll, with weight. The page position
  //    hangs on a spring (SPRING), and the halves hold together like magnets
  //    (MAGNET): the first stretch of scrolling only just parts them.
  // 2. Once they break free (AUTO.at), the scroll lets go: the reveal plays
  //    on its own (AUTO.seconds), however hard the scroll was, until the
  //    portrait and text are in place. Then the page stays locked for
  //    AUTO.hold ms more, and until the scroll that brought it here has died.
  // 3. Going back up mirrors it. Leaving the finished hero, the page gathers
  //    hello back on its own, at the same pace, to where the reveal took
  //    over. From there the scroll has it again, against the same magnetic
  //    pull, and the last stretch (MAGNET.zone) glides shut on its own,
  //    landing with no speed left: one clean edge.
  //
  // Where each step sits along the track (as a share of it, 0 to 1) is set
  // in STEPS.
  // The portrait at rest: as large as it can be while the whole head, hair
  // included, sits above the VLAJKO lettering. HEAD is where the head is in
  // the photo (shares of its height, and the middle of the face across).
  // The photo's own background is black, and its sides fade into the page.
  const HEAD = { top: 0.04, bottom: 0.40, x: 0.55, margin: 24, gap: 14 };
  function placePortrait() {
    const img = $("#hero-img"), name = $(".hero__name"), text = $(".hero__text");
    if (!img || !name) return null;
    const w = window.innerWidth, h = window.innerHeight;
    const iw = img.naturalWidth || 1611, ih = img.naturalHeight || 2000;
    const fs = parseFloat(getComputedStyle(name).fontSize) || 0;
    // the top of the capitals, a little below the top of the line box
    const capTop = text.offsetTop + name.offsetTop - 0.04 * fs;
    const room = Math.max(120, capTop - HEAD.gap - HEAD.margin);
    const c = room / ((HEAD.bottom - HEAD.top) * ih);
    const dw = iw * c, dh = ih * c;
    const x0 = w / 2 - HEAD.x * dw, y0 = HEAD.margin - HEAD.top * dh;
    Object.assign(img.style, { left: `${x0}px`, top: `${y0}px`, width: `${dw}px`, height: `${dh}px` });
    return { w, h, iw, ih, c, dw, dh, x0, y0 };
  }

  function runIntro() {
    const STEPS = {
      tear: [0.03, 0.70],  // the hello panel opens, showing the portrait
      zoom: [0.40, 0.97],  // the portrait settles from a slight zoom (once the gap is wide)
      rise: [0.80, 0.99],  // hero text settles into place
    };
    // stiffness: higher follows the scroll more tightly, lower feels heavier.
    // maxSpeed: the most of the track it covers in a second, so even the
    // hardest flick parts hello at a weighty pace.
    const SPRING = { stiffness: 30, maxSpeed: 0.6 };
    // pull: how hard the halves hold together while they are being parted
    // (higher holds longer). zone: below this opening (0 to 1) they close by
    // themselves. glide: seconds that closing takes from the edge of the zone.
    const MAGNET = { pull: 2.6, zone: 0.2, glide: 2.0 };
    // at: how open (0 to 1) hello is when the reveal takes over. seconds: how
    // long the reveal takes from there. hold: ms the page stays put after it.
    // settle: ms of quiet that counts as a fresh scroll at the bottom edge.
    const AUTO = { at: 0.22, seconds: 2.2, hold: 2000, settle: 350 };
    // Where the portrait starts: centred on this point (the lit eye, as a
    // share of the photo's width and height), as large as the photo filling
    // the screen, times zoom. It then settles to its place at rest.
    const EYE = { x: 0.512, y: 0.205, zoom: 1.25 };

    const track = $("#intro-track"), intro = $("#intro"), hero = $("#hero"), img = $("#hero-img");
    const hello = $("#intro-hello");

    if (reduced) {
      track.classList.add("is-static");
      const place = () => placePortrait();
      place(); window.addEventListener("resize", place);
      if (!img.complete) img.addEventListener("load", place);
      return;
    }

    // Every visit to the home page, a reload included, starts from HELLO.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => hello.classList.add("is-in")));

    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
    const part = (p, [from, to]) => clamp((p - from) / (to - from));
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const magnet = (u) => Math.pow(u, MAGNET.pull);
    const distance = () => track.offsetHeight - window.innerHeight;
    const endY = () => track.offsetTop + distance();

    // A curve from 0 to 1 that starts at slope m and ends with no speed and
    // no pull left (a quintic): used for the closing glide and the reveal,
    // so neither starts with a jerk nor lands with a knock.
    const smooth = (u, m) => {
      const A = 10 - 6 * m, B = -15 + 8 * m, C = 6 - 3 * m;
      return { f: m * u + A * u ** 3 + B * u ** 4 + C * u ** 5, df: m + 3 * A * u ** 2 + 4 * B * u ** 3 + 5 * C * u ** 4 };
    };

    // The portrait: where the eye sits on screen once the photo is at rest,
    // and how much larger it starts.
    let box = { w: 1, h: 1, ex: 0, ey: 0, s0: 1 };
    const layout = () => {
      const r = placePortrait();
      if (!r) return;
      const ex = EYE.x * r.dw, ey = EYE.y * r.dh; // the eye, within the photo
      img.style.transformOrigin = `${ex}px ${ey}px`;
      const fill = Math.max(r.w / r.iw, r.h / r.ih);
      box = { w: r.w, h: r.h, ex: r.x0 + ex, ey: r.y0 + ey, s0: Math.max(1, (fill * EYE.zoom) / r.c) };
    };
    const paintImg = (z) => {
      // zoom out at an even pace (by ratio), while the eye travels from the
      // middle of the screen, where the panels open, to its place at rest
      const s = Math.pow(box.s0, 1 - z);
      const f = box.s0 > 1 ? (box.s0 - s) / (box.s0 - 1) : 1;
      const x = box.w / 2 + (box.ex - box.w / 2) * f, y = box.h / 2 + (box.ey - box.h / 2) * f;
      img.style.transform = `translate3d(${(x - box.ex).toFixed(2)}px, ${(y - box.ey).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
    };

    // pos: the page position on its spring. gap: how far the halves are open.
    let target = 0, pos = 0, vel = 0, gap = 0, gapVel = 0, last = 0, frame = 0, open = false;
    let glide = null;   // the closing glide, while it runs
    let reveal = null;  // the reveal on its own, while it runs or holds
    let armed = true;   // hello has closed far enough for the reveal to play again
    let lastWheel = 0;

    const paint = () => {
      track.style.setProperty("--t2", gap.toFixed(5));
      track.style.setProperty("--rise", easeOut(part(pos, STEPS.rise)).toFixed(4));
      paintImg(easeInOut(part(pos, STEPS.zoom)));
      track.classList.toggle("is-moving", gap > 0.004 || pos > 0.01);
      open = gap >= 0.999;
      track.classList.toggle("is-open", open);
    };
    const measure = () => {
      const d = distance();
      target = d > 0 ? clamp((window.scrollY - track.offsetTop) / d) : 1;
    };

    const startGlide = (to, now) => {
      const dist = gap - to;
      const T = MAGNET.glide * (0.45 + 0.55 * Math.min(1, dist / MAGNET.zone));
      glide = { from: gap, to, dist, T, m: clamp(-gapVel * T / dist, 0, 2), t0: now };
    };
    // The reveal and its mirror: the page moves on its own from where it is
    // to `to`, starting at its current speed and landing softly. Up to 1 it
    // reveals the hero (then holds); down to closeAt it gathers hello back
    // up to the point where the reveal took over, and the scroll has it again.
    const closeAt = STEPS.tear[0] + Math.pow(AUTO.at, 1 / MAGNET.pull) * (STEPS.tear[1] - STEPS.tear[0]);
    let armedClose = false;
    const startAuto = (to, now) => {
      const span = to - pos;
      const T = AUTO.seconds * (0.6 + 0.4 * Math.abs(span));
      reveal = { from: pos, to, span, T, m: clamp(vel * T / span, 0, 1.2), t0: now, doneAt: 0 };
      track.classList.add("is-revealing");
    };
    const startReveal = (now) => startAuto(1, now);

    const k = SPRING.stiffness;
    const step = (now) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;

      if (reveal) {
        // the reveal runs on its own and carries the page along with it
        // The stage is pinned, so the page itself can stay where it is until
        // the end, then move to the matching place, which looks the same.
        if (!reveal.doneAt) {
          const u = clamp((now - reveal.t0) / 1000 / reveal.T), c = smooth(u, reveal.m);
          pos = reveal.from + reveal.span * c.f;
          vel = reveal.span * c.df / reveal.T;
          if (u >= 1) {
            pos = reveal.to; vel = 0;
            if (reveal.to === 1) { reveal.doneAt = now; window.scrollTo(0, endY()); }
            else {
              // hello is gathered back: line the page up with it (rounded up
              // the page's way, so it does not read as a scroll down), unless
              // the scroll has already gone further up, and carry on from there
              reveal = null; armed = true; track.classList.remove("is-revealing");
              const y = Math.floor(track.offsetTop + pos * distance());
              if (window.scrollY > y) window.scrollTo(0, y);
              measure(); target = Math.min(target, pos);
            }
          }
        } else if (now - reveal.doneAt >= AUTO.hold) {
          reveal = null; // held long enough: let go
          track.classList.remove("is-revealing");
        }
        if (reveal && reveal.to === 1) target = pos;
      } else {
        vel += (k * (target - pos) - 2 * Math.sqrt(k) * vel) * dt;
        vel = clamp(vel, -SPRING.maxSpeed, SPRING.maxSpeed);
        pos = clamp(pos + vel * dt);
        if (pos === 0 || pos === 1) vel = 0;
      }

      // the halves: follow the page, except when closing the last stretch
      const want = magnet(part(pos, STEPS.tear));
      const goal = reveal ? want : magnet(part(target, STEPS.tear)); // where the page is headed
      if (glide && goal > glide.to + 0.002) glide = null;              // pulled apart again: let go
      else if (glide && goal < glide.to - 0.01) startGlide(goal, now);  // closing further: re-aim
      if (!glide && goal < gap && want < gap && gap <= MAGNET.zone) startGlide(goal, now);
      if (glide) {
        const u = clamp((now - glide.t0) / 1000 / glide.T), c = smooth(u, glide.m);
        gap = glide.from - glide.dist * c.f;
        gapVel = -glide.dist * c.df / glide.T;
        if (u >= 1) { gap = glide.to; gapVel = 0; glide = null; }
      } else {
        gapVel += (90 * (want - gap) - 2 * Math.sqrt(90) * gapVel) * dt;
        gap = clamp(gap + gapVel * dt);
        if (gap === 0 || gap === 1) gapVel = 0;
      }

      // broken free on the way down: the reveal takes over (once per opening;
      // it plays again only after hello has closed most of the way)
      if (gap < AUTO.at * 0.6) armed = true;
      if (armed && !reveal && !glide && vel > 0 && target > pos + 0.005 && gap >= AUTO.at && pos < 0.995) { armed = false; startReveal(now); }
      // leaving the finished hero on the way up: the mirror plays
      if (pos >= 0.999) armedClose = true;
      if (armedClose && !reveal && vel < 0 && pos < 0.985 && pos > closeAt + 0.01) { armedClose = false; startAuto(closeAt, now); }

      const done = !reveal && !glide && Math.abs(target - pos) < 0.0002 && Math.abs(vel) < 0.0005 &&
                   Math.abs(want - gap) < 0.0002 && Math.abs(gapVel) < 0.0005;
      if (done) { pos = target; vel = 0; gapVel = 0; }
      paint();
      if (done) { frame = 0; last = 0; }
      else frame = requestAnimationFrame(step);
    };
    const kick = () => { if (!frame) { last = 0; frame = requestAnimationFrame(step); } };

    layout(); measure(); pos = target; gap = magnet(part(pos, STEPS.tear)); paint();
    if (document.fonts) document.fonts.ready.then(() => { layout(); paint(); });
    if (!img.complete) img.addEventListener("load", () => { layout(); paint(); });
    // (while hello gathers back the page may still be scrolled, but not
    // followed: the scroll takes over once it is done)
    window.addEventListener("scroll", () => { if (!reveal) { measure(); kick(); } }, { passive: true });
    window.addEventListener("resize", () => { layout(); if (!reveal) measure(); paint(); kick(); });

    // While the reveal (or its mirror) plays, the page does not scroll at all. In the two
    // seconds after (AUTO.hold) it does not scroll on down, but a scroll up
    // is free and ends the hold.
    const cancelHold = () => { if (reveal && reveal.doneAt) { reveal = null; track.classList.remove("is-revealing"); } };
    const blocks = (down) => reveal && reveal.to === 1 && (!reveal.doneAt || down);
    // The edge of the intro (the finished hero) holds too, both ways: a
    // scroll that reaches it stops there, for at most EDGE ms or until a
    // fresh scroll.
    const EDGE = 600;
    let holdAt = 0, holdDir = 0, side = -1; // side: -1 above the edge, 1 below
    window.addEventListener("wheel", (ev) => {
      const now = performance.now(), quiet = now - lastWheel >= AUTO.settle, down = ev.deltaY > 0;
      lastWheel = now;
      if (!down) cancelHold();
      if (blocks(down)) return ev.preventDefault();
      // on the way down, however hard the scroll, the page stops at the edge
      // of the intro until hello is fully open
      if (down && pos < 0.999 && window.scrollY + ev.deltaY > endY()) {
        ev.preventDefault(); window.scrollTo(0, endY()); return;
      }
      const dir = down ? 1 : -1;
      if (holdAt) {
        if (quiet || dir !== holdDir || now - holdAt > EDGE) { holdAt = 0; side = dir; }
        else return ev.preventDefault();
      }
      const e = endY(), y = window.scrollY + ev.deltaY;
      if ((down && side < 0 && y > e) || (!down && side > 0 && y < e)) {
        ev.preventDefault(); window.scrollTo(0, e); holdAt = now; holdDir = dir;
      }
    }, { passive: false });
    window.addEventListener("scroll", () => {
      if (holdAt) return;
      const e = endY(), y = window.scrollY;
      if (y < e - 1) side = -1; else if (y > e + 1) side = 1;
    }, { passive: true });
    const KEYS_DOWN = [" ", "PageDown", "ArrowDown", "End"], KEYS_UP = ["PageUp", "ArrowUp", "Home"];
    window.addEventListener("keydown", (ev) => {
      const down = KEYS_DOWN.includes(ev.key);
      if (!down && !KEYS_UP.includes(ev.key)) return;
      if (!down) cancelHold();
      if (blocks(down)) ev.preventDefault();
    });

    // Click on hello: the reveal plays from where it is.
    intro.addEventListener("click", () => { if (!reveal) { vel = Math.max(vel, 0.001); startReveal(performance.now()); kick(); } });
    // Keyboard focus landing on the hero (its nav) while it is still covered: uncover it at once.
    hero.addEventListener("focusin", () => { if (!open && !reveal) window.scrollTo(0, endY()); });
  }

  /* --------------------------------------------------------------- WORK */
  // The projects opened in this session (until the tab or window is closed)
  const seen = (p) => { try { return !!p.coverSeen && sessionStorage.getItem(`seen:${p.slug}`) === "1"; } catch (e) { return false; } };
  const markSeen = (slug) => { try { sessionStorage.setItem(`seen:${slug}`, "1"); } catch (e) { /* no storage */ } };
  // back on a page kept as it was (the back button), wake the films whose project has been seen since
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    document.querySelectorAll(".tile video[data-slug]").forEach((v) => {
      const p = S.projects.find((x) => x.slug === v.dataset.slug);
      if (p && seen(p) && !v.src.endsWith(p.coverSeen.src)) { v.poster = p.coverSeen.poster; v.src = p.coverSeen.src; v.play().catch(() => {}); }
    });
  });
  // The projects as a mosaic of rows, after the reference. The rows are
  // listed in data.js: work.layout for the Work page, work.teaser for home.
  function workTile(p, kind) {
    // a film for a cover (coverVideo) loops on its own, its first frame (cover) until it plays;
    // once the project has been seen in this session, it may wake to another (coverSeen)
    const film = seen(p) ? p.coverSeen : { src: p.coverVideo, poster: p.cover };
    const face = p.coverVideo ? `<video src="${film.src}" poster="${film.poster}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"${p.coverSeen ? ` data-slug="${p.slug}"` : ""}></video>`
      : p.cover ? `<img src="${p.cover}" alt="" loading="lazy">` : `<span>${esc(p.local)}</span>`;
    // a black card would vanish on the black page: it gets a dark grey
    return `<a class="tile tile--${kind}" href="${projectUrl(p.slug)}" data-reveal>
      <div class="tile__media" style="background:${/^#0a0a0a$/i.test(p.bg) ? "#1a1a1a" : p.bg};color:${p.fg}">${face}</div>
      <p class="tile__label">${esc(p.client)}<i>•</i>${esc(p.title)}${p.labelLocal ? `<b>/</b>${esc(p.local)}` : ""}</p>
    </a>`;
  }

  // rows = [[kind, ...slugs], ...]; with all, projects the rows leave out follow in pairs
  function workRows(rows, all) {
    const bySlug = Object.fromEntries(S.projects.map((p) => [p.slug, p]));
    const layout = (rows || []).map(([kind, ...slugs]) => [kind, slugs.filter((s) => bySlug[s])]);
    if (all) {
      const used = new Set(layout.flatMap(([, slugs]) => slugs));
      const rest = S.projects.filter((p) => !used.has(p.slug)).map((p) => p.slug);
      for (let i = 0; i < rest.length; i += 2) layout.push([rest.length - i > 1 ? "pair" : "full", rest.slice(i, i + 2)]);
    }
    // a kind may end in " small" (the same row, lower: the least important
    // projects) or " tall" (portrait tiles)
    return layout.filter(([, slugs]) => slugs.length).map(([type, slugs]) => {
      const [kind, size] = type.split(" ");
      const tiles = slugs.map((s, i) => workTile(bySlug[s], kind === "split" ? (i ? "narrow" : "wide") : kind)).join("");
      return `<div class="wk-row wk-row--${kind}${size ? ` wk-row--${size}` : ""}" style="--n:${slugs.length}">${tiles}</div>`;
    }).join("");
  }

  function renderWork() {
    const c = S.work.clients;
    const rows = workRows(S.work.layout, true);
    $("#app").innerHTML = `
      ${nav("light")}
      <main class="wk">
        <header class="wk-head">
          <h1 class="wk-head__title">${esc(S.work.title)}</h1>
          <p class="wk-small wk-head__text">${esc(c.text)}</p>
        </header>
        <div class="wk-grid">${rows}</div>
      </main>
      <div class="wk-cursor" aria-hidden="true"><span>View<br>case</span></div>
      <div class="strip"><div class="wrap label"><span>Like what you read?</span><a href="contact.html">Let’s talk →</a></div></div>`;
    workCursor();
  }

  // Home work section: one screen from WORK to "See all projects". The row
  // narrows so its portrait tiles (4:5) are as tall as the space left.
  function fitTeaser() {
    const sec = $(".wk--teaser");
    if (!sec) return;
    const grid = $(".wk-grid", sec);
    const fit = () => sec.querySelectorAll(".wk-row").forEach((row) => {
      row.style.maxWidth = "";
      const n = row.children.length, gap = 8;
      const cs = getComputedStyle(grid);
      const h = grid.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      row.style.maxWidth = `${Math.floor(h * 0.8 * n + gap * (n - 1))}px`;
    });
    fit();
    addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(fit);
  }

  // The hover moment: a blue disc that follows the mouse (with a little
  // lag) and pops open over a tile; the other tiles dim (CSS).
  function workCursor() {
    const dot = $(".wk-cursor");
    if (!dot || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const step = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    addEventListener("mousemove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!dot.classList.contains("is-on")) { x = tx; y = ty; }
      dot.classList.toggle("is-on", !!e.target.closest(".tile"));
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    document.addEventListener("mouseleave", () => dot.classList.remove("is-on"));
  }


  /* ------------------------------------------------------------ PROJECT */
  // A case: the hero image with the project's name on it, the story with my
  // part and its accolades beside it, then the materials as a tight mosaic
  // of rows like the Work page (p.media, the case video among them), the
  // punchline small at the bottom and the next project.
  function renderProject() {
    const slug = new URLSearchParams(location.search).get("p") || S.projects[0].slug;
    const idx = Math.max(0, S.projects.findIndex((x) => x.slug === slug));
    const p = S.projects[idx];
    const next = S.projects[(idx + 1) % S.projects.length];
    const awards = S.accolades.filter((a) => a.project === p.slug);
    document.title = `${p.title} — ${p.client} · Vlajko`;

    const video = p.video && p.video.embed
      ? `<div class="pc-video" data-reveal><iframe src="${p.video.embed}" title="${esc(p.title)} case video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
      : "";
    // no hero image yet: the project's colours
    const onImage = !!p.hero;
    // a page laid on its own ground (pageBg) runs that ground under the hero too
    const heroDark = onImage || p.heroDark || isDark(p.bg);

    const story = p.text.length
      ? `<div class="pc-text" data-reveal><p class="wk-small pc-label">About project</p>${p.text.map((t) => typeof t === "string" ? `<p>${t}</p>` : `<div class="pc-text__part"><p class="wk-small pc-label">${esc(t.label)}</p><p>${t.text}</p></div>`).join("")}</div>`
      : `<div class="pc-text" data-reveal><p>The full case is on its way. Until then, ask me about it — it’s a better story told live. <a href="contact.html">Get in touch →</a></p></div>`;
    const list = (label, items) => items.length ? `<div><p class="wk-small pc-label">${label}</p><ul class="pc-list">${items.join("")}</ul></div>` : "";
    const side = `<aside class="pc-side" data-reveal>
      ${list("My contribution", p.contribution.map((c) => `<li>${esc(c)}</li>`))}
      ${list("Accolades", awards.map((a) => `<li><span>${esc(a.show)} ${esc(a.year)}</span> ${esc(a.category)}${a.result ? ` <em>${esc(a.result)}</em>` : ""}</li>`))}
      ${p.sideCrumbs ? p.sideCrumbs.map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:${c.x}%;top:${c.y}%"></span>`).join("") : ""}
    </aside>`;
    const misc = p.items ? `<div class="pc-misc">${p.items.map((it) => `<div class="pc-misc__item" data-reveal><p class="wk-small">${esc(it.client)}</p><h3>${esc(it.title)}</h3></div>`).join("")}</div>` : "";

    const punch = p.punchline ? `<p class="pc-punch" data-reveal>${esc(p.punchline[0])} <span>${esc(p.punchline[1])}</span></p>` : "";
    // a phone's status bar and home indicator over a 9:16 visual
    const PHONE_BAR = `<span class="pc-phone__bar" aria-hidden="true"><b>9:45</b><svg viewBox="0 0 54 12"><rect x="0" y="8" width="3" height="4" rx=".6"/><rect x="5" y="6" width="3" height="6" rx=".6"/><rect x="10" y="3.5" width="3" height="8.5" rx=".6"/><rect x="15" y="1" width="3" height="11" rx=".6"/><path d="M28 4.2a8 8 0 0 1 10 0l-1.3 1.4a6 6 0 0 0-7.4 0zM30.3 6.8a4.6 4.6 0 0 1 5.4 0L33 9.6z"/><rect x="41.5" y=".8" width="11" height="10.4" rx="2.6"/></svg></span><span class="pc-phone__home" aria-hidden="true"></span>`;
    let videoUsed = false, punchUsed = false;
    const rows = (p.media || []).map((r) => {
      if (r.kind === "video") { videoUsed = true; return video; }
      if (r.kind === "break") return `<div class="pc-break" aria-hidden="true"></div>`;
      // heroes: a slider, one hero a slide (the head big in the middle, the
      // name under it), quiet arrows left and right
      if (r.kind === "heroes") {
        const pad = (n) => String(n).padStart(2, "0");
        return `<div class="pc-band pc-heroes" style="background:${r.band}" data-reveal>
          <div class="pc-heroes__track">${r.items.map((m, i) => `<div class="pc-heroes__slide"${i ? ' aria-hidden="true"' : ""}>
            <img class="pc-heroes__name" src="${m.nameImg}" alt="${esc(m.name)}">
            <img class="pc-heroes__head" src="${m.src}" alt="${esc(m.alt)}" loading="lazy">
          </div>`).join("")}</div>
          <button class="label pc-heroes__nav pc-heroes__nav--prev" type="button" aria-label="Previous hero">← Prev</button>
          <button class="label pc-heroes__nav pc-heroes__nav--next" type="button" aria-label="Next hero">Next →</button>
          <p class="label pc-heroes__count"><span>01</span> / ${pad(r.items.length)}</p>
        </div>`;
      }
      // one screen in four: a cut-out on its colour, pictures filling their
      // quarter, a pair of visuals side by side on a colour
      // a sky one screen a segment, the clouds drifting across it
      // a block a whole screen, waiting for its material
      if (r.kind === "placeholder") return `<div class="pc-hold${r.fit === "contain" ? " pc-hold--contain" : ""}${r.join ? " pc-hold--join" : ""}${r.over ? " pc-hold--over" : ""}${r.cut ? " pc-hold--cut" : ""}${r.headline ? " pc-hold--headline" : ""}${r.lead ? " pc-hold--lead" : ""}" style="${[r.bg && `background:${r.bg}`, r.h && `height:${r.h}`, r.ratio && `height:auto;aspect-ratio:${r.ratio};max-height:100svh`, r.focus && `--focus:${r.focus}`].filter(Boolean).join(";")}" data-reveal>${r.video
        ? `<video src="${r.video}"${r.poster ? ` poster="${r.poster}"` : ""}${r.once ? ' preload="auto" data-once' : " autoplay"} muted${r.loop ? " loop" : ""} playsinline aria-label="${esc(r.label || "")}"></video>`
        : r.src ? `<img src="${r.src}" alt="${esc(r.alt || "")}">` : `<p class="wk-small">${esc(r.label || "Coming soon")}</p>`}</div>`;
      // flow: the screen holds still while the photos travel up through it,
      // one after another; the last one stops in the middle and the page
      // scrolls on
      // a screen held in a red [ ], as wide as the corners of the mark
      if (r.kind === "frame") return `<div class="pc-frame${r.corners ? " pc-frame--corners" : ""}" data-reveal><div class="pc-frame__box">${r.corners ? "<i></i><i></i><i></i><i></i>" : ""}<div class="pc-frame__screen">${r.youtube
        ? `<iframe src="https://www.youtube-nocookie.com/embed/${r.youtube}?rel=0&modestbranding=1&playsinline=1" title="${esc(r.label || "Video")}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
        : r.video
        ? `<video src="${r.video}" controls playsinline${r.poster ? ` poster="${r.poster}"` : ""}></video>`
        : `<p class="wk-small">${esc(r.label || "Video")}</p>`}</div></div></div>`;
      // phones in a row, as in the social posts: notch, status bar, a clip
      // or an empty screen with its label
      // sync: the clips start together and start over together, so their
      // thirds and their lines of text land at the same moment
      if (r.kind === "handsets") return `<div class="pc-sets${r.sync ? " pc-sets--sync" : ""}${r.bare ? " pc-sets--bare" : ""}${r.corners ? " pc-sets--corners" : ""}" style="--n:${r.items.length}">${r.corners ? '<div class="pc-sets__box"><i></i><i></i><i></i><i></i>' : ""}${r.items.map((m) => `<figure class="pc-set${m.fit === "contain" ? " pc-set--contain" : ""}"${m.bg ? ` style="background:${m.bg};--ink:${m.ink || "#fff"}"` : ""} data-reveal>${m.video
        ? `<video src="${m.video}"${r.sync ? ' preload="auto"' : " autoplay loop"} muted playsinline${m.poster ? ` poster="${m.poster}"` : ""}></video>`
        : m.src ? `<img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy">` : `<span class="wk-small">${esc(m.label || "")}</span>`}${r.bare ? "" : `${r.notch === false ? "" : '<span class="pc-set__notch" aria-hidden="true"></span>'}${PHONE_BAR.replace("9:45", "08:52")}`}</figure>`).join("")}${r.corners ? "</div>" : ""}</div>`;
      // board: a drawn grid of red brackets (an SVG on a 1920 x 1080 sheet)
      // with a picture in each bracket, clear of its lines (r: the picture's
      // box on the sheet; the strips over and under the middle may run a
      // little past their brackets, up and down)
      if (r.kind === "board") {
        // sheet: the grid's own box, [left, top, width, height]
        const [sx, sy, sw, sh] = r.sheet || [0, 0, 1920, 1080];
        return `<div class="pc-board" data-reveal><div class="pc-board__sheet" style="--ar:${sw / sh}">${r.slots.map((m) => `<figure class="pc-board__slot" style="left:${((m.r[0] - sx) / sw * 100).toFixed(3)}%;top:${((m.r[1] - sy) / sh * 100).toFixed(3)}%;width:${((m.r[2] - m.r[0]) / sw * 100).toFixed(3)}%;height:${((m.r[3] - m.r[1]) / sh * 100).toFixed(3)}%">${m.video ? `<video src="${m.video}"${m.poster ? ` poster="${m.poster}"` : ""} autoplay muted loop playsinline aria-label="${esc(m.alt || "")}"${m.pos ? ` style="object-position:${m.pos}"` : ""}></video>` : m.src ? `<img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy"${m.pos ? ` style="object-position:${m.pos}"` : ""}>` : ""}</figure>`).join("")}<img class="pc-board__grid" src="${r.grid}" alt="${esc(r.label || "")}"></div></div>`;
      }
      // one piece in the middle of a black screen (a press clipping)
      if (r.kind === "slot") return `<div class="pc-slot" data-reveal><figure style="aspect-ratio:${r.ratio || "4/3"};width:${r.w || "50vw"}">${r.src ? `<img src="${r.src}" alt="${esc(r.alt || "")}" loading="lazy">` : `<span class="wk-small">${esc(r.label || "")}</span>`}</figure></div>`;
      // screens of social posts, pulled in one after another (filled in by social())
      if (r.kind === "social") return `<div class="pc-social" data-src="${r.src}" data-fill="${esc(JSON.stringify(r.fill || []))}" aria-label="${esc(r.label || "")}"></div>`;
      // a band of pictures running sideways for ever
      if (r.kind === "strip") {
        const tiles = (r.items || []).map((m) => `<figure style="aspect-ratio:${m.ratio || "4/5"}">${m.src ? `<img src="${m.src}" alt="" loading="lazy">` : `<span class="wk-small">${esc(m.label || "")}</span>`}</figure>`).join("");
        return `<div class="pc-strip" aria-label="${esc(r.label || "")}"><div class="pc-strip__run">${tiles}${tiles}</div></div>`;
      }
      // two photos on their own, side by side on a black screen
      if (r.kind === "duo") return `<div class="pc-duo">${r.items.map((m) => `<figure style="aspect-ratio:${m.ratio || "4/5"}" data-reveal>${m.src ? `<img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy">` : `<span class="wk-small">${esc(m.label || "")}</span>`}</figure>`).join("")}</div>`;
      // two cards afloat, turned toward each other, the second over the first
      if (r.kind === "float") return `<div class="pc-float" data-reveal>${r.items.map((m) => `<figure class="pc-float__card"><img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy"></figure>`).join("")}</div>`;
      // a deck of cards, flipped through by deck()
      if (r.kind === "deck") return `<div class="pc-deck" data-reveal><div class="pc-deck__stack">${r.items.map((m) => `<figure class="pc-deck__card"><img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy"></figure>`).join("")}</div></div>`;
      // one picture the full width of the page, as tall as it may be on the screen
      if (r.kind === "wide") return `<figure class="pc-wide" data-reveal${r.turn ? ` style="--turn:${r.turn}deg;--grow:${r.grow || 1}"` : ""}><img src="${r.src}" alt="${esc(r.alt || "")}" loading="lazy"></figure>`;
      // pictures one under the other, each with rounded corners
      if (r.kind === "cards") return `<div class="pc-cards">${r.items.map((m) => `<img src="${m.src}" alt="${esc(m.alt || "")}" loading="lazy" data-reveal>`).join("")}</div>`;
      // a press quote, smaller, set just before the closing one
      if (r.kind === "press") return `<figure class="pc-press" data-reveal><img class="pc-press__words" src="${r.src}" alt="${esc(r.alt || "")}" loading="lazy">${r.logo ? `<i></i><img class="pc-press__logo" src="${r.logo}" alt="${esc(r.by || "")}" loading="lazy">` : ""}</figure>`;
      // a closing quote
      if (r.kind === "quote" && r.img) return `<figure class="pc-quote pc-quote--photo" data-reveal><div class="pc-quote__frame">${r.photo ? `<img class="pc-quote__photo" src="${r.photo}" alt="" loading="lazy">` : ""}<img class="pc-quote__words" src="${r.img}" alt="${esc(r.text)}"><img class="pc-quote__by" src="${r.byImg}" alt="${esc(r.by)}"></div></figure>`;
      if (r.kind === "quote") return `<blockquote class="pc-quote" data-reveal><p>${esc(r.text)}</p>${r.by ? `<footer class="wk-small">${esc(r.by)}</footer>` : ""}</blockquote>`;
      // empty room on the page's own ground, as tall as it says
      // crumbs laid on the mat round a row, each at its place in % of the row
      const bits = (r) => (r.crumbs || []).map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:${c.x}%;top:${c.top || c.y + "%"}"></span>`).join("");
      // crumbs scattered by hand over a stretch of the mat (each a layout
      // from css/plazma/crumbs, at its place in % of the stretch)
      if (r.kind === "crumbs") return `<div class="pc-scatter" style="height:${r.h}" aria-hidden="true">${r.items.map((c) => `<span data-crumbs="${c.n}" style="left:${c.x}%;top:${c.y}%"></span>`).join("")}</div>`;
      // the key visual, still (css/plazma/kv): the crumb contour of the missing
      // biscuit (it lies on the mat, no cast) and the lines printed over it,
      // each with the one title shadow of kv-static.css
      if (r.kind === "kv") return `<section class="pl-still pc-on" aria-label="Plazma – Mrvica strpljenja">${bits(r)}<div class="kv-art">
        <img class="kv-contour" src="css/plazma/kv/contour.webp" data-cast="none" alt="Kontura Plazma keksa od mrvica">
        ${[["sve.png", "Sve što ti treba!", 11.363636363636363, 31.166666666666668], ["mrvica.png", "je mrvica strpljenja...", 23.90909090909091, 58.833333333333336], ["uskoro.png", "Vidimo se uskoro!", 81.81818181818181, 46.666666666666664, 50], ["plazma.png", "Plazma", 92.0909090909091, 18.25, 50]]
          // up: lifted by a few px, a little under half a cell of the 120 px grid
          .map(([f, alt, top, w, up]) => `<img class="kv-print" data-cast="none" src="css/plazma/kv/${f}" alt="${alt}" style="left:50%;top:${up ? `calc(${top}% - ${up}px)` : `${top}%`};width:${w}%">`).join("")}
      </div></section>`;
      // the citylight, still (css/plazma/city): the street photo with the
      // hole the citylight left (the mat shows through it), the citylight
      // itself beside it, and crumbs 06 under the photo. Shadows from city.css
      if (r.kind === "city") return `<div class="pc-on">${bits(r)}<section class="pl-city" aria-label="Plazma Citylight">${(r.inCrumbs || []).map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:calc(${c.x}% + var(--cl-dx, 0%));top:${c.y}%"></span>`).join("")}
        <img class="pl-bits" data-cast="none" src="css/plazma/crumbs/crumbs-06.png?v=2" alt="">
        <div class="pl-street"><img class="analog-photo" data-cast="none" src="css/plazma/city/street-analog.webp" alt="Fotografija ulice sa otvorom u obliku citylighta uz stablo."></div>
        <img class="pl-sign analog-photo" data-cast="none" src="css/plazma/city/citylight-analog.webp" alt="Plazma — All you need! is a crumb of patience…">
      </section></div>`;
      // a big written line, in the face, size and white of the project title,
      // casting as a title
      // crumbs in the title's own shadow (tcrumbs, in % of the lettering)
      if (r.kind === "line") return `<div class="pc-on">${bits(r)}<div class="pc-tc pc-tc--line">${(r.tcrumbs || []).map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:${c.x}%;top:${c.y}%"></span>`).join("")}<h2 class="pc-title pc-title--lines pc-line">${r.lines.map((l) => `<span>${esc(l)}</span>`).join("")}</h2></div></div>`;
      // the billboard, still (css/plazma/billboard): the photo with the hole
      // the billboard left (the mat shows through), the billboard cut out
      // under it, crumbs 06 beside. Shadows and the analog grain come with it
      if (r.kind === "billboard") return `<section class="pl-bb" aria-label="Plazma billboard">${(r.inCrumbs || []).map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:${c.x}%;top:calc(${c.y}% + ${c.dy || 0}px)"></span>`).join("")}
        <img data-cast="none" class="bb-bits" src="css/plazma/crumbs/crumbs-06.png?v=2" alt="">
        <img data-cast="none" class="bb-photo analog-photo" src="css/plazma/billboard/photo.webp?v=4" alt="Fotografija u zlatni sat sa otvorom u obliku bilborda.">
        <img data-cast="none" class="bb-sign analog-photo" src="css/plazma/billboard/billboard.webp?v=4" alt="Plazma — All you need! is a crumb of patience…">
      </section>`;
      // the case film on a screen set into the mat (css/plazma/tv): the play
      // button on the foil, the film in the opening; no global shadows in it
      if (r.kind === "tv") return `<div class="pc-on">${bits(r)}<section class="pcase" data-cast="none" aria-label="A Crumb of Patience — case film">
        <div class="pc-shell"><div class="pc-glass">
          <video playsinline controls preload="none" aria-label="Plazma case film" src="${r.src}"></video>
          <button class="pc-play" hidden aria-label="Play case film"><span></span></button>
          <i></i>
        </div></div>
        <img class="pc-dust" alt="" src="css/plazma/tv/dust.webp?v=3"><img class="pc-two" alt="" src="css/plazma/crumbs/crumbs-02.png?v=2">
        <output aria-live="polite"></output>
      </section></div>`;
      // the diner scenes (css/plazma/diner): in each, the photo with its hole
      // and the cutout on one foil, the paper with the slogan only under the
      // cutout, on the mat; the mat shows through every hole
      if (r.kind === "diner") { const D = "css/plazma/diner/"; return `<div class="pl-diner-scenes" data-cast="none">${bits(r)}
        <figure class="pl-diner-scene pl-diner-slice" aria-label="A slice of cheesecake">${bits({ crumbs: r.slice })}
          <div class="pl-diner-film">
            <img class="analog-photo" width="1024" height="1536" src="${D}slice-window-analog.webp" alt="The shadow of a plate left on a sunlit table, the red mat showing through the hole">
            <img class="analog-photo" width="1024" height="1536" src="${D}slice-cut-analog.webp" alt="A slice of cherry cheesecake on its plate, enlarged">
          </div>
        </figure>
        <figure class="pl-diner-scene pl-diner-birthday" aria-label="A birthday cheesecake">${bits({ crumbs: r.birthday })}
          <div class="pl-diner-film">
            <img class="analog-photo" width="1672" height="941" src="${D}birthday-window-analog.webp" alt="Three flames above the empty place of a birthday cake">
            <img class="analog-photo" width="1672" height="941" src="${D}birthday-cut-analog.webp" alt="The plate, the cheesecake and three candles without their flames">
          </div>
        </figure>
        <figure class="pl-diner-scene pl-diner-shakes" aria-label="Two Plazma shakes">${bits({ crumbs: r.shakes })}
          <div class="pl-diner-film">
            <img class="analog-photo" width="1024" height="1536" src="${D}shakes-cut-analog.webp?v=2" alt="Two Plazma shakes on paper printed with the slogan">
            <img class="analog-photo" width="1024" height="1536" src="${D}shakes-window-analog.webp?v=2" alt="A girl laughing by a diner window; crumbs and the ring of a glass left on the table, the red mat showing through the glass-shaped holes">
          </div>
        </figure>
      </div>`; }
      // the mural (css/plazma/mural): the street photo with the building's
      // hole, and under it the building cut out, at the hole's place and size;
      // both on the foil, with the long shadow; crumbs on the mat in the hole
      if (r.kind === "mural") return `<section class="pl-mural pc-on" data-cast="none">${bits(r)}
        <div class="pl-mural__photo">${bits({ crumbs: r.inCrumbs })}<img src="css/plazma/mural/street.webp" width="2000" height="1125" alt="A street in Belgrade, a whole building cut out of it"></div>
        <img class="pl-mural__cut" src="css/plazma/mural/mural.webp" width="1212" height="1576" alt="The building cut out of the street: a Plazma mural, Dodir ljubavi, a girl resting her head on a boy's shoulder">
      </section>`;
      // Brankova (css/plazma/brankova): the street photo with the building's
      // hole on the left, the building with the poster cut out on the right,
      // as in its own composition (2740 x 1300); both on the foil
      if (r.kind === "brankova") return `<section class="pl-brankova pc-on" data-cast="none">${bits(r)}
        <img class="pl-brankova__photo" src="css/plazma/brankova/street.webp" width="1536" height="1024" alt="Brankova street in Belgrade, a whole building cut out of it">
        <img class="pl-brankova__cut" src="css/plazma/brankova/cut.webp" width="1544" height="1918" alt="The building cut out of the street, with the Plazma poster: Sve što ti treba je mrvica strpljenja. Vidimo se uskoro!">
      </section>`;
      if (r.kind === "space") return `<div class="pc-space pc-on" style="height:${r.h}" aria-hidden="true">${bits(r)}</div>`;
      if (r.kind === "flow") return `<div class="pc-flow${r.through ? " pc-flow--through" : ""}" style="--n:${r.items.length}"><div class="pc-flow__stage">${r.center ? (r.center.mark
        ? `<figure class="pc-mark"><i></i><i></i><i></i><i></i><img src="${r.center.src}" alt="${esc(r.center.alt)}" style="aspect-ratio:${r.center.ratio}"></figure>`
        : `<figure class="pc-flow__center" style="--r:${r.center.ratio}"><img src="${r.center.src}" alt="${esc(r.center.alt)}"></figure>`) : ""}${r.items.map((m, i) => {
        const [w, h] = String(m.ratio).split("/").map(Number);
        return `<figure class="pc-flow__pic pc-flow__pic--${w < h ? "v" : "h"}" data-g="${m.g ?? 0}"${m.near ? " data-near" : ""} style="--r:${w / h};--x:${m.x ?? 0};--s:${m.s ?? 1}"><img src="${m.src}" alt="${esc(m.alt)}"${i > 1 ? ' loading="lazy"' : ""}></figure>`;
      }).join("")}</div></div>`;
      if (r.kind === "sky") return skyRow(r);
      // grass under the sky, with room for the work to come
      if (r.kind === "grass") return grassRow(r);
      if (r.kind === "quad") return `<div class="pc-quad${r.halves ? " pc-quad--halves" : ""}${r.framed ? " pc-quad--framed" : ""}${r.join ? " pc-quad--join" : ""}">${r.items.map((m) => {
        const bg = m.bg ? ` style="background:${m.bg}"` : "";
        if (m.empty) return `<div class="pc-quad__cell pc-quad__cell--empty" aria-hidden="true"><span class="label">Coming soon</span></div>`;
        if (m.video) return `<figure class="pc-quad__cell"${bg}><video src="${m.video}" autoplay muted loop playsinline preload="auto" aria-label="${esc(m.alt)}"></video></figure>`;
        if (m.photo) return `<figure class="pc-quad__cell pc-quad__cell--photo"${bg} data-reveal><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></figure>`;
        if (m.pair) return `<div class="pc-quad__cell pc-quad__cell--pair"${bg} data-reveal>${m.pair.map((x) => m.phones
          ? `<figure class="pc-quad__phone"><img src="${x.src}" alt="${esc(x.alt)}" loading="lazy">${PHONE_BAR}</figure>`
          : `<figure class="pc-quad__tile"><img src="${x.src}" alt="${esc(x.alt)}" loading="lazy"></figure>`).join("")}</div>`;
        return `<figure class="pc-quad__cell${m.bg ? " pc-quad__cell--sign" : ""}"${bg} data-reveal><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></figure>`;
      }).join("")}${r.vs ? `<span class="pc-quad__vs" aria-hidden="true">${esc(r.vs)}</span>` : ""}</div>`;
      if (r.kind === "screen") return `<figure class="pc-screen${r.cover ? " pc-screen--cover" : ""}" data-reveal><img src="${r.items[0].src}" alt="${esc(r.items[0].alt)}" loading="lazy"></figure>`;
      // an item with no src is an empty slot until its picture arrives
      const fig = (m) => {
        const st = (r.ratio ? `aspect-ratio:${r.ratio};` : "") + (m.bg ? `background:${m.bg};` : "");
        return `<figure class="pc-media${m.src ? "" : " pc-media--empty"}"${st ? ` style="${st}"` : ""} data-reveal>${m.src
        ? `<img src="${m.src}" alt="${esc(m.alt)}" loading="lazy">${r.kind === "phones" ? PHONE_BAR : ""}`
        : `<span class="wk-small">${esc(m.name || m.alt)}</span>`}</figure>`;
      };
      const row = `<div class="wk-row pc-row pc-row--${r.kind}" style="--n:${r.items.length}">${r.items.map(fig).join("")}</div>`;
      // a colour band behind the row sets the segment apart
      // `closing: true` sets the punchline inside this row's band, under it
      const close = r.closing && punch ? ((punchUsed = true), punch) : "";
      return r.band ? `<div class="pc-band${r.wide ? " pc-band--wide" : ""}${r.even ? " pc-band--even" : ""}${close ? " pc-band--closing" : ""}" style="background:${r.band}${r.frame ? `;--even:${r.frame}` : ""}">${row}${close}</div>` : row + close;
    }).join("");
    // a video the media rows don't place goes first
    const media = (videoUsed || !video ? "" : video) + rows;


    $("#app").innerHTML = `
      ${nav(heroDark ? "light" : "")}
      ${p.light ? `<div class="${p.light}">` : ""}
      <header class="pc-hero${onImage ? " pc-hero--image" : ""}${p.heroObject ? " pc-hero--object" : ""}" style="background:${p.pageBg || p.light ? "transparent" : p.bg};color:${onImage || p.heroFg ? (p.heroFg || "var(--paper)") : p.fg}">
        ${p.heroVideo ? `<video src="${p.heroVideo}" poster="${p.hero}" autoplay muted loop playsinline aria-label="${esc(p.client)} — ${esc(p.title)}"></video>` : onImage ? `<img src="${p.hero}" alt="${esc(p.client)} — ${esc(p.title)}">` : ""}
        ${p.heroObject && p.heroObject.crumbs ? `<div class="pc-crumbs" aria-hidden="true">${p.heroObject.crumbs.map((c) => `<span data-crumbs="${c.n}" class="pc-crumb pc-crumb--${c.at}"></span>`).join("")}</div>` : ""}
        ${p.heroObject ? `<div class="pc-hover" data-cast="object"><img class="pc-hover__obj" src="${p.heroObject.src}" alt="${esc(p.heroObject.alt || "")}"></div>` : ""}
        <div class="pc-hero__text">
          ${p.titleCrumbs ? `<div class="pc-tc">${p.titleCrumbs.map((c) => `<span data-crumbs="${c.n}" aria-hidden="true" style="left:${c.x}%;top:${c.y}%"></span>`).join("")}` : ""}
          <h1 class="pc-title${p.heroLines ? " pc-title--lines" : ""}">${p.heroLines ? p.heroLines.map((l) => `<span>${esc(l)}</span>`).join("") : esc(p.title)}</h1>
          ${p.titleCrumbs ? "</div>" : ""}
          <p class="wk-small pc-hero__sub">${p.localAbove ? `${esc(p.local)}<br>${esc(p.partner || p.client)}` : `${esc(p.partner || p.client)}${p.local && p.local !== p.title && p.slug !== "misc" ? ` <i>•</i> ${esc(p.local)}` : ""}`}</p>
        </div>
      </header>
      <main class="pc">
        <section class="pc-body">${story}${side}</section>
        ${misc}
        ${media ? `<div class="wk-grid pc-grid">${media}</div>` : ""}
        ${punchUsed ? "" : punch}
      </main>
      ${p.light ? "</div>" : ""}
      <a class="pc-next" href="${projectUrl(next.slug)}">
        <span class="wk-small">Next project <i>•</i> ${esc(next.client)}</span>
        <span class="pc-next__title">${esc(next.title)} <b aria-hidden="true">→</b></span>
      </a>`;
    document.querySelectorAll(".pc-heroes").forEach(heroSlider);
    markSeen(p.slug);
    // the page colour on the root, the body clear, so the smoke layer
    // (behind everything) shows through it
    document.documentElement.style.background = p.pageBg || "";
    // a page that stands still: nothing on it slides or fades in on scroll
    document.documentElement.classList.toggle("is-still", !!p.still);
    document.body.style.background = p.pageBg ? "transparent" : "";
    if (p.heroAnchor) heroAnchor(p.heroAnchor);
    document.querySelectorAll(".pc-sky").forEach(sky);
    document.querySelectorAll(".pc-flow").forEach(flow);
    if (p.aura) aura(p.aura);
    document.querySelectorAll(".pc-sets--sync").forEach(syncSets);
    document.querySelectorAll(".pc-social").forEach(social);
    document.querySelectorAll(".pc-deck").forEach(deck);
    // the case film's screen: its own script, once the section is on the page
    if (document.querySelector(".pcase")) { const sc = document.createElement("script"); sc.src = "css/plazma/tv/screen.js"; document.body.appendChild(sc); }
    // a clip that plays once: when most of it is on screen, from the start,
    // and it stays on its last frame (reduced motion: straight to the end)
    document.querySelectorAll("video[data-once]").forEach((v) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        v.addEventListener("loadedmetadata", () => { v.currentTime = v.duration; }, { once: true });
        return;
      }
      const io = new IntersectionObserver(([e]) => {
        if (e.intersectionRatio < .6) return;
        io.disconnect(); v.currentTime = 0; v.play().catch(() => {});
      }, { threshold: [0, .6] });
      io.observe(v);
    });
  }

  // A hero film placed by one point of its frame (a: x, y on its w x h grid):
  // the point sits in the middle of the screen's width, the film still
  // covers the hero, and the line under the title lines up under the point.
  function heroAnchor(a) {
    const hero = $(".pc-hero"), media = $(".pc-hero video, .pc-hero img"), sub = $(".pc-hero__sub");
    const fit = () => {
      const W = hero.clientWidth, H = hero.clientHeight;
      const s = Math.max(H / a.h, W / (2 * Math.min(a.x, a.w - a.x)));
      const top = (H - a.h * s) / 2;
      Object.assign(media.style, { inset: "auto", left: `${W / 2 - a.x * s}px`, top: `${top}px`, width: `${a.w * s}px`, height: `${a.h * s}px`, objectFit: "fill" });
      Object.assign(sub.style, { bottom: "auto", top: `${top + a.y * s + (a.gap || 0) * s}px` });
    };
    fit();
    addEventListener("resize", fit);
  }

  // A sky we go down through: the segments one under another, a little sky
  // between them, the ground at the foot, and clouds at different depths.
  // Front to back:
  //   near   (plane 0) a few small clouds, rare, passing over the segments
  //   the segments and the ground (plane 1)
  //   giant  (plane 2) the giant clouds
  //   mid    (plane 3) the middle ones
  //   the plane, between the middle and the small ones
  //   far    (plane 4) the small ones, the only ones over the ground
  // The farther a plane, the slower its clouds drift, the slower it moves
  // as we scroll (f: how much it holds back, 0 = with the page); the far
  // ones, behind the plane, fade into the sky, the rest are solid. The
  // clouds are laid out once the sky has its size (and again when the
  // window changes), each time a little differently:
  // within a plane they keep to strips, one over another with air between,
  // so two clouds of a plane never touch; clouds of different planes pass
  // in front of and behind each other. No cloud ever reaches past the top
  // of the sky, nor past its foot (but for the far ones, which go behind
  // the ground).
  const CLOUD_RATIO = [199 / 362, 239 / 534, 256 / 572];
  const SKY_PLANES = {
    // w: width, v: speed (svh a second), air: between strips (svh), skip:
    // how often a strip stays empty, o: how much it shows through the sky
    near: { f: -0.1, w: [9, 12], v: [2.4, 3.2], o: 1 },
    giant: { f: 0.08, w: [40, 56], v: [1.6, 2.2], air: [45, 90], skip: 0.1, o: 1 },
    mid: { f: 0.18, w: [15, 21], v: [1.0, 1.5], air: [4, 14], skip: 0.2, o: 1 },
    plane: { f: 0.24 },
    far: { f: 0.3, w: [7, 10.5], v: [0.45, 0.85], air: [3, 10], ground: [1.5, 4], skip: 0.15, o: 0.72 }
  };
  function skyRow(r) {
    return `<div class="pc-sky${r.shade ? " pc-sky--shaded" : ""}" style="background:${r.bg}" data-clouds="${esc(JSON.stringify(r.clouds))}"${r.plane ? ` data-plane="${esc(JSON.stringify(r.plane))}"` : ""}>${r.shade ? `<div class="pc-sky__shade" aria-hidden="true"></div>` : ""}${r.items.map((m, i) => m.empty
      ? `<div class="pc-sky__open" aria-hidden="true"></div>`
      : m.tiles
      ? `<figure class="pc-sky__screen pc-sky__tiles" style="--r:0.5;--rp:${r.items[i - 1].ratio}" data-reveal><div class="pc-sky__grid">${m.tiles.map((t) => `<span class="pc-sky__tile">${t.video
        ? `<video src="${t.video}" poster="${t.poster}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(t.alt)}"></video>`
        : `<img src="${t.src}" alt="${esc(t.alt)}" loading="lazy">`}</span>`).join("")}<span class="pc-sky__plus" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M50 14V86M14 50H86" fill="none" stroke="#0A0A0A" stroke-width="40" stroke-linecap="round"/><path d="M50 14V86M14 50H86" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/></svg></span></div></figure>`
      : m.ground
      ? `<figure class="pc-sky__ground" data-reveal><img src="${m.src}" alt="${esc(m.alt)}" style="aspect-ratio:${m.ratio}"></figure>`
      : `<figure class="pc-sky__screen" style="--r:${m.ratio};--rp:${(r.items[i - 1] || m).ratio}" data-reveal><img src="${m.src}" alt="${esc(m.alt)}" style="aspect-ratio:${m.ratio};--r:${m.ratio}"></figure>`).join("")}</div>`;
  }
  function sky(el) {
    const clouds = JSON.parse(el.dataset.clouds);
    const plane = el.dataset.plane && JSON.parse(el.dataset.plane);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layer = document.createElement("div");
    layer.className = "pc-sky__clouds";
    layer.setAttribute("aria-hidden", "true");
    el.prepend(layer);
    const rnd = (a, b) => a + Math.random() * (b - a);
    let lanes = [];
    const lay = () => {
      const u = window.innerHeight / 100, W = el.clientWidth, H = el.clientHeight;
      const top = el.getBoundingClientRect().top;
      const cards = [...el.querySelectorAll(".pc-sky__screen > img")].map((img) => {
        const b = img.getBoundingClientRect();
        return [b.top - top, b.bottom - top];
      });
      const groundImg = el.querySelector(".pc-sky__ground img");
      const ground = groundImg ? groundImg.getBoundingClientRect().top - top : H;
      // how far a cloud of a plane can drift from its place, up or down,
      // while it is on the screen
      const reach = (f, h) => Math.abs(f) / (1 - f) * (window.innerHeight + h) / 2;
      let html = "", i = 0;
      const out = [];
      const lane = (k, y, w, c, n = 1) => {
        const P = SKY_PLANES[k], h = w * CLOUD_RATIO[c], t = (W + w) / (rnd(...P.v) * u);
        const from = Math.random(), lag = rnd(0.33, 0.67), dir = Math.random() < 0.5 ? "ltr" : "rtl";
        for (let j = 0; j < n; j++) {
          html += `<span class="pc-sky__lane pc-sky__lane--${k}" style="top:${y.toFixed(1)}px;height:${h.toFixed(1)}px">
            <span class="pc-sky__cloud pc-sky__cloud--${dir}" style="width:${(j ? w * rnd(0.65, 0.9) : w).toFixed(1)}px;animation-duration:${t.toFixed(1)}s;animation-delay:${(-((from + j * lag) % 1) * t).toFixed(1)}s">
            <img src="${clouds[c]}" alt="" style="opacity:${P.o};animation-delay:${(-i * 1.7).toFixed(1)}s"></span></span>`;
          out.push({ c: y + h / 2, f: P.f });
        }
        i++;
      };
      // One plane, strip under strip. A plane that holds back as we scroll
      // closes up its strips on the screen by (1 - f), so they are laid out
      // in screen space (s) and spread back out on the page.
      const strips = (k, from, to) => {
        const P = SKY_PLANES[k], g = 1 - P.f;
        let s = from * g;
        while (true) {
          const c = Math.floor(Math.random() * 3), w = rnd(...P.w) * u, h = w * CLOUD_RATIO[c];
          const y = (s + h / 2) / g - h / 2, m = reach(P.f, h);
          const lo = Math.max(from, m + 1.5 * u), hi = Math.min(to, k === "far" ? H - 1.5 * u : ground - m - 1.5 * u);
          if (y + h > hi) break;
          const low = y > ground - h;
          // only the far ones come two to a strip, the second smaller
          if (y >= lo && Math.random() >= P.skip) lane(k, y, w, c, k === "far" && Math.random() < 0.45 ? 2 : 1);
          // air before the next strip: more than the clouds' rise and fall;
          // the far ones close up over the ground
          s += h + rnd(...(low && P.ground ? P.ground : P.air)) * u;
        }
      };
      strips("far", 0, H);
      strips("mid", 0, ground);
      strips("giant", rnd(0, 30) * u, ground);
      // the near ones: two or three, far apart, anywhere above the ground
      {
        const P = SKY_PLANES.near, g = 1 + Math.abs(P.f), placed = [];
        for (let tries = 0; tries < 40 && placed.length < 3; tries++) {
          const c = Math.floor(Math.random() * 3), w = rnd(...P.w) * u, h = w * CLOUD_RATIO[c], m = reach(P.f, h);
          const y = rnd(m + 1.5 * u, ground - m - h - 1.5 * u);
          if (placed.every((p) => Math.abs(p - y) * g > 40 * u)) { placed.push(y); lane("near", y, w, c); }
        }
      }
      // a little plane half way between the last two segments, on its own
      // line left to right, faster than the clouds; out on the right, it
      // comes in again on the left
      if (plane && cards.length > 1) {
        const [a, b] = [cards[cards.length - 2][1], cards[cards.length - 1][0]];
        const h = Math.min(6.5 * u, (b - a) * 0.4), w = h * plane.ratio, t = (W + w) / (9 * u), y = (a + b - h) / 2;
        html += `<span class="pc-sky__lane pc-sky__lane--plane" style="top:${y.toFixed(1)}px;height:${h.toFixed(1)}px">
          <span class="pc-sky__plane" style="width:${w.toFixed(1)}px;animation-duration:${t.toFixed(1)}s;animation-delay:${(-Math.random() * t).toFixed(1)}s">
          <img src="${plane.src}" alt="${esc(plane.alt)}"></span></span>`;
        out.push({ c: y + h / 2, f: SKY_PLANES.plane.f });
      }
      layer.innerHTML = html;
      lanes = [...layer.children].map((e, k) => ({ e, ...out[k] }));
      depth();
    };
    // as we scroll, each plane holds back (or, the near one, runs ahead) by
    // its f, from where it would stand in the middle of the screen
    let ticking = false;
    const depth = () => {
      ticking = false;
      if (still) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -innerHeight || r.top > 2 * innerHeight) return;
      const mid = innerHeight / 2;
      for (const l of lanes) l.e.style.transform = `translate3d(0,${(-(r.top + l.c - mid) * l.f).toFixed(1)}px,0)`;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(depth); } }, { passive: true });
    let w0 = 0, h0 = 0, timer;
    new ResizeObserver(() => {
      if (el.clientWidth === w0 && el.clientHeight === h0) return;
      w0 = el.clientWidth; h0 = el.clientHeight;
      clearTimeout(timer); timer = setTimeout(lay, 150);
    }).observe(el);
  }

  // A field of grass under the sky, the pattern the
  // width of the page in the same scale as the ground above it. On it,
  // places kept for the work to come: see-through, so the grass shows
  // through them and round them. At the foot, a film, and over the grass
  // above it a shade we walk into.
  // ph: wide (one 16:9), halves (two tall cards side by side), quad (four, two by
  // two), phones (two phone screens), each place empty or with its picture
  // (src, or items for the sets); cut: a cut-out standing on the grass
  function grassRow(r) {
    // a place kept, or filled with its picture (src)
    const box = (m = {}, cls = "") => m.src
      ? `<figure class="pc-grass__ph pc-grass__ph--full${cls}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></figure>`
      : `<div class="pc-grass__ph${cls}"><span class="label">Coming soon</span></div>`;
    const ph = (m) => {
      const it = m.items || [];
      if (m.posm) return `<div class="pc-grass__posm" data-reveal><figure class="pc-grass__ph pc-grass__ph--full"><img src="${m.posm.shelf}" alt="${esc(m.posm.alt)}" loading="lazy"></figure><figure class="pc-grass__wobbler" style="background:${m.posm.bg}"><img src="${m.posm.wobbler}" alt="${esc(m.posm.wobblerAlt)}" loading="lazy"></figure></div>`;
      if (m.talk) return `<div class="pc-grass__cast" data-reveal><figure class="pc-grass__cut" style="width:${m.w}">${m.talk.map((t) => `<p class="pc-grass__bubble" style="left:${t.x}%">${esc(t.text)}</p>`).join("")}<img src="${m.cut}" alt="${esc(m.alt)}" style="aspect-ratio:${m.ratio}" loading="lazy"></figure></div>`;
      if (m.cut) return `<figure class="pc-grass__cut${m.apart ? " pc-grass__cut--apart" : ""}${m.stuck ? " pc-grass__cut--stuck" : ""}" style="width:${m.w}${m.stuck ? `;--x:${m.stuck.x};--rot:${m.stuck.rot}deg;--src:url(${m.cut})` : ""}" data-reveal><img src="${m.cut}" alt="${esc(m.alt)}" style="aspect-ratio:${m.ratio}" loading="lazy"></figure>`;
      if (m.ph === "halves") return `<div class="pc-grass__set pc-grass__set--halves" data-reveal>${box(it[0])}${box(it[1])}</div>`;
      if (m.ph === "quad") return `<div class="pc-grass__set pc-grass__set--quad" data-reveal>${[0, 1, 2, 3].map((i) => box(it[i])).join("")}</div>`;
      if (m.ph === "phones") return `<div class="pc-grass__set pc-grass__set--phones" data-reveal>${box(it[0], " pc-grass__ph--phone")}${box(it[1], " pc-grass__ph--phone")}</div>`;
      if (m.stickers) return `<div class="pc-grass__stickers" data-reveal>${m.stickers.map((t) => `<img src="${t.src}" alt="${esc(t.alt)}" loading="lazy">`).join("")}</div>`;
      // wide, in its own ratio if it has one; tall: as wide as the others
      const r = m.ratio ? ` style="--r:${m.ratio}"` : "";
      return `<div class="pc-grass__set pc-grass__set--wide${m.tall ? " pc-grass__set--tall" : ""}"${r} data-reveal>${box(m)}</div>`;
    };
    const v = r.video;
    return `<div class="pc-grass" style="background-color:${r.bg};background-image:url(${r.tile});--tile:${r.tileScale}">
      <div class="pc-grass__body">${r.items.map(ph).join("")}</div>
      ${v ? `<div class="pc-grass__shade" aria-hidden="true"></div>` : ""}
      ${v ? `<video class="pc-grass__film${v.flip ? " is-flipped" : ""}" src="${v.src}" autoplay muted loop playsinline aria-label="${esc(v.alt)}"></video>` : ""}
    </div>`;
  }
  // one hero a slide; the arrows go round (after the last comes the first)
  function heroSlider(el) {
    const track = el.querySelector(".pc-heroes__track"), slides = [...track.children];
    const count = el.querySelector(".pc-heroes__count span");
    let i = 0;
    const go = (d) => {
      i = (i + d + slides.length) % slides.length;
      track.style.transform = `translateX(${-100 * i}%)`;
      slides.forEach((s, k) => s.setAttribute("aria-hidden", k === i ? "false" : "true"));
      count.textContent = String(i + 1).padStart(2, "0");
    };
    el.querySelector(".pc-heroes__nav--prev").addEventListener("click", () => go(-1));
    el.querySelector(".pc-heroes__nav--next").addEventListener("click", () => go(1));
  }

  function isDark(hex) {
    const n = parseInt(hex.slice(1), 16);
    return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 140;
  }

  /* ---------------------------------------------------------- ACCOLADES */
  // Set like the Work page: the title centred and huge in Anton, then the
  // list in the body font (Anton only for the years), the year shown once.
  // Hover: the row turns pink.
  function renderAccolades() {
    const A = S.accolades;
    const titleFor = (slug) => (S.projects.find((p) => p.slug === slug) || {}).title;
    let lastYear = null;
    const rows = A.map((a, i) => {
      const year = a.year || "—", first = year !== lastYear;
      lastYear = year;
      const credit = a.project && titleFor(a.project) ? `<a href="${projectUrl(a.project)}">${esc(a.credit)} <b aria-hidden="true">→</b></a>` : esc(a.credit || "—");
      return `<tr class="${first ? "is-first" : ""}" style="--i:${i}">
        <td class="acc__year">${first ? esc(year) : `<span class="sr-only">${esc(year)}</span>`}</td>
        <td class="acc__show">${esc(a.show)}</td>
        <td class="acc__cat">${esc(a.category)}${a.result ? ` <em class="${/shortlist|finalist/i.test(a.result) ? "" : "is-win"}${a.category ? "" : " is-solo"}">${esc(a.result)}</em>` : ""}</td>
        <td class="acc__credit">${credit}</td>
      </tr>`;
    }).join("");
    $("#app").innerHTML = `
      ${nav("light")}
      <main class="acc">
        <header class="wk-head">
          <h1 class="wk-head__title acc__title">accolades</h1>
        </header>
        <table class="acc__table" id="acc-table">
          <caption class="sr-only">All awards and recognitions</caption>
          <thead><tr><th scope="col">Year</th><th scope="col">Show</th><th scope="col">Category</th><th scope="col">Project</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </main>
      <div class="strip"><div class="wrap label"><span>Next one could be yours.</span><a href="contact.html">Let’s talk →</a></div></div>`;

    const table = $("#acc-table");
    onVisible(table, () => table.classList.add("is-in"));
    // as wide as the ACCOLADES title (never narrower than 900px or than the screen allows)
    const title = $(".acc__title");
    const fit = () => { table.style.width = `min(100% - 2 * var(--pad), ${Math.max(900, Math.round(title.getBoundingClientRect().width))}px)`; };
    fit();
    addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(fit);
  }

  /* ------------------------------------------------------------ CONTACT */
  function renderContact() {
    const c = S.contact, p = S.person;
    const link = (label, href, ext) =>
      `<a class="wk-small" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    const [w1, ...rest] = c.word.split(" ");
    $("#app").innerHTML = `
      <header class="c-hero">
        ${nav("light")}
        <div class="c-hero__head">
          <p class="wk-small c-hero__before">${esc(c.before)}</p>
          <div class="c-hero__stage">
            <h1 class="wk-head__title c-hero__title"><span>${esc(w1)}</span><span>${esc(rest.join(" "))}</span></h1>
            <a class="c-hero__disc" href="mailto:${p.email}"><span>${esc(c.disc)}</span></a>
          </div>
        </div>
        <nav class="c-hero__links" aria-label="Contact">
          ${link("Email", `mailto:${p.email}`)}
          ${link("Phone", "phone.html")}
          ${link("Instagram", p.instagram.url, true)}
          ${link("LinkedIn", p.linkedin.url, true)}
        </nav>
      </header>
      ${footer()}`;
    contactDisc($(".c-hero"));
  }
  // the disc over the title leans after the mouse, a little, and settles
  // back in the middle when the mouse leaves
  function contactDisc(hero) {
    const disc = hero.querySelector(".c-hero__disc");
    if (!disc || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const step = () => {
      x += (tx - x) * .12; y += (ty - y) * .12;
      disc.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(step) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(step); };
    hero.addEventListener("mousemove", (e) => {
      const b = disc.getBoundingClientRect(), cx = b.left + b.width / 2 - x, cy = b.top + b.height / 2 - y;
      tx = (e.clientX - cx) * .22; ty = (e.clientY - cy) * .22; go();
    });
    hero.addEventListener("mouseleave", () => { tx = ty = 0; go(); });
  }

  /* -------------------------------------------------------------- PHONE */
  // A clean white room, a studio cove with no edges. Round us, at three
  // depths, the album drifts by on its own: flat photographs, always
  // square to us, the near ones bigger and quicker, the far ones small,
  // slow and paler in the white. Nobody steers it; the only clicks here
  // are the menu and the links. In the middle a search pill types hello?.
  function renderPhone() {
    const c = S.phone, p = S.person;
    $("#app").innerHTML = `
      <div class="ph-space" aria-hidden="true"><div class="ph-world"></div></div>
      ${nav()}
      <div class="ph-search" aria-hidden="true"><span class="ph-search__glow"></span><span class="ph-search__pill">${SEARCH}<span class="ph-search__q"></span><i></i></span></div>
      <h1 class="sr-only">${esc(c.before)}</h1>
      <ul class="sr-only">${c.items.map((m) => `<li>${esc(m.alt)}</li>`).join("")}</ul>
      <p class="ph-foot wk-small"><a href="tel:${p.phoneHref}">${esc(p.phone)}</a><a href="contact.html">← Contact</a></p>`;
    phoneType($(".ph-search__q"), c.before);
    phoneSpace($(".ph-world"), c.items);
  }
  const SEARCH = `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;
  // the pill types its word, waits, wipes it and types it again
  function phoneType(el, word) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = word; return; }
    let n = 0, dir = 1;
    const step = () => {
      n += dir; el.textContent = word.slice(0, n);
      let wait = dir > 0 ? 130 + Math.random() * 90 : 45;
      if (n === word.length) { dir = -1; wait = 4200; }
      if (n === 0) { dir = 1; wait = 900; }
      setTimeout(step, wait);
    };
    setTimeout(step, 700);
  }
  function phoneSpace(world, items) {
    // the eye at 0, a pivot D in front of it; the photos ride a ring of
    // radius r round the pivot, so the near ones pass quicker. Each frame
    // every photo is placed and scaled flat, never tilted.
    const P = 1000, D = 900;
    const layers = [
      { r: 4200, n: 46, a: 74, fade: .55 },    // far: small, many, pale
      { r: 2500, n: 28, a: 118, fade: .82 },   // middle
      { r: 1700, n: 15, a: 160, fade: 1 }      // near: bigger, few
    ];
    const many = items.filter((m) => !m.once), once = items.filter((m) => m.once);
    const cards = [];
    let k = 0;
    const add = (m, L, li, lon) => {
      const dist = D + L.r;
      let ys = -.33 + Math.random() * .73;
      if (li > 0 && Math.abs(ys) < .1) ys = Math.sign(ys || 1) * (.1 + Math.random() * .1);
      const [w, h] = String(m.ratio || "4/3").split("/").map(Number);
      const sz = L.a * (.8 + Math.random() * .45) * dist / P, tall = h > w;
      const el = document.createElement("div");
      el.className = "ph-card";
      el.style.width = `${(tall ? sz * w / h : sz).toFixed(0)}px`;
      el.style.height = `${(tall ? sz : sz * h / w).toFixed(0)}px`;
      el.innerHTML = `<img src="${m.src}" alt="" draggable="false">${m.tag && li > 0 && Math.random() < .3
        ? `<span class="ph-card__tag" style="font-size:${(13 * dist / P).toFixed(0)}px">${SEARCH}${esc(m.tag)}</span>` : ""}`;
      world.appendChild(el);
      cards.push({ el, r: L.r, lon: lon * Math.PI / 180, y: ys * 965 * dist / P, fade: L.fade, w: parseFloat(el.style.width) });
    };
    layers.forEach((L, li) => {
      for (let q = 0; q < L.n; q++, k++) add(many[k % many.length], L, li, (q + .15 + Math.random() * .7) * 360 / L.n);
    });
    // the ones shown once ride the middle ring, spread round it
    once.forEach((m, i) => add(m, layers[1], 1, 200 + i * 360 / once.length + 20));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let yaw = 0, last = performance.now();
    const frame = (now) => {
      if (!still) yaw += Math.min(64, now - last) * .00004;     // about 2.3° a second
      last = now;
      const sw = innerWidth / 2, sh = innerHeight / 965;
      for (const c of cards) {
        const t = c.lon + yaw, Z = D + c.r * Math.cos(t), X = c.r * Math.sin(t);
        const s = P / Z, x = X * s;
        if (Z < 400 || Math.abs(x) - c.w * s / 2 > sw + 40) { c.el.style.visibility = "hidden"; continue; }
        c.el.style.visibility = "";
        c.el.style.transform = `translate3d(${x.toFixed(1)}px, ${(c.y * s * sh).toFixed(1)}px, 0) scale(${(s * sh).toFixed(4)}) translate(-50%, -50%)`;
        c.el.style.zIndex = String(Math.round(20000 - Z));
        // the ones swinging close at the sides melt into the white
        c.el.style.opacity = (c.fade * Math.max(0, Math.min(1, (Z - 900) / 700))).toFixed(2);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // the flow block is as tall as its photos' journey; while it scrolls by,
  // its stage sticks to the screen and the photos move up a screen's
  // worth for every screen scrolled, the first in the middle at the start,
  // the last in the middle at the end
  // clips that play as one: all start when the row comes into view, all
  // start over when the longest is done, all stop when it leaves
  function syncSets(el) {
    const vs = [...el.querySelectorAll("video")];
    if (!vs.length) return;
    let on = false, done = 0;
    const go = () => { done = 0; vs.forEach((v) => { v.currentTime = 0; v.play().catch(() => {}); }); };
    vs.forEach((v) => v.addEventListener("ended", () => { if (++done >= vs.length && on) go(); }));
    if (reduced) { vs.forEach((v) => { v.currentTime = 6; }); return; }
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; go(); }
      else if (!e.isIntersecting && on) { on = false; vs.forEach((v) => v.pause()); }
    }, { threshold: .35 }).observe(el);
  }

  // four screens of social posts, for ever: the frames of one are pulled off
  // to the left, each a beat after the one before it, and the frames of the
  // next follow them in the same way, so the two read as one train. Once in,
  // they keep creeping slowly toward the left edge, and the words of each
  // post are typed out as soon as it has come to rest
  function social(el) {
    fetch(el.dataset.src).then((r) => r.text()).then((svg) => {
      el.innerHTML = svg;
      // every frame is lifted out of the drawing into a small picture of its
      // own, moved as a layer of its own (translate3d): the strip then slides
      // without the browser drawing the whole collage over again each frame
      const svg0 = el.querySelector("svg");
      const stage = document.createElement("div"), tiles = document.createElement("div"), over = document.createElement("div");
      stage.className = "pc-social__stage"; tiles.className = "pc-social__tiles"; over.className = "pc-social__over";
      stage.setAttribute("role", "img"); stage.setAttribute("aria-label", svg0.getAttribute("aria-label") || "");
      svg0.before(stage); stage.append(tiles, over);
      const U = (v) => `${(v / 2072 * 100).toFixed(4)}cqw`;
      const scrs = [...svg0.querySelectorAll(".sg-scr")];
      // the frames given a picture or a film, laid over their frame: a
      // picture fills its frame (pad 0) or stands clear of the red line by
      // pad (in the drawing's units); the corner marks that stood for it go,
      // unless marks is set: then it sits inside them
      JSON.parse(el.dataset.fill || "[]").forEach((m) => {
        const f = scrs[m.s] && scrs[m.s].querySelectorAll(".sg-fr")[m.f];
        if (!f) return;
        const r = f.querySelector("rect"), w = +r.getAttribute("width"), h = +r.getAttribute("height"), rx = +r.getAttribute("rx");
        const marks = [...f.querySelectorAll(":scope > path")];
        const pad = m.pad ?? 0;
        let box = [2 + pad, 2 + pad, w - 2 - 2 * pad, h - 2 - 2 * pad], rad = Math.max(12, rx - pad * .6);
        if (m.marks && marks.length) {
          const pts = marks.map((pa) => pa.getAttribute("transform").match(/translate\(([-\d.]+) ([-\d.]+)/).slice(1).map(Number));
          const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
          // marks on one side only: the other side mirrors them
          if (Math.min(...xs) === Math.max(...xs)) xs.push(w + 2 - xs[0]);
          if (Math.min(...ys) === Math.max(...ys)) ys.push(h + 2 - ys[0]);
          box = [Math.min(...xs) + pad, Math.min(...ys) + pad, Math.max(...xs) - Math.min(...xs) - 2 * pad, Math.max(...ys) - Math.min(...ys) - 2 * pad];
          rad = 6;
        } else marks.forEach((pa) => pa.remove());
        const pic = m.video ? document.createElement("video") : document.createElement("img");
        if (m.video) { pic.src = m.video; if (m.poster) pic.poster = m.poster; pic.muted = true; pic.playsInline = true; pic.preload = "auto"; }
        else { pic.src = m.src; pic.alt = m.alt || ""; }
        Object.assign(pic.style, { width: U(box[2]), height: U(box[3]), borderRadius: U(rad), objectPosition: m.pos || "", objectFit: m.fit || "" });
        over.append(pic);
        f._pic = { pic, x: box[0], y: box[1] };
      });
      scrs.forEach((g) => g.querySelectorAll(".sg-fr").forEach((f) => {
        f._scr = g;
        const r = f.querySelector("rect"), w = +r.getAttribute("width") + 2, h = +r.getAttribute("height") + 2;
        const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        t.setAttribute("viewBox", `0 0 ${w} ${h}`); t.setAttribute("class", "sg-tile"); t.setAttribute("fill", svg0.getAttribute("fill") || "white");
        Object.assign(t.style, { width: U(w), height: U(h) });
        f.removeAttribute("transform"); t.append(f); tiles.append(t);
        f._tile = t;
      }));
      // the typing speed (seconds a letter); an emoji takes a little longer
      const R = .024, RE = .05;
      const tx = (g) => +g.getAttribute("transform").match(/translate\(([-\d.]+)/)[1];
      const scr = scrs.map((g) => ({ g, fr: [...el.querySelectorAll(`.sg-tile > .sg-fr`)].filter((f) => f._scr === g).map((f) => {
        const o = { f, tile: f._tile, pic: f._pic, x: +f.dataset.x, y: +f.dataset.y, c: +f.dataset.x + (+f.querySelector("rect").getAttribute("width") + 2) / 2, arr: 0, plan: [], like: [...f.querySelectorAll(".sg-like")], likeAt: 0 };
        // what is typed when: the user name stands from the start, and so do
        // the emoji of a comment that is only emoji; a comment's words come a
        // letter at a time and its emoji one by one after them; the like
        // heart in the corner last
        const emo = [...f.querySelectorAll(".sg-e")];
        let at = .1;
        [...f.querySelectorAll(".sg-t")].forEach((t, li) => {
          const mine = emo.filter((e) => +e.dataset.l === li).sort((p, q) => tx(p) - tx(q));
          if (t.classList.contains("sg-n")) { o.plan.push({ t, at: -1 }); mine.forEach((e) => o.plan.push({ e, at: -1 })); return; }
          o.plan.push({ t, at }); at += t.dataset.t.length * R;
          mine.forEach((e) => { at += RE; o.plan.push({ e, at }); });
          at += .06;
        });
        o.likeAt = at + .2;
        return o;
      }) }));
      // the four screens are one strip, the same width each (P: 1812 of
      // frames and a gap that keeps the next one just out of sight while
      // this one rests), going round for ever. Each cycle the strip is pulled
      // one screen to the left and comes to a full rest. As in the reference
      // film the pull runs as a wave across the strip, from the top down
      // (SPAN: the delay from the top edge to the bottom), but a frame never
      // starts before one beside it on its left (it follows a hair after,
      // LAG), so none can run into another
      const P = 1992, TC = 7.2, SPAN = .26, LAG = .03;
      // the pull, measured off the reference film: a slow gathering, a hard
      // pull through the middle, then a long glide to rest, no recoil
      const T = 3.5, LUT = [0,.0032,.009,.0179,.0306,.0484,.0731,.1069,.1545,.2245,.3249,.4406,.5397,.6166,.6765,.7249,.7644,.7975,.8258,.8502,.8712,.8893,.9051,.9189,.9311,.9417,.9514,.9597,.9668,.9731,.9784,.983,.987,.9902,.9929,.9952,.9971,.9984,.9993,.9998,1];
      const curve = (u) => { const q = Math.min(1, Math.max(0, u / T)) * 40, k = Math.min(39, Math.floor(q)); return LUT[k] + (LUT[k + 1] - LUT[k]) * (q - k); };
      scr.forEach((sc) => {
        sc.fr.sort((p, q) => p.x - q.x || p.y - q.y);
        sc.fr.forEach((o) => { const r = o.f.querySelector("rect"); o.w = +r.getAttribute("width") + 2; o.h = +r.getAttribute("height") + 2; });
      });
      const clear = (s) => s.fr.forEach((o) => {
        o.typeAt = -1;
        o.plan.forEach((p) => { if (p.t) p.t.textContent = p.at < 0 ? p.t.dataset.t : ""; else p.e.classList.toggle("is-on", p.at < 0); });
        o.like.forEach((e) => e.classList.remove("is-on"));
      });
      const full = (s) => s.fr.forEach((o) => {
        o.plan.forEach((p) => { if (p.t) p.t.textContent = p.t.dataset.t; else p.e.classList.add("is-on"); });
        o.like.forEach((e) => e.classList.add("is-on"));
      });
      const place = (o, dx) => {
        const x = o.x + dx;
        if (x === o.lx) return;
        o.lx = x;
        o.tile.style.transform = `translate3d(${U(x + 114)}, ${U(o.y)}, 0)`;
        if (o.pic) o.pic.pic.style.transform = `translate3d(${U(x + o.pic.x + 114)}, ${U(o.y + o.pic.y)}, 0)`;
      };
      const type = (o, u) => {
        o.plan.forEach((p) => {
          if (p.at < 0) return;
          if (p.t) {
            const n = Math.max(0, Math.min(p.t.dataset.t.length, Math.floor((u - p.at) / R)));
            if (p.t.textContent.length !== n) p.t.textContent = p.t.dataset.t.slice(0, n);
          } else p.e.classList.toggle("is-on", u >= p.at);
        });
        o.like.forEach((e) => e.classList.toggle("is-on", u >= o.likeAt));
      };
      // one screen fills the picture (its size is set in CSS: as wide as the
      // page allows and no taller than the screen); frames fade out at its
      // edges as they go
      svg0.remove();
      scr.forEach(clear);
      // the films of a screen start from their beginning each time it comes
      // in, so it is always the same part seen, and stop once it has gone
      scr.forEach((sc) => { sc.vids = sc.fr.filter((o) => o.pic && o.pic.pic.tagName === "VIDEO").map((o) => o.pic.pic); });
      // A film is wound back to its start a whole cycle ahead, while its
      // screen is still out of sight, so that when it comes to rest it only
      // has to start
      const ready = (sc) => sc.vids.forEach((v) => { v.pause(); if (v.currentTime) v.currentTime = 0; });
      const start = (sc) => sc.vids.forEach((v) => { const p = v.play(); if (p) p.catch(() => {}); });
      const stop = (sc) => sc.vids.forEach((v) => v.pause());
      // and the pictures are decoded up front, not when they first come in
      over.querySelectorAll("img").forEach((i) => i.decode && i.decode().catch(() => {}));
      const N = scr.length;
      if (reduced) {
        let i = 0;
        const step = () => { scr.forEach((s, k) => s.fr.forEach((o) => { o.tile.style.display = k === i ? "" : "none"; if (o.pic) o.pic.pic.style.display = k === i ? "" : "none"; })); full(scr[i]); scr[i].fr.forEach((o) => place(o, 0)); i = (i + 1) % N; };
        step(); setInterval(step, 8000);
        return;
      }
      // where each screen sits this cycle: -1 just gone, 0 leaving, 1 coming,
      // 2 next after; the first screen starts already in, being typed
      let cur = N - 1, clock = 0, last = performance.now(), t0 = -(T + 1.5);
      const wave = () => {
        const all = [];
        for (let r = -1; r <= 2; r++) scr[(cur + r + N) % N].fr.forEach((o) => { o.r = r; o.gx = o.x + r * P; all.push(o); });
        all.sort((p, q) => p.gx - q.gx);
        all.forEach((o, i) => {
          o.d = (o.y + o.h / 2) / 940 * SPAN;
          for (let j = 0; j < i; j++) {
            const l = all[j];
            if (l.gx + l.w <= o.gx + 1 && l.y < o.y + o.h && o.y < l.y + l.h) o.d = Math.max(o.d, l.d + LAG);
          }
        });
      };
      wave();
      start(scr[(cur + 1) % N]); ready(scr[(cur + 2) % N]); ready(scr[cur]);
      let gone = false, cued = false;
      const tick = (now) => {
        clock += Math.min(.1, (now - last) / 1000); last = now;
        let t = clock - t0;
        if (t >= TC) { t0 += TC; t -= TC; cur = (cur + 1) % N; clear(scr[(cur + 2) % N]); wave(); gone = cued = false; }
        // Films play all the way through their screen's pull in, its rest
        // and its pull out; but every start, stop and winding back is done
        // while the strip stands still, never in a pull: those were what
        // held the pull up. A screen's films start just before it is pulled
        // in, and stop and wind back once it has gone
        if (!gone && t > T + .2) { gone = true; ready(scr[cur]); }
        if (!cued && t > TC - .25) { cued = true; start(scr[(cur + 2) % N]); }
        for (let r = -1; r <= 2; r++) {
          scr[(cur + r + N) % N].fr.forEach((o) => {
            place(o, r * P - P * curve(t - o.d));
            if (r === 1) {
              if (o.typeAt < 0 && t - o.d > T * .6) o.typeAt = clock;
              if (o.typeAt >= 0) type(o, clock - o.typeAt);
            }
          });
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // a deck of cards, as in the reference film: the card in front, the next
  // three peeking out above it, each a step smaller and darker, the two just
  // shown peeking out below. Every beat the front card drops down behind and
  // the next one snaps forward over it; the card at the very bottom fades
  // away and comes round to the top of the deck unseen
  function deck(el) {
    const cards = [...el.querySelectorAll(".pc-deck__card")], N = cards.length, BEAT = 1100;
    let cur = 0;
    const set = (first) => cards.forEach((c, i) => {
      let p = (i - cur + N) % N;
      if (p >= N - 3) p -= N;
      const was = +(c.dataset.p ?? p);
      const q = Math.max(-3, Math.min(4, p)), a = Math.abs(q), k = 1 - .075 * a;
      const ty = q >= 0 ? -q * 7 - (1 - k) * 50 : a * 7 + (1 - k) * 50;
      c.style.transition = first || p > was ? "none" : "";
      c.style.transform = `translateY(${ty.toFixed(2)}%) scale(${k.toFixed(3)})`;
      c.style.setProperty("--shade", Math.min(.8, a * .24).toFixed(2));
      c.style.opacity = q === 4 || q === -3 ? 0 : 1;
      c.style.zIndex = p === 0 ? 20 : 10 - a;
      c.dataset.p = p;
    });
    set(true);
    if (reduced) return;
    setInterval(() => { cur = (cur + 1) % N; set(false); }, BEAT);
  }

  function flow(el) {
    const pics = [...el.querySelectorAll(".pc-flow__pic")];
    const through = el.classList.contains("pc-flow--through");
    // one picture after another around the middle of the screen, a little
    // to the left or right of it as each says (x, in vw); each a clear
    // gap below the last, and never more than two on screen
    let top = [], run = 0;
    // through: the first starts just under the bottom edge, the last ends
    // just over the top
    const lead = () => through ? innerHeight : 0;
    const size = () => {
      const H = innerHeight, gap = H * .07;
      const hs = pics.map((p) => p.offsetHeight);
      top = [];
      hs.forEach((h, i) => {
        let t = 0;
        if (i > 0) t = top[i - 1] + hs[i - 1] + gap + H * +pics[i].dataset.g;
        // the one two back must be off screen before this one comes on
        if (i > 1 && !("near" in pics[i].dataset)) t = Math.max(t, top[i - 2] + hs[i - 2] + H);
        top.push(t);
      });
      const end = top[top.length - 1] + hs[hs.length - 1];
      // through: a little past the top edge, so the last is surely gone
      run = through ? end + H * 1.06 : end - H;
      // through: the screen stays held a moment after the last has gone
      el.style.height = `${H + Math.max(0, run) + (through ? H * .3 : 0)}px`;
    };
    const place = () => {
      const b = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, -b.top / run));
      pics.forEach((pic, i) => {
        const y = lead() + top[i] - t * run;
        pic.style.transform = `translate3d(calc(-50% + var(--vw, 1vw) * var(--x)), ${y.toFixed(1)}px, 0)`;
      });
    };
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", () => { size(); place(); });
    // measure again whenever a picture changes size (fonts, the scrollbar,
    // the frame settling), so the run always takes the last one off screen
    if ("ResizeObserver" in window) { let q = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(q); q = requestAnimationFrame(() => { size(); place(); }); }); pics.forEach((pic) => ro.observe(pic)); }
    addEventListener("load", () => { size(); place(); });
    size(); place();
  }

  // the case video's dark red smoke behind the page: the clip itself,
  // laid down the whole length of the page in copies, every other one
  // mirrored so they meet without a seam. The layer is part of the page
  // (not pinned to the screen), so it scrolls with it while the smoke keeps
  // flowing. It never meets a black edge in a straight line: it is clear
  // where the page says (before `from`, over the `not` blocks, and from
  // `to` on), and
  // thins to black well before each of those. Black at the sides too.
  // Sizes go by the page's width only, so it holds in any frame.
  function aura(o) {
    const layer = document.createElement("div");
    layer.className = "pc-aura"; layer.setAttribute("aria-hidden", "true");
    const v = document.createElement("video");
    Object.assign(v, { src: o.video, muted: true, loop: true, playsInline: true, autoplay: !reduced, preload: "auto" });
    v.className = "pc-aura__src";
    document.body.append(layer, v);
    let tiles = [], shown = new Set(), sig = "";
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) shown.add(e.target); else shown.delete(e.target);
    }), { rootMargin: "200px 0px" }) : null;
    const lay = () => {
      const W = document.documentElement.clientWidth, page = document.documentElement.scrollHeight;
      const th = Math.round(W * 9 / 16 * 1.25), F = Math.round(W * .42);
      const zs = [];
      const f = o.from && document.querySelector(o.from);
      if (f) zs.push([-F, f.getBoundingClientRect().top + scrollY - W * .12]);
      document.querySelectorAll(o.not || "x").forEach((e) => { const r = e.getBoundingClientRect(); zs.push([r.top + scrollY, r.bottom + scrollY]); });
      // and clear from `to` to the end of the page
      const end = o.to && document.querySelector(o.to);
      if (end) zs.push([end.getBoundingClientRect().top + scrollY, page + F]);
      const key = [W, page, ...zs.flat().map(Math.round)].join();
      if (key === sig) return; sig = key;
      layer.style.height = `${page}px`;
      // the copies of the clip, down the page
      const n = Math.ceil(page / th) + 1;
      while (tiles.length < n) { const c = document.createElement("canvas"); c.width = 640; tiles.push(c); layer.appendChild(c); io && io.observe(c); }
      tiles.forEach((c, i) => {
        c.hidden = i >= n; c.height = Math.round(640 * th / W);
        Object.assign(c.style, { top: `${i * th}px`, height: `${th}px`, transform: i % 2 ? "scaleY(-1)" : "" });
      });
      // black over the clear parts, thinning out over F on each side
      layer.querySelectorAll(".pc-aura__veil").forEach((d) => d.remove());
      zs.forEach(([t, u]) => {
        const d = document.createElement("i"); d.className = "pc-aura__veil";
        Object.assign(d.style, { top: `${t - F}px`, height: `${u - t + 2 * F}px`,
          background: `linear-gradient(transparent, #000 ${F}px, #000 calc(100% - ${F}px), transparent)` });
        layer.appendChild(d);
      });
    };
    const draw = (c) => {
      const cx = c.getContext("2d"), vw = v.videoWidth || 16, vh = v.videoHeight || 9;
      // cover: the clip fills the copy, cropped at the sides if need be
      const r = Math.max(c.width / vw, c.height / vh), w = vw * r, h = vh * r;
      cx.drawImage(v, (c.width - w) / 2, (c.height - h) / 2, w, h);
    };
    lay();
    addEventListener("resize", lay);
    addEventListener("load", lay);
    if ("ResizeObserver" in window) new ResizeObserver(lay).observe(document.body);
    if (reduced) { v.addEventListener("loadeddata", () => tiles.forEach(draw)); return; }
    v.play().catch(() => {});
    // the copies are drawn once per new frame of the clip, not on every
    // refresh of the screen (two to five times as often), which spares the
    // rest of the page, its moving parts above all
    const paint = () => { if (!document.hidden && v.readyState >= 2) (io ? shown : tiles).forEach(draw); };
    if ("requestVideoFrameCallback" in v) {
      const each = () => { paint(); v.requestVideoFrameCallback(each); };
      v.requestVideoFrameCallback(each);
      if (io) new IntersectionObserver(() => paint()).observe(layer);
    } else {
      let lt = -1;
      const loop = () => { if (v.currentTime !== lt) { lt = v.currentTime; paint(); } requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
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

  // once the page is up, every picture further down is fetched at once,
  // not when it is scrolled to, so nothing pops in on a quick scroll
  addEventListener("load", () => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = "eager"; }));

  function initReveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    // half a screen ahead, so a part has come in before it is scrolled to
    }, { threshold: 0, rootMargin: "0px 0px 50% 0px" });
    els.forEach((e) => io.observe(e));
  }

  // The nav stays fixed at the top. Over the home intro it stays as it is
  // (clear, always there). Past it, or on any other page once scrolled, it
  // gets a black bar; it slides away while scrolling down and comes back on
  // any scroll up, so it is never in the way and always one flick away.
  function initNav() {
    const bar = $(".nav");
    if (!bar) return;
    const track = $("#intro-track");
    const calm = () => (track && !track.classList.contains("is-static") ? track.offsetTop + track.offsetHeight - innerHeight : 0);
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY, from = calm();
      bar.classList.toggle("is-solid", y > from + 40);
      if (y <= from + 200 || y < last - 4) bar.classList.remove("is-hidden");
      else if (y > last + 4) bar.classList.add("is-hidden");
      if (Math.abs(y - last) > 4) last = y;
    };
    addEventListener("scroll", update, { passive: true });
    bar.addEventListener("focusin", () => bar.classList.remove("is-hidden"));
    update();
  }

  const pages = { home: renderHome, work: renderWork, project: renderProject, accolades: renderAccolades, contact: renderContact, phone: renderPhone };
  (pages[document.body.dataset.page] || renderHome)();
  initNav();
  initReveal();
})();
