# Light toggle via CSS class + script.js cleanup

Goal: the light switch only toggles a `dark` class, and every colour, image and opacity lives in CSS. Tidy the remaining JS nits and delete dead code. Rendering stays identical in both light and dark states.

## Bug being fixed along the way

The light handler writes `flower.style.opacity` inline. In light mode it writes `1`, and in dark mode it writes `0.5`. Inline styles beat every stylesheet rule, so after the first toggle, `#flower:hover { opacity: 0 }` (the flower fading on hover) never works again.

## Tasks

- [x] 1. **CSS dark state** (styles.css, next to the base rules):
  - `body.dark { background-image: url("./img/bg_room_dark.webp"); }`
  - `body.dark #date { color: #716552; }`
  - `body.dark #flower { opacity: 0.5; }`
  - `body.dark #flower:hover { opacity: 0; }` keeps the hover fade working in dark mode too, which the current code never did.
- [x] 2. **JS light handler** becomes one line: `document.body.classList.toggle("dark", light.checked)`. Remove the `body` variable and the hard-coded URLs and colours.
- [x] 3. **Small JS nits:**
  - Drop the pointless `setTimeout(..., 0)` in the video `ended` handler.
  - Plain quotes instead of template literals for constant strings, e.g. `` `none` `` → `"none"`.
  - Calendar: `date.textContent = new Date().getDate()` instead of the `var curr` + `innerText` pair.
- [x] 4. **Delete dead code:** the 40 commented-out lines at the end of script.js, left over from the old scroll design. They remain in git history.

## Verification (scratchpad copies only)

- [x] `node --check script.js`
- [x] Screenshots compared with `main`, all expected to be pixel-identical:
  - light state at 1440×900, 1100×1000, and the portrait harness
  - dark state (light switch clicked once) at the same sizes
  - toggled twice, back to light, which must equal the initial light state
- [x] Panels and the intro reveal still work: re-run the single-panel click tests.
- Limitation: headless Firefox can't hover, so the flower hover fix needs a real mouse check.

## Result

- Light, dark and toggled-twice states are pixel-identical to `main` at 1440×900, 1100×1000 and in the portrait harness. Toggled twice equals the initial state.
- The single-panel click tests give the same results as before.
- script.js went from 127 to 87 lines.
- Verification bug found and fixed: the test copies used for the panel screenshots in the previous task had empty `styles.css` files, so those comparisons were invalid. The panel fix was re-verified properly here: before vs after differs only in animated images and scrollbar fade, and the layout is unchanged.
