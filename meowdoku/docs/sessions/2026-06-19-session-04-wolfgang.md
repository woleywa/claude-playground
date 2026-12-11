# Session 04 — 2026-06-19 — Wolfgang

Theme: two layout/detection regressions identified from live testing; fixes planned but not yet implemented.

## Reported bugs

Screenshots provided from the live site (https://woleywa.github.io/claude-playground/).

### Bug 1 — Size bar misaligned on desktop

On desktop (wide viewport), the "10 × 10" label and slider appear in the bottom-left corner of the screen instead of centered under the grid. Root cause: `.size-bar` has `position: fixed; left: 0; right: 0` which is full-viewport-width, but its content (label + input) starts at `x=0` while the `.app` is centered at `max-width: 520px`. On a 1366px screen this leaves the controls far to the left of the grid.

### Bug 2 — Grid size still detected as 10×10 for a 9×9 puzzle

The in-game counter shows "3/9" (9 cats total = 9×9 grid), but after screenshot import the solver shows "9 colors for 10×10 — need exactly 10". The `_detectGridSize` gap-band algorithm is counting 10 bands instead of 9.

Root cause: The Meowdoku game has a colored outer frame (dark-green/olive border) around the tile grid. That frame pixel column/row is "colorful" and counts as an extra band, inflating the true N by 1. The square-clamp fix in S3 bounded the box at the outer frame, so the frame IS included in the scan region.

## Planned fixes (not yet implemented)

### Fix 1 — Center size bar (HTML + CSS)

- Wrap the `.size-bar` children in `<div class="size-bar-inner">`
- `.size-bar`: remove `gap`/`align-items`/`padding`, add `justify-content: center`
- `.size-bar-inner`: `max-width: 520px; width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom))`
- Effect: bar background stays full-width (correct), controls sit centered under the grid on desktop and are full-width on mobile.

### Fix 2 — N−1 retry in extraction (image.js)

1. Extract `_sampleCells(data, iw, ih, bounds, n)` helper (move the 5×5 median loop out of `_extractGrid`)
2. In `_extractGrid`: detect n via gap-bands, cluster at n; if `colorCount < n && n > 5`, re-cluster at n−1 and use that result if `colorCount === n−1`
3. In `_showModal`: same check on the scaled canvas, so the overlay and status line already show the corrected size

This is safe: the only false positive would be a puzzle where the clustering happens to produce fewer colors than N for a different reason, but in that case n−1 would also fail the `colorCount === n−1` guard and we'd fall back to the original n.

## Open / next priorities

1. **Implement Fix 1** (desktop size bar centering)
2. **Implement Fix 2** (N−1 retry for grid size)
3. **Verify Solve-button text color** — still outstanding from S3
4. **Rotate Gemini API key** — still outstanding from S3

## Files to change

- `index.html` — add `.size-bar-inner` wrapper
- `style.css` — `.size-bar` / `.size-bar-inner` rules
- `image.js` — `_sampleCells` helper, `_extractGrid` retry, `_showModal` retry
