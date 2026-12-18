# Vlajko — portfolio website

A static site: plain HTML, CSS and JavaScript, no build step.

## Run it
Double-click `index.html`, or upload the whole folder to any static host
(Netlify, Vercel, GitHub Pages, cPanel…).

## Edit content
**All texts live in `js/data.js`**: home copy, timeline, contact details,
the 15 work cards, project cases and the accolades list.

- **Add a project case:** fill `text`, `contribution` and `media` for that
  project (see `stay-clean` as the example). Its awards show up on its page
  automatically from the accolades list.
- **Card images:** set `cover` (front) and optionally `back` (shown on the
  hover flip). Put images in `assets/img/`.
- **Case video:** set `video.embed` to a YouTube/Vimeo embed URL.
- **Card size:** `size` is `big` / `mid` / `small` (green / yellow / plain in the brief).
- **Card shape:** `rect`, `arch`, `archDown`, `circle`, `pill`.

## Still to fill in (marked TODO in data.js)
- LinkedIn profile URL
- Year for the Young Lions Competition win
- Case texts, images and videos for the 14 projects other than Stay Clean

## Fonts
Headlines use **Bagor Expanded**. The `@font-face` rule is already at the top
of `css/style.css`; it only needs the font files. Put them in the `fonts/`
folder with these names:

- `fonts/BagorExpanded-Bold.woff2` (preferred)
- `fonts/BagorExpanded-Bold.ttf` (also works on its own)

Until the files are there, the site uses an installed copy of Bagor if the
visitor has one, and otherwise falls back to Unbounded from Google Fonts.

## Pages
`index.html` (home with intro), `work.html`, `project.html?p=<slug>`,
`accolades.html`, `contact.html`.

## Intro
The home page opens with a loader: WLAJKOLIJA turns in as if on a drum,
turns away the same way, and WL turns in as the logo, top left. Then HELLO
fades in. From there it is driven by scrolling:
the hello panel splits open along a straight line, and the portrait pulls
back from the eye while the hero text settles into place. Scrolling back up
plays it in reverse. Clicking skips the loader, or after it, skips to the hero.

- The halves hold together like magnets: the first stretch of scrolling
  barely parts them, then they break free. On the way back, however hard the
  scroll, the last stretch glides shut on its own, slowly, and lands with no
  speed left, so the edges meet without a knock.
  Tune it with `MAGNET` in `runIntro()` in `js/main.js`; how heavy the page
  feels overall is `SPRING.stiffness` (lower is heavier).
- **The edge holds:** a scroll that reaches the finished hero, going down,
  or comes back up to it, stops there however hard it was. Only a fresh
  scroll after a short pause goes past (`EDGE.pause` in `runIntro()`).
- **Loader timings:** `LOADER` in `runIntro()` (milliseconds).
- **Where the photo starts:** `EYE` in `runIntro()`.
- Once a visitor has scrolled through it, coming back to the home page by a
  link (for example the logo) shows the hero straight away. A reload shows
  the intro again.
- It is switched off for visitors who prefer reduced motion.
- **How much scrolling it takes:** the `height` of `.intro-track` in
  `css/style.css`. **When each step happens:** `STEPS` in `runIntro()`.
- The big condensed type (loader, logo, HELLO, VLAJKO and the small caps
  lines) is **Anton** from Google Fonts (`--f-cond` in `css/style.css`).

## Deploy (GitHub Pages)
The repo is <https://github.com/nirtusbro/wlajko>; this folder is its root.

1. Push `main` to GitHub.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from
   a branch**, branch `main`, folder `/ (root)`, then **Save**. This is a
   one-time step.
3. The site is live a minute later at <https://nirtusbro.github.io/wlajko/>.
   Every later push to `main` redeploys it.

All links in the site are relative, so it works under the `/wlajko/` path
without changes. The empty `.nojekyll` file tells Pages to serve the files
as they are. File names are case-sensitive on Pages (unlike Windows), so an
image must be referenced with the exact name it has in `assets/img/`.

**Share previews:** the `og:image` tag in each `.html` file must be a full
URL, so it points at `https://nirtusbro.github.io/wlajko/…`. If the site
moves to a custom domain, update that URL in all five pages.
