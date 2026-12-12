# From approved sketches to animated icons

## Accepted visual baseline

Use the antenna-free, muted silver/blue-grey catalogue as the primary reference.
Keep the navy screen, cyan face light and restrained local accents. Earlier
bright-body drawings and simplified SVG animation experiments are history.

The three scales share meanings, not identical geometry:

- **Small:** LED face only; trial cell 4mm, about 15 CSS px at nominal 96dpi.
- **Medium:** head with ears; trial cell 8mm, about 30 CSS px.
- **Large:** full-body scene; trial cell 16mm, about 60 CSS px.

These are preview sizes, not a locked product specification. Actual physical
screen size depends on monitor scale and browser zoom. Not every detailed
expression will remain distinguishable in a 15px LED cell.

## 1. Prepare actual production artwork

The current PNG sheets are concept art, not layered animation sources. Extract
and clean approved icons, normalise canvas bounds and anchors, inspect alpha edges
on light/dark backgrounds and simplify the smallest variants. The generated
supplements still need this production cleanup and an actual-size review.

Prepare independent artwork layers: fixed shell, face/eye masks, ears, torso,
upper/lower arms, hands, legs, desk/monitor and effects. Reveal hidden surfaces
behind moving parts. Do not animate an auto-generated substitute drawing and
claim it preserves the original quality. Raster extraction alone cannot invent
the hidden material needed for a convincing rotating limb.

## 2. Prove one small transition first

Use the LED face: ordinary eyes blink, become question marks, then return.
Keep the bezel fixed; morph the eye artwork or use a short sequence of matching
drawn frames. Review the result at small and enlarged size before producing all
states. A question remains a separate pending interaction and can coexist with
running execution. It does not automatically pause a job or release the shell.

## 3. Prove one full-body loop

Start with typing: small alternating hand motion, restrained head movement and
static furniture. Next try the wristwatch wait, sleep bubble and kick. For the
kick, keep the boot/desk contact consistent and move the desk only at impact;
animate flames and ear steam on separate effect layers. Avoid moving the entire
picture back and forth as a replacement for articulated movement.

Initial timing proposals (to be reviewed, not measured requirements): a 2-4s
typing/working loop, a 4-6s wait glance, a 3-5s sleep bubble and one brief kick
followed by a pause. Do not use rapid flashes.

## 4. Choose export after the two pilots

Preserve editable layered sources and lossless PNG keyframes. Use animated WebP
or APNG for portable raster previews with alpha; use sprites or layered playback
when the app needs exact pause/transition control. GIF can be a convenience
preview but should not determine the master artwork quality. Use SVG only if the
vector artwork itself has been reviewed as faithful, not merely because SVG can
animate. No new runtime framework is required for the first two pilots.

Animated WebP supports transparency and both lossy/lossless encoding:
[Google WebP documentation](https://developers.google.com/speed/webp).
Format overview: [MDN image formats](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types).

## 5. Acceptance before wider production

- Side-by-side static frame matches the approved character, palette and detail.
- Fixed canvas/anchors avoid jumping between expressions or states.
- Loop closes cleanly; moving limbs do not expose holes or clipped effects.
- Actual small/medium/large views remain readable on light and dark backgrounds.
- Compare a still and a playing version; reduced-motion mode uses a useful still.
- Measure asset bytes and playback cost with the actual number of visible tabs.
- Keep execution, pending question, expression and visual scale separate.

Reduced-motion guidance:
[MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion).

## Scope of this publication

This publication contains the approved static baseline, harmonised concept
supplements and gallery. It does not deliver production-clean individual cutouts,
layered sources, new animations or DropTerm integration. The route above is the
next-work proposal; first acceptance is the LED eye/question transition.
