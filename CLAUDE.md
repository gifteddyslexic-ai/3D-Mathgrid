# 3D MathGrid – rules for Claude

A mobile-first teaching app for place value and powers of ten, by gifteddyslexic-ai.
Live: https://gifteddyslexic-ai.github.io/3D-Mathgrid-from-DS/ (GitHub Pages serves `main`).
History and versions: `CHANGELOG.md`. Design and decisions: the claude.ai Project "Mathgrid 3D" (docs `claude/HANDOVER.md`, `claude/powers-of-ten-mode-summary.md`).

## Ground rules
- **Never undo or remove anything the user made without asking first.** Adding is fine; replacing, deleting or reverting needs a yes.
- **`main` is the live site.** Work on a branch; merge to `main` only when the user says so.
- **Mobile first.** Check every change at phone width (390 px) before desktop.
- Keep **GUI consistency** across modes (same buttons, colours, teal accent `#4ecdc4`, dark theme).
- Plain, short explanations for the user; no code jargon unless they ask.

## Files
- `index.html` – the whole app (~6,700 lines, Three.js r128 from cdnjs, one script block, many globals). Edit with small, targeted changes only.
- `zoom.js` (branch `zoom-3d`) – the Zoom (Powers of 10) view. New features go in **their own file** like this, talking to `index.html` through a small hooks object, so the big file barely changes.
- `menu.js` – logo row, ⚙ settings menu and screen layout. `colours.js` – the Place / Shape / Rainbow colour schemes. Previews need both too.
- `guide.js` – the pulse that shows what to tap next in Add & Subtract. Previews need it too.
- `wheel.js` – the scroll wheel for choosing digits in Add & Subtract. Previews need it too.
- `tools/` – headless test kit (Three.js stand-in, smoke test, screenshots). Draws nothing: it catches script errors and layout problems, not how the 3D looks.

## Before every commit
1. `node --check zoom.js` (and any new .js file).
2. `node tools/smoke-test.mjs` → must end with `OK: no script errors`.
3. `node tools/screenshot.mjs zoom` and look at `phone.png` / `desktop.png` if the layout changed (delete the PNGs after; don't commit them).
4. Add a line to `CHANGELOG.md` with the new version and the commit (see its header). Git tags can't be pushed from Claude's connection – record the commit instead.
5. Push with `git -c push.negotiate=true push`.

## Manual checklist (on a real phone, before merging to main)
Shape toggle in Build, Zoom and Add & Subtract · Decimals on/off · 9 places on/off · carry to 1,000 · Build → Zoom → Build keeps the sliders ·
Zoom ×10 up to k and ÷10 down to m · scale letter jump · hide scale · an Add & Subtract run · the red error strip never appears.

## Useful places in index.html
`init()` and the hooks handed to `MathGridZoom.attach(...)` (search `MathGridZoom`) · `switchMode()` · `applyShapeMode()` · `animate()` ·
`onWindowResize()` · colours `PLACE_BASE_COLOR_HEX` / `adjustedSphereColor()` · merge animation `planMerge/startMerge/stepMerge` · `zoomToPlaceIndex()`.

## Previews
GitHub Pages only shows `main`. To let the user try a branch, publish `index.html` + `zoom.js` as a private claude.ai artifact (the CDN for Three.js is allowed there; Font Awesome icons and the screenshot button won't work in the preview).
