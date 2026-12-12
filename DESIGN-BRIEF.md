# First task: an expressive AI smiley family

## Goal

Make the human/AI handover understandable at a glance while giving AI a playful,
recognisable visual language. The first intended use is a shared shell status
control; keep the artwork reusable in other applications.

## First review deliverable

Create a comparison sheet with two AI-smiley directions:

1. A living spark: a soft, compact shape with a face and expressive eyes.
2. A minimal digital face: eyes and a mouth within a simple screen or outline.

Show all four operational states from the README in each direction. These
directions are candidates, not an approved character design. A robot-head sketch
may be included as a comparison, but do not assume a robot body is required.

Include previews at 16, 24 and 32 pixels on light and dark backgrounds. Larger
art may carry more detail; small versions must retain clear state differences.

Also sketch thinking, curious, unsure, idea, pleased, frustrated, tired and asking
for help. Keep one recognisable character across expressions. Body gestures such
as jumping, waving, peeking and looking around may be explored at larger sizes.

## Behaviour and meaning

- Human only must be distinguishable from connected but idle.
- Working means AI occupies the shared shell; do not imply human input is available.
- Needs you requires a human action; completion alone is a different meaning.
- An expression must not overwrite, contradict or hide operational state.
- State remains understandable in monochrome and in a single still frame.
- Provide concise accessible labels and tooltips in the integration proposal.
- Keep shape, pose and symbols consistent; colour is a secondary cue.

## Motion proposal

Suggest subtle motion: occasional blinking when ready, a restrained work loop,
and one attention gesture followed by quiet waiting when human input is needed.
Avoid continual bouncing or flashing in the status control. Expressive reactions
can have short, richer animations when explicitly triggered.

Supply a static and reduced-motion fallback. GIF is acceptable for previews;
choose production formats after checking the consuming application. Do not make
a runtime library, sprite pipeline or package manager a prerequisite for review.

## Acceptance for this first task

- Both directions show the same four states in a directly comparable sheet.
- Small previews are shown at actual display size, not only enlarged.
- State differences survive colour removal and disabled animation.
- At least four additional expressions demonstrate a consistent personality.
- A reviewer can identify who has the next move from the state and label.
- Unresolved design choices and any readability failures are reported explicitly.

## Boundaries

Prepare concepts and animation suggestions first. Full asset production,
implementation, integration and release are subsequent tasks. Do not modify
another product or start a provider/developer session from this brief.
