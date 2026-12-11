# Mobile support (Option A: swipeable room in portrait)

Goal: on a portrait phone, visitors can swipe left and right across the whole room and reach every object. Touch devices can discover what is clickable. Desktop rendering stays pixel-identical.

## Approach

When the screen is narrower than it is tall (`@media (max-aspect-ratio: 1/1)`), `body` becomes a 4:3 "stage" that is `133.33vh` wide and `100vh` tall, and `html` scrolls horizontally. Objects are already `position: absolute` relative to the page, so they scroll along with it. Only their anchor point changes: from the viewport centre (`50vw`) to the stage centre (`66.667vh`). No DOM changes are needed, so the `#guide:hover ~ ...` sibling selectors keep working.

## Tasks

- [x] 1. **Remove the viewport floor.** Drop `html { min-width: 675px; min-height: 500px }`. It blocks scrolling and crops landscape phones.
- [x] 2. **Portrait stage** (new `@media (max-aspect-ratio: 1/1)` block):
  - `body`: `width: 133.333vh`, background `size: 100% 100%`, `attachment: scroll`.
  - `html`: `overflow-x: auto`, `overflow-y: hidden`.
  - Re-anchor every `calc(50vw ± Nvh)` to `calc(66.667vh ± Nvh)`. This covers the monster, phone, laptop, light, calendar, and flower.
  - Keep `header`, `#guide`, and the video `position: fixed` so they stay on screen while the visitor swipes.
- [x] 3. **Monster without `background-attachment: fixed`.** Size its sprite to the full stage (`133.333vh 100vh`) and offset it by the monster's own position. This also fixes iOS Safari, which ignores `fixed`. Apply this only in portrait to start with. Fixing the existing modes for iOS is a separate follow-up.
- [x] 4. **Initial scroll and swipe hint.** When the video ends, scroll so the monster is centred, and show a small "← 滑動探索 →" hint that fades out after the first scroll.
- [x] 5. **Panels fit the screen.** Make them `position: fixed` in portrait. Set `.page-s` to `min(50vh, 92vw)` wide and `.page-l` to `min(100vh, 92vw)`, centred.
- [x] 6. **Larger tap targets.** Give `#light`, `#phone`, and `.calendar` a transparent `::before` that extends at least 12px beyond the element. They look the same but are easier to tap. `::after` is already used by the labels.
- [x] 7. **Touch: show labels** (`@media (hover: none)`). CSS shows all labels when `body.show-labels` is set. **You write the trigger in script.js** (see Decision below).
- [x] 8. **Monster faces touches.** Switch `mousemove` to `pointermove` and `pointerdown`, so a tap also turns the monster.

## Verification (scratchpad copies only, no project files)

- [x] Desktop 1440×900 and 1100×1000 (900×1000 is portrait, aspect < 1): compare against the current `main` screenshots. They must be identical (PSNR = inf).
- [x] Portrait 390×844: screenshot after the initial scroll, plus screenshots scrolled fully left and fully right. Every object must be reachable and the monster aligned with the background.
- [x] Landscape 844×390: identical to `main` (PSNR = inf).
- [x] Panels at 390×844 (kept aspect ratio; Projects close button ~24px): About and Projects fit inside the screen.
- Limitation: headless Firefox cannot emulate touch or `hover: none`. Real-device testing (iPhone Safari) is needed for tasks 4, 7, and 8.

## Decision for you (task 7): done, each tap on the guide toggles the labels

How should touch visitors discover the labels? For example:
- Show all labels for about 3s after the intro, then hide them.
- Tapping the guide (?) toggles the labels on and off.
- Both.
