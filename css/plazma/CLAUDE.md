# The Crumb of Patience (Plazma): mat and light

Rules for the project page `project.html?p=the-crumb-of-patience`. Keep the style and its defaults in code; this note only says where things are and how to choose.

## Where

- `css/plazma/plazma.css` is the central CSS: the mat, the grid and the one light. It sits next to its own `pvc-clean.webp` and `grid-12.svg`. It is loaded once, in `project.html`, and acts only inside `.plazma-light`.
- The wrapper is set in `js/data.js` on the project: `light: "plazma-light"`. `renderProject` in `js/main.js` wraps the hero and `main` (every section of the project) in one `<div class="plazma-light">`. The nav and "Next project" stay outside it.
- Leave the wrapper's `::before` (grid) and `::after` (light) alone. The grid starts at the wrapper's top left and runs through every section, including the clear holes in pictures, in 12 px steps. Never start it again in a section.
- No other ground on this page: no second roll, no local gradients, no ellipse or window shadow, no foil. Sections stay transparent.

## Choosing data-cast

There is one light, from 11 o'clock: every shadow falls towards 5 o'clock at the same offset (`--pl-x`, with `--pl-y = 1.73205 × --pl-x`). Standard elements get their cast by default; set `data-cast` only where the default is wrong.

- `title`: big titles (h1, h2, h3 by default). Keep lines and animated letters under one transparent wrapper; the wrapper casts.
- `copy`: paragraphs, small labels, About, Accolades (p, li … by default; live HTML and text-shadow). Put `data-cast="copy"` on a smaller h2 or h3.
- `object`: a clear render, sticker, photo, video, cut-out or composition (img and video by default). One drop-shadow per silhouette. Put it on the group that moves; whatever is inside casts nothing more. The hero biscuits are `.pc-hover[data-cast="object"]`, apart from the title.
- `none`: nav, controls, decoration, anything lying flat on the mat, and anything that should not cast.

For a mask or a rotation: the cast goes on a clear, unrotated outer wrapper, and the transform and the mask on its child. A scroll translation moves the whole group. Never filter a whole section, and never animate a blur across the viewport. An asset with a shadow baked in needs a clean version, or `data-cast="none"`. Watch for double casts on nested media.

## Crumbs

- Ten hand-picked crumb layouts are in `css/plazma/crumbs/`: `crumbs-01.png` … `crumbs-10.png` with `crumbs.css`. That CSS is loaded once in `project.html`, after the project styles. Each layout is chosen by hand with `<span aria-hidden="true" data-crumbs="06">`, keeping the leading zero. 01 is the dominant crumb, 02 a diagonal upward, 03 a vertical group, 04 a horizontal trail, 05 a small accent, 06 two bigger crumbs with fragments, 07 a sparse trail down-right, 08 a narrow vertical trail, 09 two separate groups, 10 a thin flake with two tiny crumbs.
- Crumbs lie on the mat, under everything raised. Put them in a clear, positioned box inside `.plazma-light`, never inside an element that has a filter. The PNGs carry their own short contact shadows towards 5 o'clock: add no shadow, rotation, mirroring, parallax, repetition or random placement. To scale one, change only its `width`.
- The hero ones are set in `js/data.js` (`heroObject.crumbs`: 01 left, 02 right) and placed by `.pc-crumbs` in `css/style.css`. On a phone only the left one shows. Keep them clear of text and of the screen's edge, so they add no sideways scroll.

## Key visual

- The still KV is in `css/plazma/kv/`: `contour.webp` (the crumb contour of the missing biscuit, one only), the printed lines `sve.png`, `mrvica.png`, `uskoro.png`, `plazma.png`, and `kv-static.css`. That CSS is loaded once in `project.html`, after `crumbs.css`. The markup is the `kv` row in `renderProject` (`js/main.js`), placed by `{ kind: "kv" }` in `js/data.js`.
- The contour lies on the mat (`data-cast="none"`, no filter): its crumbs carry their own contact edge and shadow. Each printed line has the one title shadow, `--pl-title-ink`. No animation in the KV, and keep its size as `kv-static.css` sets it.

## Shadow strengths

All in `css/plazma/plazma.css`: `--pl-title-ink` .66, `--pl-object-ink` .83, `--pl-copy-ink` .56, `--pl-soft` clamp(5px, .686vw, 14px), copy blur `--pl-soft × 2.8`. `--pl-x` and `--pl-y` stay. The one local rule there (About text as heavy as Accolades) is written on these same variables: change the variables, not the rule. Nav casts nothing.

When a picture or CSS file under `css/plazma/` is replaced, raise its `?v=` (in `project.html` for the CSS, in `crumbs.css` for the crumbs), so browsers load the new one instead of a cached old one.

## Citylight

- `css/plazma/city/`: `street.webp` (the whole street photo with the citylight's hole, alpha kept), `citylight.webp` (the citylight cut out of it) and `city.css`. That CSS is loaded in `project.html` after the KV's. The markup is the `city` row in `renderProject`, right after the KV in `js/data.js`. Its crumbs are `crumbs-06.png` from `css/plazma/crumbs/`.
- The pictures in `.pl-city` take no automatic cast (`data-cast="none"`). Layers: the mat, with the crumbs on it; then the foil, about 30 cm up, with the type, the photographs (street, billboard: long object shadow set in `css/style.css`, it falls into their holes too) and their cutouts (`city.css`, `billboard.css`). Every shadow on the foil goes towards 5 o'clock. Keep the 510 : 1152 width ratio and the vertical place on desktop. No animation. Don't rebuild a frame round the hole.

## Analog photographs

- Every photograph on the page (and every cutout of one) gets the analog film treatment (Kodak Portra 400 feel), baked into the picture, not done in the browser. Settings: the `--film-*` variables in `css/plazma/analog.css`. Pipeline: `python3 tools/analog/analog.py`, with the photographs listed in `tools/analog/manifest.json`.
- A photograph is treated once, whole, from its untouched source (kept in a `src/` folder); each piece cut from it then takes the treated pixels under its own alpha, at its place in the source. That keeps a photo and its cutout identical in grade, grain and softness, so put the cutout back and the photo is whole again. Never treat a cutout on its own.
- A new photograph: put the source (and the alpha of each piece, with its x, y in the source) in `src/`, add it to the manifest, run the script, use the `-analog` files with `class="analog-photo"`. The class adds no filter: the site's shadows stay as the light system makes them.
- Not treated: the mat and grid, type, nav, crumbs, the product render (hero biscuits), the KV prints, UI, shadows.

## Billboard

- `css/plazma/billboard/`: `photo.webp` (the golden-hour photo with the billboard's hole; the kit originals are also kept in `src/`), `billboard.webp` (the billboard cut out of it, from the rectangle 382,224,816,800 of the photo) and `billboard.css`, loaded after `city.css`. The markup is the `billboard` row in `renderProject`, after the citylight in `js/data.js`.
- Photo on top, cutout under it, at every width; all coordinates scale together. Both pictures come with the analog treatment already in them: don't run them through `tools/analog` again. Shadows from `billboard.css`; no automatic cast, no animation.

## Case video

- After the billboard: the `line` "Case video", then the `tv` row (`renderProject`): a screen set into the mat, from `css/plazma/tv/` (`screen.css`, loaded in `project.html`; `screen.js`, loaded by `main.js` once the section is on the page; `glass.webp`, the switched-off glass behind the film). Crumbs 02 and 06 from `css/plazma/crumbs/`.
- The film stays on its external host (the MP4 URL in `js/data.js`); no autoplay, no filters on the video. `.pcase` has `data-cast="none"`: no global shadows inside; only the play button casts, on the foil, towards 5 o'clock.

## Gallery: the diner

- After "Gallery": the `diner` row (`renderProject`), from `css/plazma/diner/` (`diner.css`, loaded in `project.html` after the case video's). Three scenes in this order: the slice (photo left, the enlarged plate right), the birthday cheesecake (two full-width frames: photo with the flames above, the plate, cake and candles below; the two layers are 1672 × 941 and line up to the pixel), the shakes (cutout left, the girl by the diner window right; both layers 1024 × 1536, cut from one treated source, `shakes-source.png`).
- In each scene the photo and the cutout lie on one foil: one drop-shadow on `.pl-diner-film`, nothing on the pictures. The slogan paper (`paper.webp`) is drawn by `::before` on the mat, under the cutout only. The mat and its grid show through every hole.
- Sources in `src/`; the `-analog` files come from `tools/analog`. The birthday pair is cut from one treated source (`birthday-source.png`: the full photo with the cutout laid over it), so the pair still lines up. The side-by-side scenes are kept within the screen's height.

## Brankova

- Between the citylight and the billboard: the `brankova` row (`renderProject`), from `css/plazma/brankova/` (`brankova.css`, loaded in `project.html` after the billboard's). The citylight mirrored: the building with the Plazma poster cut out (`cut.webp`) on the left, its hole's place at 30vw; the street photo (`street-cl.webp`) on the right, its hole's middle at 70vw, the same size as the citylight's photo.
- `street-cl.webp` is in the citylight photo's format (1152 : 1560): the original (`src/street.webp`, rendered from the composition sent, `Brankova-SR.html`) cut to x 480-1536, with 406 px of sky added on top, carried on from the photo's own top rows. Both pictures on the foil with the long object shadow; crumbs on the mat in the hole. Not run through `tools/analog`.

## Crumbs filling the page

- `fillCrumbs` on the project (`js/data.js`): crumbs set in the page's bare places, keyed `hero` (the first screen), `side` (the About block, in % of the side column) and `mN` (the Nth row of `media`, in % of that row). `renderProject` appends them to their host after the page is built. They were placed by a script that keeps them off pictures and type and apart from other crumbs at 1280, 1458 and 1920 wide; move a row's list with that row if the row changes.

## Citylight red

- The citylight's poster red was pinker than the other mockups' (median 213,60,63 against the billboard's 203,32,31). `city/citylight-tone.webp` is `citylight-analog.webp` with the screen's red laid flat at the billboard's (203,32,31), the dark gradient at its top taken out, the grain, type and crumbs kept; the page uses it. After a rerun of `tools/analog`, redo that step.
