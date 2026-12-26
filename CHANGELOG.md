# Changelog – 3D MathGrid

Live app: https://gifteddyslexic-ai.github.io/3D-Mathgrid-from-DS/ (GitHub Pages serves `main`).

Version numbers: **MAJOR.MINOR.PATCH**
- MAJOR – big rework (new structure or a replaced app file)
- MINOR – a new feature or mode
- PATCH – fixes and small tweaks
- `-beta.N` – on a branch, not live yet

Every version records the **commit** it describes, so any version can be opened or restored later
(on GitHub: `github.com/gifteddyslexic-ai/3D-Mathgrid-from-DS/tree/<commit>`). Claude's GitHub connection can't push git tags;
the user can add matching GitHub Releases by hand if wanted.

## Unreleased – branch `zoom-3d` (v2.1.0-beta.2, commit 41540b7, 26 Dec 2026)
- New: **⚙ settings menu** holding Mode (with Quiz buttons), Spheres / Cubes, colours, the mode's options and colour saturation.
- New: **Powers of Ten is its own mode** (the Build / Zoom switch is gone; the view itself is unchanged).
- New: colour schemes **Place / Shape / Rainbow** (`colours.js`).
- Logo row: mode name under the title; ⚙, (i), bin on the right. Screenshot button hidden (its code is kept).
- Add & Subtract: number panel and step text at the bottom of the screen. The 3D view fills the freed height.
- Code: `menu.js`, `colours.js`, small hooks in `index.html`.
- Phones: logo row moved lower so it is not hidden at the top of the screen (v2.1.0-beta.3, commit 966894d, 26 Dec 2026).
- v2.1.0-beta.4 (commit 31c1466, 26 Dec 2026): logo row back where it was; Add & Subtract text in a closable box over the 3D view; camera keeps both numbers in view, as typed and while they move (the old close-ups on one place are kept in the code, switched off).
- v2.1.0-beta.5 (commit 0900977, 26 Dec 2026): in Add & Subtract the pile being built fills the view (the one being typed; the one the pieces land in; A while it borrows).
- v2.1.0-beta.6 (commit b3cbec6, 26 Dec 2026): Add & Subtract play buttons much bigger; A, B, +/− and = shown as teal tap boxes.
- v2.1.0-beta.7 (commit 17edcf7, 26 Dec 2026): Add & Subtract pulses the next thing to tap (`guide.js`); both piles stay in view while pieces move (typing still fills the view with the typed pile).
- v2.1.0-beta.8 (commit ac3e6ff, 26 Dec 2026): pile B turns ghosted as soon as minus is chosen; digits are picked with a scroll wheel (`wheel.js`) instead of the phone keyboard.

## Earlier beta (v2.1.0-beta.1, commit e8d208f, 13 Nov 2026)
- New: **Zoom (Powers of 10)** view inside Place Value, beside Build (design Option A).
  - Levels a f p n µ m 1 k M G T P E (10⁻¹⁸ to 10¹⁸); unit → rod → flat → cube steps in 3D; the cube becomes the next level's unit with a camera pull-back.
  - Name reel, ⏫ ▲ ▼ ⏬ with ×10 / ÷10 pop-ups, Reset, hideable tap-only zoom scale, readout drum (Prefix / Exponent / Number / Scientific notation / Name, ‹ ›, chooser, All).
  - Follows the sphere/cube toggle and the saturation slider; respects reduce-motion.
  - Quiz button greyed out in Zoom (scope not decided yet).
- Code: the Zoom view is in its own file `zoom.js`; `index.html` only gained ~35 lines of hooks.
- Preview (private): https://claude.ai/artifact/VWKWdqLtjothppG9J4VfjE

## v2.0.0 – 13 Nov 2026 (commit 07ce8d4) – live
- Replaced `index.html` with the user's latest app (previously only on their computer as `3D_mathgrid.html`):
  sphere/cube toggle, Decimals (whole block, tenth slabs, hundredth rods), nine places with 1K/10K/100K blocks and a million block,
  merge animations (pieces → rod → slab → solid whole), zoom-to-place.
- 26 Dec 2026 (commit 2e6da8c): added `tools/` test kit, `CLAUDE.md` and this changelog – no change to the app itself.

## v1.0.0 – before 13 Nov 2026 (commit ac6ca2a)
- Place Value (six columns, spheres only) and Add & Subtract modes, each with a Quiz.
