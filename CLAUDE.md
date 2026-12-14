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

Three files: `index.html`, `styles.css`, `script.js` (globals, no modules). Assets are in `img/`, and paths must use the `./img/...` form, which recent commits fixed for GitHub Pages. The About panel's resume link points to `./Resume-EN.pdf` in the repo root, a copy of the user's resume; replace that file to update it.

**Images are WebP.** The original PNGs are kept in `img/original_png/`, and nothing references them. `flower`, `guide`, and every `word_*` image are *animated* PNGs. Convert those with `ffmpeg -c:v libwebp_anim -loop 0`, because `cwebp` silently keeps only the first frame. The overlays use lossless encoding, while the backgrounds and `guide` use lossy at quality 80.

**Link preview:** `<head>` has Open Graph tags. `img/og-image.jpg` is a 1200×630 screenshot of the room with all labels shown, taken in the post-intro state. Regenerate it if the room art changes. `og:image` must stay an absolute URL.

**Intro sequence:** `#intro_video` (`img/intro.MP4`) autoplays muted. On `ended`, script.js hides it and shows `#monster`, `#flower`, and `#word_date`, which CSS hides by default with `display: none`. The same handler preloads the images that aren't needed until the user interacts (`bg_room_dark`, `bg_small`, `bg_large`). In portrait it also shows `#swipe_hint` until the room is swiped away from the centre. Page scrolling is locked by `html.intro` until the video ends, or until `video.play()` is rejected (autoplay blocked). `overflow: hidden` covers the wheel and a non-passive `touchmove` handler covers finger drags. `centreRoom()` runs on load and again at unlock, with `history.scrollRestoration = "manual"` so a reload doesn't restore an off-centre position. The calendar's `#date` is filled in with today's day of the month.

**Panels (About / Contact / Projects):** `#page_about`, `#page_contact` and `#page_project` are `role="dialog"`. They are shown and hidden only through `showPanel(panel, trigger)` and `hidePanel()` in script.js.
- `openPanel` is the single record of which panel is open. While it is set, `showPanel` does nothing, the `#phone`/`#laptop` buttons are `disabled`, and the monster gets `aria-disabled`.
- Triggers: monster (a `div` with `role="button"`, which also opens on Enter/Space) → About; `#phone` button → Contact; `#laptop` button → Projects.
- Opening a panel resets its scroll containers to the top and focuses its `.page-close` button. Escape or a close button calls `hidePanel()`, which returns focus to the trigger.

**Light toggle:** the `#light` button toggles `body.dark` and `aria-pressed` (pressed = light on). The dark background, date colour and flower opacity are CSS rules under `body.dark`.

**Buttons:** a `button` reset in styles.css makes the buttons look like the plain divs they replaced. `:focus-visible` adds a dashed outline and shows the focused object's label, but only for keyboard use.

**Monster facing:** `pointermove` and `pointerdown` handlers show `.lf-ver` or `.rt-ver` depending on which side of the monster the pointer is on. This covers both mouse and touch.

**Hover labels / guide:** each interactive element has a CSS `::after` that shows a handwritten label image (`word_*.webp`) on hover. Hovering `#guide` shows all of them at once through general-sibling selectors (`#guide:hover ~ #phone::after`), so these elements need to stay later DOM siblings of `#guide`. The labels use `z-index: -1`, so they only show because body's background is painted on the canvas. Never give `html` its own background.

**Touch** (`@media (hover: none)`): tapping the guide toggles `body.show-labels`, which shows every label. Mobile browsers keep `:hover` stuck after a tap, so on touch the guide-hover rule is overridden unless `show-labels` is set. Small targets (`#phone`, `#light`, `.calendar`, `.page-close`) get an invisible `::before` that enlarges the area you can tap.

## Layout

Every element is absolutely positioned over a background image that is 2160×1620. `html` and `body` are `100vh`, not `100%`. On mobile, `100%` shrinks while the browser toolbar is showing, which would leave the background out of line with the vh-positioned objects.
- The default rules size and position elements in **`vw`** units, for viewports wider than 2160:1620.
- `@media (max-aspect-ratio: 2160 / 1620)` repeats every position in **`vh`** units, using the `word_*.webp` label variants instead of `word_*_d.webp`.
- `@media (orientation: landscape) and (max-height: 500px)` (phone landscape) gives About the same wide `bg_large` paper, size and content box as Projects. Contact always uses the tall `bg_small` paper, so its text shrinks here to fit.
- `@media (max-aspect-ratio: 1 / 1)` (portrait) turns `html` and `body` into a horizontally scrolling 4:3 stage, `--stage-w: 133.333vh` wide. Objects are re-anchored from `50vw` to `--stage-c: 66.667vh`. Objects positioned with `right:` are converted to `left:`, because `right` is measured from the viewport, not the stage. script.js centres the stage on load using the same media query. Panels become `position: fixed` and shrink to `min(…vh, 92vw)` while keeping their aspect ratio.

`header` and `#guide` are `position: fixed` to the viewport at every aspect ratio. On touch screens (`hover: none`) the guide also shares the header's height rule (`7%`, at least 50px), so keep those two in step. With a mouse the guide is larger and sized in the vw and vh blocks.

The monster sprites are full-room images (2160×1620) cropped by `.monster-container`. They are aligned with `background-size`/`background-position` in the same units as the container (vw block and vh block), so moving the container means changing the offset too. Never use `background-attachment: fixed`: iOS measures it differently, which clips the monster.

When you move or resize an element, update **every** block (vw, vh, and the portrait re-anchoring). Otherwise it will drift out of place at one of the aspect ratios.

## Deployment

GitHub Pages from `main` (`github.com/r09521516/personal-website`). Pushing to `main` deploys.

`tasks/todo.md` holds only the current task's plan. When a task is finished, its plan and results replace the previous contents in a separate `docs: replace task plan with … plan and results` commit.

## Known gaps

- There is no favicon. The old link pointed at a file that didn't exist, so it was removed.
