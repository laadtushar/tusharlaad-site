"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * One registration point. Registering inside a component that re-renders is the
 * documented mistake, so every animated leaf imports from here instead.
 *
 * The site's easing tokens live in globals.css. GSAP is given the same curve by
 * hand rather than a second opinion, so nothing eases differently from the CSS
 * it sits beside.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Matches --ease-out-expo. Keep the two in step. */
export const EASE = "expo.out";

/**
 * The contract, in one place: with reduced motion set, every animation on this
 * site renders its final state. Not a faster animation. The end state.
 */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * A reveal is for a reader who can see it.
 *
 * Fling the page and a trigger's line gets crossed while its section is
 * already gone past: the choreography then plays to an empty viewport, and
 * `once: true` spends it there. Anyone who scrolls back within the second
 * catches it half faded, which is the one state it is never meant to be seen
 * in.
 *
 * So the gate is visibility, not speed. Speed is only a proxy for it, and a
 * poor one: an anchor jump, find-in-page and a restored scroll position all
 * land the same way at no velocity at all. If the element cannot be seen when
 * its turn comes, it resolves instantly and the page is simply finished there,
 * which is the same degradation rule as `gsap.from()`.
 */
export const playIfVisible = (self: ScrollTrigger) => {
  const el = self.trigger as HTMLElement | null;
  if (!el || !self.animation) return;
  const r = el.getBoundingClientRect();
  if (r.bottom <= 0 || r.top >= window.innerHeight) self.animation.progress(1);
};

/**
 * Scrubbed moments get the matching treatment from ScrollTrigger itself.
 * A scrub is position-bound, so a fling does not skip it: it leaves it owing a
 * second of catch-up that then runs after the scroll has already stopped. The
 * measured case was a heading the reader had come to rest on sitting at 0.24
 * opacity under 3.8px of blur, unreadable, resolving a beat after the input
 * that caused it. Above roughly 2500px/s the scrub lands on its end state
 * instead, so the glide survives at reading speed and a flick arrives on type
 * you can read.
 */
export const FAST = { fastScrollEnd: true } as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
