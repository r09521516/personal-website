# Keyboard and screen-reader access (review item 4)

Goal: everything clickable can also be reached with Tab and used with Enter/Space, and screen readers announce what each object does. Rendering stays identical, apart from a visible focus ring when someone uses the keyboard.

## Why

Today the interactive objects are `<div>`s, and three of them are reached through hidden checkboxes (`input { display: none }` + `<label>`). None of them can be focused or announced. The close buttons are `<div>`s too.

## Tasks

- [x] 1. **HTML: real buttons.**
  - `#phone`, `#laptop`, `#light` become `<button>`s with `aria-label` ("Contact", "Projects", "Light"). The checkboxes and `<label>` wrappers are removed.
  - `#light` gets `aria-pressed` to report its on/off state.
  - The monster keeps its `<div>` (it contains block children) but gets `role="button"`, `tabindex="0"` and `aria-label="About"`.
  - The three `.page-close` divs become `<button aria-label="Close">`.
  - Panels get `role="dialog"` and `aria-labelledby` pointing at their title.
  - Remove the obsolete `noshade` attribute from the `<hr>`s.
- [x] 2. **CSS.**
  - Reset button defaults (border, background, padding, font, colour) so the buttons look exactly like the old divs.
  - Rewrite selectors that depend on the old structure: `#guide:hover ~ label #phone::after` → `#guide:hover ~ #phone::after` (base and touch blocks), and `label > div:hover`.
  - Remove `input { display: none }`.
  - Add a `:focus-visible` outline, and show an object's label while it has keyboard focus.
- [x] 3. **JS.**
  - Phone/laptop: `click` instead of checkbox `change`. While a panel is open, every trigger is `disabled`; for the monster, `aria-disabled` plus the existing guard.
  - Light: a `click` toggles `body.dark` and `aria-pressed`.
  - Monster: Enter/Space open About, like a button.
  - Focus: opening a panel moves focus to its close button; Escape closes; closing returns focus to the object that opened it.

## Verification (scratchpad copies only, white-page sanity check on)

- [x] Pixel comparison with `main` for the room (light, dark, labels) and all panels at 1440×900, 1100×1000, 844×390 and the portrait harnesses. Differences are allowed only at animations or scrollbars.
- [x] Click tests rewritten for buttons (same five sequences), plus the reopen-scroll test.
- [x] Keyboard tests (scripted): Tab order reaches every object; Enter/Space open panels; Escape closes; focus returns to the opener; the light's `aria-pressed` flips.
- Limitation: a real screen reader (VoiceOver) should be tried by hand.

## Not in this task

- Favicon: the user chose to delete the `test.icon` link (no such file existed), so the site has no favicon.
- Resume link: left as is, per the user.

## Result

- Scripted behaviour tests: 19/19 pass (one panel at a time, triggers disabled while open, focus to close button and back to opener, Enter/Space on the monster, Escape, light `aria-pressed`, scroll reset, tab order, accessible names, dialog labels).
- Rendering vs `main`: identical apart from animations and scrollbar fade, plus 4 px per `<hr>`. Without `noshade`, the line ends are the exact CSS colour instead of anti-aliased.
- Focus ring and label appearance checked with a test-only class. Headless Firefox has no window focus, so `:focus-visible` itself needs a real Tab press to see.
