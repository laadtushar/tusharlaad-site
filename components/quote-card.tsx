"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Quote } from "@/lib/content";
import {
  gsap,
  revealWhenSeen,
  SplitText,
  useGSAP,
  prefersReducedMotion,
} from "@/components/gsap-init";

/**
 * A testimonial that arrives rather than appears.
 *
 * The body splits into lines inside clipping masks, so each line rises out
 * from behind an edge instead of fading. That is the one text effect that
 * reads as deliberate rather than decorative: the words are being revealed,
 * not switched on. Scrubbed to scroll, so the reader sets the pace.
 *
 * The mark, the attribution and the body are three separate arrivals on one
 * timeline, so the card has internal order instead of moving as a slab.
 *
 * aria: "auto" keeps the quote a single readable passage for screen readers,
 * which matters more here than anywhere else on the site: this is someone
 * else's testimony, quoted.
 */
export function QuoteCard({
  quote,
  wide = false,
}: {
  quote: Quote;
  wide?: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const q = gsap.utils.selector(ref.current);
      const body = q("[data-quote-body]")[0] as HTMLElement | undefined;
      if (!body) return;

      let played = false;
      const cleanups: (() => void)[] = [];

      SplitText.create(body, {
        type: "lines",
        mask: "lines",
        aria: "auto",
        autoSplit: true,
        onSplit(self) {
          // Plays once on entry rather than scrubbed. Scrubbing both ends off
          // the card's own top meant a tall card, or the last card on the
          // page, could never reach progress 1: the page bottomed out first
          // and the closing lines stayed masked permanently. A quote you
          // cannot finish reading is worse than one that simply arrives.
          const tl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
          });

          tl.from(q("[data-quote-mark]"), {
            autoAlpha: 0,
            scale: 0.6,
            rotate: -12,
            transformOrigin: "left top",
            duration: 0.5,
          }, 0)
            .from(q("[data-quote-who]"), {
              autoAlpha: 0,
              x: -12,
              duration: 0.5,
            }, 0.08)
            .from(q("[data-quote-avatar]"), {
              autoAlpha: 0,
              scale: 0.8,
              transformOrigin: "center",
              duration: 0.45,
            }, 0)
            .from(self.lines, {
              yPercent: 105,
              duration: 0.6,
              stagger: 0.07,
            }, 0.12);

          /* autoSplit re-runs this on every resize and hands back a fresh
             timeline, so the gate cannot simply be attached each time: a
             reader who resizes would watch the quote animate again, which is
             the one thing the once-only rule exists to prevent. Once it has
             played, later splits land on the finished state. */
          if (played) {
            tl.progress(1);
          } else {
            tl.eventCallback("onStart", () => {
              played = true;
            });
            cleanups.push(revealWhenSeen(ref.current as HTMLElement, tl));
          }

          return tl;
        },
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: ref },
  );

  return (
    <li
      ref={ref}
      /* The grid draws the hairlines now, so the card carries a panel and its
         padding instead of its own bottom rule. A wide card keeps the person
         beside the quote; a narrow one stacks them, because a 14rem column
         inside a half-width cell leaves the quote about twelve characters
         wide. */
      className={`quote group relative flex flex-col gap-3 bg-panel p-5 sm:p-6 ${
        wide
          ? "lg:col-span-2 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-8"
          : ""
      }`}
    >
      {/* Draws down the left edge on hover: the row answers the pointer. */}
      <span
        aria-hidden
        className="quote__edge pointer-events-none absolute bottom-0 left-0 top-0 w-px origin-top bg-amber"
      />

      <div data-quote-who className="flex flex-col gap-0.5">
        <span data-quote-avatar className="mb-2 block">
          <Avatar quote={quote} />
        </span>
        <span className="text-sm font-semibold">{quote.name}</span>
        <span className="text-xs text-ink-2">{quote.role}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-3">
          {quote.relationship}
        </span>
        <span className="tnum pt-1 font-mono text-[0.62rem] text-ink-3">
          {quote.date}
        </span>
      </div>

      {/* The mark is pulled 20px above the quote, which in the stacked card
          lands it on the date line directly above. Matching top padding gives
          it back the room it takes. The wide card still has the person in a
          column of their own, so nothing is above the quote to collide with. */}
      <div className={`relative pt-5 ${wide ? "lg:pt-0" : ""}`}>
        <span
          data-quote-mark
          aria-hidden
          /* Mono, not serif: the site loads no serif face, so font-serif fell
             through to an uncontrolled system font, and a serif flourish is
             the exact "creative" tell the design audit warned against. */
          className="pointer-events-none absolute -left-1 -top-5 select-none font-mono text-5xl leading-none text-amber/25 sm:-left-4"
        >
          &ldquo;
        </span>
        <blockquote
          data-quote-body
          className="measure relative text-sm leading-relaxed text-ink"
        >
          {quote.body}
        </blockquote>
      </div>
    </li>
  );
}

/**
 * The person's photograph, or their initials if there isn't one.
 *
 * Drawn at 56px rather than 40: at the smaller size a face was unreadable,
 * which is the whole point of showing one. `object-top` because these are
 * portraits, and a centre crop on a portrait cuts the head.
 */
function Avatar({ quote }: { quote: Quote }) {
  // A photograph that fails to load falls back to the monogram rather than a
  // broken image. That makes the photo files droppable at any time without a
  // code change, and means a missing or renamed file degrades to something
  // deliberate instead of an empty frame.
  const [failed, setFailed] = useState(false);

  if (quote.avatar && !failed) {
    return (
      <span className="quote__avatar relative block size-14 overflow-hidden border border-rule-2 bg-panel-2">
        <Image
          src={quote.avatar.src}
          /* Empty by design: the person's name is rendered as text directly
             beneath the photograph, so an alt repeating it makes a screen
             reader say it twice. The photograph carries nothing the text
             does not. */
          alt=""
          fill
          sizes="56px"
          className="object-cover object-top"
          onError={() => setFailed(true)}
        />
      </span>
    );
  }

  const initials = quote.name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden
      className="quote__avatar flex size-14 items-center justify-center border border-rule-2 bg-panel-2 font-mono text-[0.8rem] tracking-[0.06em] text-ink-2"
    >
      {initials}
    </span>
  );
}
