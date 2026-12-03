---
title: "StitchLens: Real-World Pattern Gauntlet, Exploded View, and Automated Web Docshots"
date: 2026-12-03T10:41:14-08:00
lastmod: 2026-12-03T10:41:14-08:00
draft: false
post_type: "project-update"
projects:
  - "StitchLens"
tags:
  - "project-update"
  - "crochet"
  - "threejs"
  - "physics"
  - "web-docshots"
repo_url: "https://github.com/mrpoundsign/StitchLens"
release_url: "https://github.com/mrpoundsign/StitchLens/releases/tag/v0.0.13"
docs_url: "/StitchLens/"
summary: "Putting StitchLens through a gauntlet of real free web and printed crochet patterns from v0.0.9 through v0.0.13 — adding Exploded View, expanded editor and stitch-color tools, a 9-piece Pocket Dragon showcase, and headless Chrome screenshots with web-docshots."
cover: "cover.png"
cover_alt: "3D yarn render of the 9-piece assembled Starlight Pocket Dragon plushie in StitchLens"
cover_caption: "The assembled 9-piece CC0 Starlight Pocket Dragon showcase compiled and simulated directly in StitchLens."
show_toc: true
---

## Overview

Over the last couple of days (`v0.0.9` through `v0.0.13`), [StitchLens](/StitchLens/) went through a full real-world stress test: taking random free crochet patterns from the web and printed PDFs, pasting them straight into the editor, and fixing every parser assumption and XPBD 3D physics edge case until each pattern rendered cleanly.

Along the way, that pattern gauntlet surfaced features the app genuinely needed — an **Exploded View** for multi-piece assemblies, better editor ergonomics and stitch-type coloring, a new 9-piece CC0 **Starlight Pocket Dragon** showcase, and an automated headless Chrome screenshot pipeline powered by the new `web-docshots` skill.

{{< project-links
  name="StitchLens"
  version="v0.0.13"
  website="/StitchLens/"
  release="https://github.com/mrpoundsign/StitchLens/releases/latest"
  repo="https://github.com/mrpoundsign/StitchLens"
>}}

## What Changed

### Surviving Real-World Web & Printed Patterns (`v0.0.9`–`v0.0.11`)

Real crochet patterns rarely look like clean textbook pseudocode. Feeding actual blog posts and Yarnspirations-style PDFs into StitchLens exposed dozens of natural-language quirks and structural edge cases that are now handled directly by `parser.ts`, `virtualHook.ts`, and `solver.ts`:

- **Natural-language web patterns**: Support for phrasing like `start N sc in a magic ring`, `sc in all N st`, `1 sc in all/next N st`, `inc N times`, `(sc in next 2 st, dec) repeat 2 times`, `repeat this N times`, omitted trailing stitch units (`sc in next 26`), operational parenthetical skips (`ch 22 (skip 22 st)`), and automatic stripping of inline commentary like `(photo 3-4)`.
- **Standalone yarn color cues**: Lines such as `Use dark pink yarn`, `Switch to brown yarn`, `Start with green yarn and crochet a chain`, and `Change to blue yarn (photo 3-4)` now resolve colors cleanly and highlight in the editor.
- **Traditional printed & PDF conventions**: Rejoining hard-wrapped continuation lines, colon-less or period-ended piece headers (`Body`, `Ears (make 2).`), ordinal round/row ranges (`2nd rnd:`, `3rd to 5th rnds:`, `9th and 10th rnds:`), `Rep from * around`, `once`/`twice`/`thrice` multipliers, `2 sc in each sc around` per-parent fans, and classic `ch 2` + `N sc in 2nd ch from hook` rings.
- **Tricky 3D & flat topology**:
  - **Mid-round chain spurs & multi-line stars**: Coplanar 5-point stars, level symmetric amigurumi wings, and mid-round leaf stems (`chain N, turn, start in second ch from hook`).
  - **Multi-prong joins & paused pieces**: Joining across toes or feathers (`sc in next N st on the third toe`) with automatic sibling-prong synthesis, plus resuming paused pieces cleanly after intervening sub-pieces (e.g., `Body` Rnd 1–33 → `Mouth` Rnd 1–8 → `Body` Rnd 34–41).
  - **Automatic tube seams & gathered crowns**: Flat-worked panels with edge-join instructions (`first and last rows together` / `pull the yarn to close the hole`) wrap into cylinders instead of staying flat sheets.
  - **Rolled Rose Calyx & `in same st` fix**: Single-stitch `in same st` operations (`[sc, ch 3, sl st in same st] x 5`) now reuse the prior parent stitch, centering magic-ring stem attachments and radiating 5 pointed sepals properly.

### Exploded View & Scalloped Flat-Row Physics (`v0.0.12`–`v0.0.13`)

Once multi-piece assemblies like the 9-piece Pocket Dragon and rolled flowers started coming together, inspecting individual components inside a finished plushie became much easier with a dedicated **Exploded View** (`v0.0.12`):

- **Clean piece-by-piece layout**: Whenever a pattern uses piece or edge attachments (`@attach`, `@glue`, `@seam`, `@coil`, `@stem`, or `tubeSeam`), an **Exploded** toggle appears in the top HUD and **View** menu. Turning it on lays every piece out separately in a centered XZ grid with bottoms aligned on `Y = 0`, uncoils rolled strips, unrolls seamed tubes flat, hides wire stems, and auto-frames the camera.
- **Shareable URL state**: Exploded View is preserved in compressed `#z=` share links and hashed into the topology fingerprint so switching modes stays snappy.
- **Scalloped shells & V-stitch seeding (`v0.0.13`)**: Flat-row scalloped shells, `chain_space` fans, and shared-parent V-stitches now arch cleanly above their parent anchors with tightened `chain_space` post compliance (`0.018`), eliminating stretched horizontal `sl st` / `dc` posts on flat rose strips and wrapping wide strips cleanly above smaller pieces like `Calyx` and `Leaf` in Exploded View.

![StitchLens Exploded View showing the uncoiled scalloped Rose Strip above Calyx and Leaf](exploded-rose.png "Exploded View on the Rolled Rose Bouquet — the scalloped Rose Strip uncoils flat above the 5-sepal Calyx and Leaf.")

![StitchLens View menu open showing Handedness, 3D Piece Labels, and Exploded View set to On over the separated 9-piece Pocket Dragon](view-exploded-menu.png "View → Exploded View menu toggle alongside the separated 9-piece Pocket Dragon assembly.")

### Editor Ergonomics, Stitch-Type Colors & Starter Gallery (`v0.0.9`–`v0.0.10`)

- **Workspace layouts & compact HUD**: Added `Split`, `Wide`, and `Focus` editor layouts, adjustable editor font sizing, and a collapsible/dockable outline HUD.
- **Color-coded Syntax Guide & clickable URLs**: Rebuilt `SyntaxGuideDialog` with four color-coded cards (`Pieces`, `Stitches`, `Notes`, `Colorwork`) and live syntax-highlighted code pills, and added `Ctrl+Click` / hover-popover URL opening directly inside pattern comments and `# Source:` attribution lines.
- **Richer Stitch-Type color mode**: Distinct colors for `inc`, `dec`, `BLO`/`FLO` loop modifiers, and `FP`/`BP` post stitches with an updated viewport legend.
- **Verified starter catalog + Starlight Pocket Dragon**: Audited and linked all 12 starter patterns to their verified upstream sources (including Project Gutenberg `#52396` for the 1918 medallion) and added the assembled 9-piece `CC0-1.0` **Starlight Pocket Dragon Plushie** showcase featuring tapestry belly colorwork, gold bobble spine spikes, `FLO` collar, flat `BLO` wings, and 3-toe prong-joined feet.

![StitchLens Color: Stitch Type view on the Pocket Dragon showing distinct colors for sc, inc, dec, BLO/FLO, bobble, and ch with the legend](stitch-type-colors.png "Color: Stitch Type mode highlighting increases (green), decreases (red), BLO/FLO rings (violet), and bobbles (pink) with the updated legend.")

### Deterministic Headless Screenshots with `web-docshots`

To keep gallery previews and UI checks repeatable without pulling Playwright or Puppeteer into the repository, StitchLens now uses the new **`web-docshots`** skill (`scripts/docshots.mjs` + `scripts/docshots.config.mjs`) talking directly to headless Chrome over CDP:

- `npm run screenshots` captures full app states (`Split`/`Wide` layouts, `SyntaxGuideDialog`, diagnostics, etc.) for visual iteration with `ui-design-eval`.
- `npm run screenshots:examples` pre-renders 3D yarn thumbnails (`public/screenshots/examples/*.png`) for all CC0 and public-domain starter cards on the landing gallery.

## Screenshots & Notes

![3D yarn render of the Rolled Rose Bouquet in StitchLens showing fixed 5-sepal calyx and sculpted petals](rolled-rose-bouquet.png "Rolled Rose Bouquet — fixed single-stitch `in same st` calyx sepals and scalloped petal strip.")

{{< callout type="tip" title="Try It Live in Your Browser" >}}
StitchLens runs 100% client-side with zero install and zero telemetry. Launch it at [/StitchLens/](/StitchLens/) and paste in any crochet pattern to watch the stitch graph and XPBD yarn physics solve live.
{{< /callout >}}

## What's Next

- Continue running real-world free patterns through the compiler to catch remaining dialect and shaping edge cases.
