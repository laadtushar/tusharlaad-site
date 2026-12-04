# Backlog

Known, accepted, not yet done. Each entry says what is wrong and what closing it
needs, so nothing here has to be rediscovered.

## Treacle screenshot is upscaled

`public/shots/treacle.webp` is 1024x640, against the 1600px minimum in
`public/shots/README.md`. It is composed from phone screenshots that arrived
273px wide, and Treacle is a featured cell, so it requests `w=1200` and is
visibly soft on a 2x display.

Needs full-resolution originals from the phone (an iPhone screenshot is 1179px
wide, which composes past 1600px comfortably), then
`node scripts/compose-treacle.mjs <dir>`. Nothing else changes.

The crops in that shot are doing privacy work, not composition work. If it is
retaken, apply the same test the README sets out: crop personal data out of
frame rather than covering it up, and if it cannot be cropped out, do not use
the screen.

## Scrubbed commits are still served by SHA

Employer internals were rewritten out of this repository's history onto a clean
root. GitHub keeps unreachable objects and will still serve them by their SHA to
anyone holding one, so the rewrite is not by itself a deletion.

Forks were checked on 4 December 2026: there are none, so no fork is holding the
old history.

Closing it needs a request to GitHub Support asking them to garbage-collect the
unreachable objects on `laadtushar/tusharlaad-site`. Only the repository owner
can file it. Anyone who cloned before 19 August 2026 still has the old objects
locally, and nothing can be done about that.
