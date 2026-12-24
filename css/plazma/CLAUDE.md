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
