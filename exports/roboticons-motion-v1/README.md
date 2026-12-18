# Roboticons · Motion 01

Open **index.html** after extracting the archive. For a single-file review or to share a smaller copy, take **roboticons-motion-v1.html** alone. It contains the drawings, timelines and SVG downloads. Both viewers work offline in a modern browser.

- **catalog.png** shows the key poses for all 48 meanings at all three scales.
- **preview.png** plays five examples together in an APNG-capable viewer.
- **COVERAGE.md** links to all animated vectors. **COVERAGE.json** maps IDs, descriptions, timing and file paths.
- **led/**, **head/** and **scene/** each contain 48 assets in three file types. Choose an animated SVG for scaling, an APNG for raster playback or a 512 × 512 transparent PNG for a representative still.
- **VALIDATION.json** records technical checks. **SHA256SUMS.txt** lists every other file in the bundle.

## Viewing

Choose a tile or use the arrow keys to step between states. Choose a scale beside the large preview. Use the timeline to pause and inspect a pose. The table shows selected stills. Selecting a cell opens that animation. The gallery starts paused when the browser requests reduced motion. In a separate app, use the PNG still for that preference.

The 4, 8 and 16 mm tab examples are CSS sizes. Display scaling and zoom affect physical size. Especially at 4 mm, keep a text alternative for similar expressions.

## Art direction and coverage

This release redraws the muted, antenna-free character as articulated vector shapes. The dark screen, cool metal, cyan features and restrained accents come from the earlier concept sheets. Eye motion, gear rotation, hands, props and effects have separate timelines. The layered raster pilots remain separate studies. These are new drawings for review.

All 44 draft IDs are included, plus needs-human, listen, compare and verify. The last six states show special accents in each format. Expressions and activities can share facial motifs. The scene carries the physical action.

- A pending question may coexist with ongoing work. Use question-while-working for the combination.
- Waiting-tool means an external operation is running. Needs-human means progress requires a person. Finished indicates a result and a handover when confirmed by the host.
- The application determines terminal ownership. Emotions do not indicate telemetry or permissions.

## Source and playback

The SVG files contain native six-second loops. Transparent lossless APNGs were sampled at 24 Hz, combining identical adjacent frames and storing changed rectangles. Raster dimensions are 64, 112 and 192 px, respectively. Some loops intentionally hold a pose. The SVG has no fixed raster resolution.

Edit source/art.js and source/states.js to change the character or timing. In a browser the function roboticon(state, format) returns animated SVG markup. A third argument in seconds returns a still. Running `node source/build.cjs` rebuilds the vector files, coverage index and portable viewer only. Raster renders, contact sheet and checksums are release snapshots and need a fresh export after changes.

This is an asset collection. Application integration and playback cost with many live tabs have not been tested.
