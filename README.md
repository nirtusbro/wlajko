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
  under Accolades automatically from the accolades list. The case page:
  `hero` image with the title on it (no `hero` = the project's colours),
  the story under "About project" (`text`), then `media` as rows
  like the Work page (`full`, `pair`, `trio` at one `ratio`; `panel` for
  small posts on a grey panel; `split` for 2/3 + 1/3 side by side; `web` for the site's screens (two, then three); `kvs` for two key visuals and a wide one under them on one screen; `ooh`
  for two pictures stacked left and a tall one right, the width of the screen;
  `screen` for one picture on a dark band the size of the screen; `video` places the case video; `break` adds
  a little space), and `punchline` at the bottom, set like the text. A row can take `band` (a colour
  behind it, the width of the screen), `wide: true` (almost edge to edge),
  `closing: true` (the punchline, in caps, inside that band) and `even: true`
  (the same narrow frame of colour on every side).
- **Work page:** projects show as a tight mosaic. The rows are listed in
  `work.layout` in `data.js`, top to bottom, by slug: `big` (two tall
  tiles), `full` (one wide), `pair` (two, a little lower), `split` (wide +
  narrow), `row` (small tiles side by side). Add ` small` to a kind
  (e.g. `"pair small"`) for a lower row of the same shape, ` tall` for
  portrait tiles (`"row tall"`, as on home). Move a slug to change its
  place and size; a project left out is added at the end in pairs.
- **Tile images:** set `cover` to an image in `assets/img/`. Without one the
  tile shows the project's line on its `bg` / `fg` colours. Inside each
  tile, bottom left: client • project. On hover the tile zooms, the others
  dim and a lime "View case" disc follows the mouse.
- **Case video:** set `video.embed` to a YouTube/Vimeo embed URL.
- **Experience (home):** the timeline is `timeline` in `data.js`, newest
  first; the page shows it oldest on the left. Each step is as wide as it
  lasted (at least 10% of the line), the current one runs to the edge.
  Each step can get a `photo`; until then an empty striped frame keeps its
  place (`home.experience.photoSlots: false` hides the empty frames). Frame
  sizes and heights are `FRAMES` in `js/main.js`.
- **Home work section:** the same tiles as the Work page; its rows are
  `work.teaser` in `data.js` (now EXIT, AŽC, Plazma), then "See all projects".
  The whole section fits one screen (`fitTeaser()` narrows the row).
- **Accolades page:** set like the Work page, built from `accolades` in
  `data.js` (newest first; the year shows once per year). Results other than
  Shortlist / Finalist get a tag in the accent. The table is as wide as the
  title; its details use their own accent (`--accent`, pink), the lime stays
  the title's.
- **Nav:** fixed at the top on every page. Past the top (on home, past the
  intro) it turns into a black bar, hides while scrolling down and comes
  back on any scroll up (`initNav()` in `js/main.js`).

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
The home page opens on HELLO, which fades in. Scrolling parts it along a
straight line onto the portrait:

1. **Parting hello** follows the scroll, with weight: the halves hold
   together like magnets and only part slowly at first, and even the hardest
   flick moves them at a weighty pace (`SPRING`, `MAGNET` in `runIntro()` in
   `js/main.js`).
2. **The reveal plays on its own.** Once they break free (`AUTO.at`), the
   portrait settles from a slight zoom and the text moves into place at its
   own pace (`AUTO.seconds`), however hard the scroll. For `AUTO.hold` ms
   (2 s) after that the page does not scroll on down; scrolling up is free.
3. **Going back up mirrors it.** Leaving the finished hero, hello gathers
   back on its own at the same pace, up to where the reveal took over. From
   there the scroll has it again, against the same magnetic pull, and the
   last stretch glides shut on its own, landing with no speed left.
   The finished hero holds a scroll for a moment in both directions
   (`EDGE` in `runIntro()`), so a flick does not shoot past it.

- **Where the photo starts:** `EYE` in `runIntro()` (the point and the zoom).
  The gap opens on the eyes. At rest the photo is as large as it can be with
  the whole head, hair included, above the VLAJKO lettering: `HEAD` and
  `placePortrait()` in `js/main.js` (where the head is in the photo).
- Clicking hello plays the reveal.
- Every visit to the home page, a reload or the WL logo included, starts
  from HELLO.
- It is switched off for visitors who prefer reduced motion.
- **How much scrolling it takes:** the `height` of `.intro-track` in
  `css/style.css`. **When each step happens:** `STEPS` in `runIntro()`.
- The big condensed type (logo, HELLO, VLAJKO and the small caps lines) is
  **Anton** from Google Fonts (`--f-cond` in `css/style.css`).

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

Skrati priču adds more kinds: `heroes` (a slider, one head a slide with its `name` / `nameImg` beside it),
`phones` (9:16 visuals as phone screens, on one screen), `squares` (2 + 2), `bleed` (one picture
the width of the screen) and `quad` (one screen in four, 2 + 2: a cut-out on its `bg` colour, pictures, a `pair` of visuals on a colour, as phones with `phones: true`, an `empty` quarter; with `framed: true` each picture gets a 12px frame of its own like the posts (lime and orange crosswise, touching in the middle) and keeps 16:9, and `join: true` joins it to the band under it; with `halves: true` it is one screen in two, and a `video` (muted, looping) covers its cell on its `bg`, a `photo: true` picture fills its cell; the halves are framed like the quads (lime and orange), and `vs` sets a word (VS) on the line between them); `screen` with `cover: true` fills the whole screen.
Each of them fits one screen. An item
with no `src` is an empty slot until its picture arrives.
