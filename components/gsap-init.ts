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
 * Once, the first time the reader can actually see it.
 *
 * `playIfVisible` resolved a flung-past entrance instantly, which stopped it
 * playing to nobody but still meant one flick was enough to guarantee the
 * reader never saw it. This waits instead: the tween is built paused, and the
 * first intersection starts it. Flick past and nothing is spent; come back and
 * it plays, at reading pace, exactly once. It never replays, so the
 * once-and-only-once rule holds; it is only that the once now happens in front
 * of somebody.
 *
 * IntersectionObserver rather than scroll velocity, for the same reason as
 * before: velocity is a proxy for visibility and a bad one. It is also the
 * only mechanism here that is honest about elements that become visible
 * without a scroll at all, which is what makes the safety net below work.
 *
 * Safety matters more than the effect, because `gsap.from()` parks the element
 * at opacity 0 until something plays it. Four ways out, in order:
 *   1. No IntersectionObserver: play immediately, no gating at all.
 *   2. Already on screen when observed: IO fires on observe, so it plays.
 *   3. Becomes visible later for any reason, scroll, resize, an ancestor
 *      unhiding, a view transition: IO fires, it plays.
 *   4. Focus lands inside it before any of the above: play and stop observing,
 *      because a keyboard reader must see where they are.
 * The failure mode left is "never intersects", and an element that never
 * intersects the viewport is one nobody can see anyway.
 */
/**
 * Visible is necessary but not sufficient, which the first version of this got
 * wrong and a test caught.
 *
 * A flick does not jump over a section, it drags it through the viewport. So
 * every section is genuinely visible, for about one frame, and an observer
 * that fires on intersection alone plays all of them to a reader who is still
 * travelling. Measured: nine spine bars, all drawn, during a flick that ended
 * four sections further down.
 *
 * So the condition is visible *and* the reader has stopped. Velocity decides
 * only the "stopped" half, where it is the actual question rather than a proxy
 * for one. One shared listener answers it for every reveal on the page.
 */
const SETTLE_MS = 140;
const pending = new Set<() => void>();
let settleTimer: ReturnType<typeof setTimeout> | undefined;
let lastY = 0;

/**
 * "Has the scroll stopped" is answered by the scroll position, not by the
 * absence of scroll events.
 *
 * The difference is the whole of iOS. A debounced scroll handler assumes
 * events keep arriving for as long as the page is moving, which holds on a
 * desktop wheel. On a phone the momentum scroll is run by the compositor and
 * script can be frozen for the length of it, so the events stop while the page
 * is still travelling: the debounce concludes "stopped" in mid-flight and
 * plays whatever happens to be on screen as it flies past. That is the exact
 * symptom the desktop fix did not cure.
 *
 * So the timer re-checks the position it started from, and only counts the
 * page as still when it has not moved. If it has, it waits again, however the
 * events behaved. Frozen script cannot fake a stationary scrollY.
 */
function tick() {
  const y = window.scrollY;
  if (y !== lastY) {
    lastY = y;
    settleTimer = setTimeout(tick, SETTLE_MS);
    return;
  }
  settleTimer = undefined;
  for (const check of [...pending]) check();
}

function onScroll() {
  if (settleTimer) clearTimeout(settleTimer);
  lastY = window.scrollY;
  settleTimer = setTimeout(tick, SETTLE_MS);
}

if (typeof window !== "undefined") {
  window.addEventListener("scroll", onScroll, { passive: true });
}

export function revealWhenSeen(
  el: HTMLElement,
  tween: gsap.core.Tween | gsap.core.Timeline,
): () => void {
  let done = false;
  let visible = false;

  const fire = () => {
    if (done) return;
    done = true;
    pending.delete(check);
    tween.play();
  };

  /* Still here when the scroll goes quiet: play it. Gone by then: stay armed,
     and it plays whenever the reader comes back to it. That is the whole
     point. It still only ever plays once. */
  const check = () => {
    if (visible) fire();
  };

  if (typeof IntersectionObserver === "undefined") {
    fire();
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (!visible) return;
      /* No scroll in flight, so this is a page that arrived with the element
         already on screen. Nothing to wait for. */
      if (!settleTimer) fire();
    },
    /* Slightly inside the bottom edge, so a reveal starts as the block
       arrives rather than the instant its first pixel does. This is the
       `top 88%` the ScrollTrigger version used, expressed as a margin. */
    { rootMargin: "0px 0px -12% 0px", threshold: 0 },
  );
  io.observe(el);
  pending.add(check);

  /* Focus snaps rather than plays. A keyboard reader has already been taken
     to this element by the browser, so animating it in from opacity 0 means
     the thing they just navigated to is invisible for the length of the
     tween. They get the resolved state at once. */
  const onFocusIn = () => {
    if (!done) {
      done = true;
      pending.delete(check);
      tween.progress(1);
    }
    io.disconnect();
  };
  el.addEventListener("focusin", onFocusIn, { once: true });

  return () => {
    io.disconnect();
    pending.delete(check);
    el.removeEventListener("focusin", onFocusIn);
  };
}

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
