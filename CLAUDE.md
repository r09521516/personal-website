# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site styled as an illustrated room scene: clicking objects in the room (monster, phone, laptop, lamp) opens About / Contact / Projects panels or toggles the lights. Vanilla HTML/CSS/JS with no build step and no dependencies apart from Font Awesome 5.8.1 and the Google Font "Jockey One", both loaded from a CDN.

## Development

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

There are no tests, linter, or formatter. To verify a change, load the page in a browser at both wide and narrow aspect ratios (see Layout below).

## Architecture

Three files: `index.html`, `styles.css`, `script.js` (globals, no modules). Assets are in `img/`, and paths must use the `./img/...` form, which recent commits fixed for GitHub Pages.

**Images are WebP.** The original PNGs are kept in `img/original_png/`, and nothing references them. `flower`, `guide`, and every `word_*` image are *animated* PNGs. Convert those with `ffmpeg -c:v libwebp_anim -loop 0`, because `cwebp` silently keeps only the first frame. The overlays use lossless encoding, while the backgrounds and `guide` use lossy at quality 80.

**Intro sequence:** `#intro_video` (`img/intro.MP4`) autoplays muted. On `ended`, script.js hides it and shows `#monster`, `#flower`, and `#word_date`, which CSS hides by default with `display: none`.

**Panels (About / Contact / Projects):** these are opened with JavaScript that sets `style.display` on `#page_about`, `#page_contact`, and `#page_project`. CSS `:checked` is not involved.
- The monster's click handler opens About.
- `#check_phone` and `#check_laptop` are hidden checkboxes whose `<label>` wraps the clickable `#phone` or `#laptop` div. Their `change` events open Contact or Projects.
- While one panel is open, the other checkboxes are set to `disabled` so only one panel can be open at a time. Each close button (`#*_close`) reverses this and unchecks its checkbox. If you add a panel, keep this disable/enable bookkeeping consistent across all handlers.

**Light toggle:** `#check_light` swaps `body.style.backgroundImage` between `bg_room.png` and `bg_room_dark.png` with inline styles, and also changes the date color and the flower's opacity. There is no theme class.

**Monster facing:** a document-level `mousemove` handler shows `.lf-ver` or `.rt-ver` depending on which half of the screen the cursor is in.

**Hover labels / guide:** each interactive element has a CSS `::after` that shows a handwritten label image (`word_*.png`) on hover. Hovering `#guide` shows all of them at once through general-sibling selectors (`#guide:hover ~ label #phone::after`), so these elements need to stay later DOM siblings of `#guide`.

## Layout

Every element is absolutely positioned over a background image that is 2160×1620. The page has `overflow: hidden` and `min-width: 675px`.
- The default rules size and position elements in **`vw`** units, for viewports wider than 2160:1620.
- `@media (max-aspect-ratio: 2160 / 1620)` repeats every position in **`vh`** units, using the `word_*.png` label variants instead of `word_*_d.png`.

When you move or resize an element, update **both** blocks, or it will drift out of place at one of the two aspect ratios.

## Deployment

GitHub Pages from `main` (`github.com/r09521516/personal-website`). Pushing to `main` deploys.

## Known gaps

- The resume link and the Wordle / To Do project links have `href=""`.
- `test.ico` (the favicon) does not exist.
- script.js contains large commented-out blocks left over from an earlier scroll-based design. Ignore them.
