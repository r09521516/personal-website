# CSS cleanup (review item 3)

Goal: remove redundant CSS without changing how anything looks. Expected saving is about 100–110 of 883 lines (~12%). The earlier review estimate of "a third" was too high.

## Tasks

- [x] 1. **Global reset instead of 27 repeated pairs.** Add `* { margin: 0; padding: 0; }` at the top and delete every consecutive `margin: 0; padding: 0;` pair (54 lines).
  - Safe because every element that has a browser-default margin (`p`, `hr`, `body`) already sets its own margin in a class or id rule. Those rules outrank `*`, and all 17 non-zero margin/padding values are in such rules.
  - Not adding `box-sizing: border-box`, because it changes every element's size calculation.
- [x] 2. **Narrow block (`@media (max-aspect-ratio: 2160 / 1620)`) only states what differs.** Drop declarations that repeat the base rule unchanged: `position`, `z-index`, `transition`, `background-*`, `opacity`, `content`, `transform`, and `display` where it is equal. Keep sizes, positions, label images, and `#word_date { display: flex }`, which differs from the base `none`.
- [x] 3. **Delete the 8 `background-attachment: local` lines.** None of those elements scroll, so `local` behaves the same as the default `scroll`.
- [x] 4. **`scroll-behavior: smooth` only on `html`**, not `*`. Nothing scrolls inner containers from code, so nothing visible changes.
- [x] 5. **`overflow: scroll` → `auto`** on `.projects`, plus `overflow-y: scroll` → `auto` on `.about-container` and `.contact-container`.
  - Intended visual change, but only on systems with always-visible scrollbars (e.g. Windows): an empty scrollbar track disappears when the content fits.
  - macOS overlay scrollbars (and headless Firefox here) look the same.

Out of scope: CSS variables for the object positions (biggest change, highest risk) as a possible later task.

## Verification (scratchpad copies only, with the white-page sanity check)

- [x] Compare the working tree with `main` at 1440×900, 1100×1000, 844×390, and the portrait harness:
  - room (light and dark)
  - all labels forced visible
  - About, Contact, Projects panels
- [x] Expected: identical, or differences only where the room animates (guide, flower) or scrollbars fade. Each non-identical result is classified by location.
- [x] Re-run the single-panel click tests.
- [x] Report the final line count.

## Result

- styles.css: 883 → 783 lines (−100, ~11%), 15.5 KB → 13.5 KB.
- Two `padding: 0` lines in the portrait block were kept on purpose. They override non-zero base padding on `.project-container` and `.projects`.
- Room (light, dark, labels) and all panels at 1440×900, 1100×1000, 844×390, plus the portrait harnesses: identical to `main`, or differing only at the flower or guide (animated) and scrollbar thumbs (zoomed in to confirm).
- Single-panel click tests: unchanged.
- Noticed, not caused by this change: in landscape phone panels the "Contact" title wraps to "Conta / ct".
