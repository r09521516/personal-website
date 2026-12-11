# Fix panel bugs and rewrite panel logic

Goal: only one panel (About / Contact / Projects) can be open at a time, fix two invalid CSS values, and halve the panel code. HTML is unchanged. Moving to `<button>` is step 4 of the review and is not part of this plan.

## Bug being fixed

script.js tracks "which panel is open" separately in each handler, and the handlers disagree:
- With Contact open, only the laptop is disabled. Clicking the monster opens About on top of Contact.
- Closing About then re-enables the phone and laptop while Contact is still open, so Projects can open too. Now three panels are stacked.

## Tasks

- [x] 1. **Single source of truth.** Add `let openPanel = null` and two functions:
  - `showPanel(panel)`: does nothing if a panel is already open. Otherwise it shows the panel and disables both checkboxes.
  - `hidePanel()`: hides the open panel, unchecks and re-enables both checkboxes, and sets `openPanel = null`.
- [x] 2. **Wire the triggers.**
  - Monster click → `showPanel(about)`
  - Phone change → `showPanel(contact)`
  - Laptop change → `showPanel(project)`
  - Every `.page-close` → `hidePanel()`, attached with a single `querySelectorAll` loop
- [x] 3. **Remove** the six old open/close handlers, the per-panel close-button variables, and the commented-out "PROJECTS ---> SCROLL" block inside the laptop handler.
- [x] 4. **CSS:** `transform: 0` → `none` (styles.css:284). `align-items: top` → `flex-start` (styles.css:329, 344).

## Verification (scratchpad copies only)

- [x] `node --check script.js`
- [x] Headless Firefox, scripted clicks on a test copy. Each sequence must end with the expected number of open panels:
  - Open Contact, then click the monster → 1 open panel (Contact). Before the fix: 2.
  - Open About, close it, open Projects → 1 (Projects)
  - Open Contact, close it, open About → 1 (About)
  - After every close, both checkboxes are enabled and unchecked
- [x] Screenshots of all three panels at 1440×900, plus the portrait harness, match the current `main` (the CSS value fixes must not move anything).

## Result

- All click sequences end with at most one open panel. Before the fix, two sequences ended with 2 panels.
- An extra sequence programmatically clicked About's close button while Contact was open. That button sits inside a hidden panel, so real users can't click it. It closes whichever panel is open, which is harmless.
- About, Contact, Projects (1440×900) and the portrait harness are pixel-identical to `main`.
