import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  cvPdf,
  education,
  features,
  lab,
  ledger,
  products,
  profile,
  publication,
  quotes,
  roles,
  story,
  type Product,
  type Role,
} from "@/lib/content";
import { Axis, Chips, ExternalLink, Figure, Grid, Heading, Label, Shell, Span, StatusTag, Tile } from "@/components/ui";
import { CopyEmail } from "@/components/copy-email";
import { QuoteCard } from "@/components/quote-card";
import { Portrait } from "@/components/portrait";
import { Headline } from "@/components/headline";
import { Reveal, RevealHeading, RevealRows, DrawSpines, SceneSection } from "@/components/reveal";
import { ConsoleIntro } from "@/components/console-intro";
import { CountUpAll } from "@/components/count-up";
import { HeroStory } from "@/components/hero-story";

/* Client-only and dynamically imported, so it never blocks first paint and
   never runs during server rendering. */
const HeroField = dynamic(() => import("./hero-field"));

/* ---------------------------------------------------------------- console */

export function Console() {
  return (
    <Shell>
      <ConsoleIntro>
      <HeroStory scenes={story.scenes}>
        <Tile className="relative isolate flex w-full flex-col gap-6 overflow-hidden border border-rule py-10 sm:py-14">
          {features.heroField ? <HeroField /> : null}
          {profile.portrait ? (
            <div className="relative order-first w-28 shrink-0 sm:w-32 lg:absolute lg:right-6 lg:top-10 lg:order-none lg:w-56 xl:w-64">
              <Portrait src={profile.portrait.src} alt={profile.portrait.alt} />
            </div>
          ) : null}
          <div className="relative flex flex-col gap-4">
            <Headline text={profile.name} />
            <p
              data-intro="role"
              className="max-w-[24ch] text-balance text-xl font-medium leading-[1.2] tracking-[-0.025em] text-ink sm:text-2xl"
            >
              {profile.headline}
            </p>
            <p data-intro="sub" className="measure text-[0.95rem] leading-relaxed text-ink-2">
              {profile.subhead}
            </p>
          </div>

          <div data-intro="meta" className="relative flex flex-wrap items-center gap-x-5 gap-y-2">
            {profile.available ? (
              <p className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-good">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-good" />
                {profile.availableLabel}
              </p>
            ) : null}
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">
              {profile.location}
            </p>
          </div>

          <ul className="relative flex flex-wrap gap-1.5">
            <li data-intro="link">
              <Link
                href="/cv"
                className="inline-block border border-amber px-2.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-amber transition-colors hover:bg-amber hover:text-ground"
              >
                Read the CV
              </Link>
            </li>
            <li data-intro="link">
              <a
                href={cvPdf.href}
                download
                className="inline-block border border-rule-2 px-2.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-ink-2 no-underline transition-colors hover:border-amber hover:text-amber"
              >
                Download CV
              </a>
            </li>
            {profile.links.map((l) => (
              <li key={l.href} data-intro="link">
                <ExternalLink
                  href={l.href}
                  className="inline-block border border-rule-2 px-2.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-ink-2 no-underline transition-colors hover:border-amber hover:text-amber"
                >
                  {l.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Tile>
      </HeroStory>
      </ConsoleIntro>
      <CountUpAll />
    </Shell>
  );
}

/* -------------------------------------------------------------------- lab */

function ProductCell({
  product,
  featured = false,
  headingAs: HeadingTag = "h3",
}: {
  product: Product;
  featured?: boolean;
  headingAs?: "h3" | "h4";
}) {
  /*
   * A featured cell spans the full shell, so a full-bleed 16:10 image on it
   * was around 700px tall: the screenshot pushed the copy a screen away from
   * the product it describes, and the section paid for it twice over. Side by
   * side from lg, the same image sits in half the width at half the height,
   * beside the text rather than above it, and asks the optimiser for 560px
   * instead of 1120. Below lg it stacks, because two columns at phone width
   * is two unreadable columns.
   */
  const media = product.image ? (
    <div
      className={
        featured
          ? "enter-wipe relative aspect-[16/10] overflow-hidden border border-rule"
          : "enter-wipe relative -mx-5 -mt-5 mb-1 aspect-[16/10] overflow-hidden border-b border-rule sm:-mx-6 sm:-mt-6"
      }
    >
      <Image
        src={product.image.src}
        alt={product.image.alt}
        fill
        /* The featured cell spans all three columns inside a 1180px shell, and
           takes half of that again from lg; the rest are a third of it. Asking
           for 50vw everywhere fetched roughly four times the pixels a small
           cell can show. */
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 560px"
            : "(max-width: 640px) 100vw, 380px"
        }
        className="object-cover"
      />
    </div>
  ) : null;

  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <HeadingTag
          className={`font-semibold tracking-[-0.025em] ${featured ? "text-2xl" : "text-lg"}`}
          style={{ viewTransitionName: `title-${product.slug}` }}
        >
          {product.name}
        </HeadingTag>
        <StatusTag status={product.status} />
      </div>

      <p className="text-[0.95rem] font-medium leading-snug text-ink">
        {product.tagline}
      </p>
      <p className="measure text-sm leading-relaxed text-ink-2">
        {product.summary}
      </p>

      {product.metrics ? (
        <dl className="prov-row relative flex flex-wrap gap-x-6 gap-y-1 border-t border-rule pt-3">
          {product.metrics.map((m) => (
            <div
              key={m.label}
              /* dt before dd, which is what a dl requires, then reversed for
                 display so the reader still sees "335 commits". The label used
                 to be an sr-only dt with the visible copy as a second dd, so a
                 screen reader read every metric twice. */
              className="flex flex-row-reverse items-baseline justify-end gap-1.5"
            >
              <dt className="text-xs text-ink-3">{m.label}</dt>
              <dd className="font-mono text-sm">
                <Figure value={m.value} source={m.source} label={m.label} />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <Chips items={product.stack} />

      <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 font-mono text-[0.68rem] ${featured ? "" : "mt-auto"}`}>
        {product.caseStudy ? (
          <li>
            <Link
              href={`/work/${product.slug}`}
              aria-label={`How ${product.name} works`}
              className="text-amber underline decoration-amber/40 hover:decoration-amber"
            >
              How it works
            </Link>
          </li>
        ) : null}
        {product.domain && product.url ? (
          <li>
            <ExternalLink href={product.url}>
              {product.domain}
            </ExternalLink>
          </li>
        ) : null}
        {product.playStore ? (
          <li>
            <ExternalLink
              href={product.playStore}
              ariaLabel={`${product.name} on the Google Play Store`}
            >
              Play Store
            </ExternalLink>
          </li>
        ) : null}
        {product.repo ? (
          <li>
            <ExternalLink
              href={product.repo}
              ariaLabel={`${product.name} source on GitHub`}
              className="text-ink-2 decoration-ink-3"
            >
              Source
            </ExternalLink>
          </li>
        ) : null}
      </ul>
    </>
  );

  return (
    <Tile
      as="article"
      /* min-w-0 on the cell itself, not only on the column inside it. A grid
         track is sized from its items' min-content, so the featured cell
         spanning three columns dragged the whole row's tracks wider than the
         shell and put 50px of sideways scroll on the page at 1024. */
      className={`product-cell flex min-w-0 flex-col gap-3 ${featured ? "gap-4 bg-panel-2 sm:col-span-3 sm:p-8" : ""}`}
    >
      {featured ? (
        <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-8">
          {media}
          {/* min-w-0, and it is load-bearing. A grid track is min-content wide
              by default, so the stack chips and the metric row refused to
              shrink and pushed the cell 50px past the shell at exactly 1024,
              which is 50px of sideways scroll on a page whose contract says
              nothing is reachable sideways. */}
          <div className="flex min-w-0 flex-col gap-3">{body}</div>
        </div>
      ) : (
        <>
          {media}
          {body}
        </>
      )}
    </Tile>
  );
}

export function Lab() {
  const labProducts = products.filter((p) => p.owner === "labynator");
  const [treacle] = products.filter((p) => p.owner === "treacle");
  const [lead, ...rest] = labProducts;

  return (
    <Shell>
      <SceneSection>
      <section id="work" className="pt-16 sm:pt-24">
        {/* Showcase names the section, and the two groups under it drop to h3
            so the outline still describes the page: one showcase, holding the
            lab and Treacle, each holding its products. */}
        <div className="flex flex-col gap-3 pb-10">
          <RevealHeading><Heading>Showcase</Heading></RevealHeading>
          <p className="measure text-[0.95rem] leading-relaxed text-ink-2">
            The products I have built and shipped, and what each one is for.
          </p>
        </div>
        <div className="flex flex-col gap-3 pb-6">
          <RevealHeading>
            <Heading as="h3" size="sub">{lab.name}</Heading>
          </RevealHeading>
          <p className="measure text-[0.95rem] leading-relaxed text-ink-2">
            {lab.blurb}{" "}
            <ExternalLink href={lab.url}>{lab.domain}</ExternalLink>
          </p>
        </div>
        <RevealRows selector=".product-cell"><Grid className="border border-rule sm:grid-cols-3">
          <ProductCell product={lead} featured headingAs="h4" />
          {rest.map((p) => (
            <ProductCell key={p.slug} product={p} headingAs="h4" />
          ))}
        </Grid></RevealRows>

        {treacle ? (
          <div className="pt-14">
            <div className="flex flex-col gap-3 pb-6">
              <RevealHeading>
                <Heading as="h3" size="sub">Treacle</Heading>
              </RevealHeading>
              <p className="measure text-[0.95rem] leading-relaxed text-ink-2">
                A separate company, not part of the lab. I joined as founding
                engineer and shipped the product alone.
              </p>
            </div>
            <RevealRows selector=".product-cell"><Grid className="border border-rule">
              <ProductCell product={treacle} featured headingAs="h4" />
            </Grid></RevealRows>
          </div>
        ) : null}
      </section>
      </SceneSection>
    </Shell>
  );
}

/* ----------------------------------------------------------------- quotes */

export function Quotes() {
  return (
    <Shell>
      <SceneSection>
      <section className="pt-16 sm:pt-24">
        <RevealHeading><Heading className="pb-6">What people I worked with said</Heading></RevealHeading>
        {/* Two columns, because five full-width rows ran most of a screen
            each and the section was longer than the work it supports.
            The lead spans both when the count is odd, so the grid still
            fills exactly rather than leaving a hole in the last row. Add a
            sixth quote and nothing spans; the arithmetic keeps itself. */}
        <ul className="quotes grid gap-px border border-rule bg-rule lg:grid-cols-2">
          {quotes.map((q, i) => (
            <QuoteCard
              key={q.name}
              quote={q}
              wide={i === 0 && quotes.length % 2 === 1}
            />
          ))}
        </ul>
      </section>
      </SceneSection>
    </Shell>
  );
}

/* ------------------------------------------------------------------ roles */

export function RoleRow({ role, compact = false }: { role: Role; compact?: boolean }) {
  return (
    <div className="role print-break grid gap-x-6 gap-y-2 border-t border-rule py-5 sm:grid-cols-[10rem_1fr] sm:py-6">
      <div className="flex flex-col gap-1">
        <p className="tnum font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
          {role.from} to {role.to}
        </p>
        <p className="text-xs text-ink-3">{role.location}</p>
        {role.concurrent ? (
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-amber">
            Concurrent
          </p>
        ) : null}
        <Span from={role.from} to={role.to} current={role.kind === "current"} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">
          {role.title}, {role.org}
        </h3>
        <p className="measure text-sm leading-relaxed text-ink-2">{role.summary}</p>
        {role.caseStudy ? (
          <Link
            href={`/work/${role.caseStudy}`}
            className="w-fit font-mono text-[0.68rem] text-amber underline decoration-amber/40 hover:decoration-amber"
          >
            How the rent-regulation service works
          </Link>
        ) : null}
        {role.links ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5 font-mono text-[0.68rem]">
            {role.links.map((l) => (
              <li key={l.href}>
                <ExternalLink href={l.href}>{l.label}</ExternalLink>
              </li>
            ))}
          </ul>
        ) : null}
        {!compact && role.points.length > 1 ? (
          <ul className="measure flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed text-ink-2 marker:text-ink-3">
            {role.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

export function Experience() {
  const current = roles.filter((r) => r.kind === "current");
  const founding = roles.filter((r) => r.kind === "founding");
  const rest = roles.filter((r) => r.kind !== "founding" && r.kind !== "current");

  return (
    <Shell>
      <SceneSection>
      <DrawSpines>
      <section id="cv" className="pt-16 sm:pt-24">
        <div className="flex flex-col gap-3 pb-2">
          <RevealHeading><Heading>Where I have worked</Heading></RevealHeading>
          <p className="measure text-[0.95rem] leading-relaxed text-ink-2">
            Some of these ran at the same time. That is deliberate rather than a
            typo: the lab and Treacle were built alongside a full-time job. The
            bars below sit on one shared axis, so the overlap is visible instead
            of looking like a mistake.
          </p>
          <Axis />
        </div>

        <RevealRows selector=".role" className="roles pt-6">
          <Label>Now</Label>
          {current.map((r) => (
            <RoleRow key={r.org} role={r} />
          ))}
        </RevealRows>

        <RevealRows selector=".role" className="roles pt-10">
          <Label>Founding roles</Label>
          {founding.map((r) => (
            <RoleRow key={r.org} role={r} />
          ))}
        </RevealRows>

        <RevealRows selector=".role" className="roles pt-10">
          <Label>Before that</Label>
          {rest.map((r) => (
            <RoleRow key={r.org} role={r} compact={r.kind === "earlier"} />
          ))}
        </RevealRows>

        <RevealRows selector=".edu-row" className="pt-10">
          <Label>Education</Label>
          {education.map((e) => (
            <div
              key={e.org}
              className="edu-row print-break grid gap-x-6 gap-y-2 border-t border-rule py-5 sm:grid-cols-[10rem_1fr]"
            >
              <p className="tnum font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
                {e.from} to {e.to}
              </p>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">
                  {e.award}, {e.org}
                  {/* Not amber: amber is reserved for live or dated values
                      carrying a source, and a grade is neither. "Distinction"
                      is not even a number. */}
                  {e.grade ? (
                    <span className="ml-2 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-3">
                      {e.grade}
                    </span>
                  ) : null}
                </h3>
                {e.detail ? (
                  <p className="measure text-sm leading-relaxed text-ink-2">
                    {e.detail}
                  </p>
                ) : null}
                {e.since ? (
                  <p className="measure text-sm leading-relaxed text-ink-2">
                    {e.since.note}{" "}
                    <ExternalLink href={e.since.href}>
                      Newcastle University
                    </ExternalLink>
                  </p>
                ) : null}
                {e.since?.image ? (
                  /* Graded like the portrait so one photograph does not read as
                     a different site from the other. The full frame, at
                     Tushar's instruction: the room is the point, not just the
                     speaker in it. */
                  <figure className="talk mt-2 w-full max-w-[38rem]">
                    <div className="relative aspect-video overflow-hidden bg-panel-2">
                      <Image
                        src={e.since.image.src}
                        alt={e.since.image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 608px"
                        className="talk__img object-cover"
                      />
                    </div>
                  </figure>
                ) : null}
              </div>
            </div>
          ))}
          <div className="edu-row print-break grid gap-x-6 gap-y-2 border-t border-rule py-5 sm:grid-cols-[10rem_1fr]">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
              Writing
            </p>
            <p className="measure text-sm leading-relaxed text-ink-2">
              <span className="text-ink">{publication.title}.</span>{" "}
              {publication.note}
            </p>
          </div>
        </RevealRows>
      </section>
      </DrawSpines>
      </SceneSection>
    </Shell>
  );
}

/* ----------------------------------------------------------------- ledger */

export function Ledger() {
  return (
    <Shell>
      <SceneSection>
      <section id="ledger" className="pt-16 sm:pt-24">
        <RevealHeading><Heading className="pb-6">Everything else</Heading></RevealHeading>
        <RevealRows selector=".ledger-row">
        <ul className="border-t border-rule">
          {ledger.map((e) => (
            <li
              key={e.name}
              className="ledger-row grid gap-x-6 gap-y-1.5 border-b border-rule py-4 sm:grid-cols-[4rem_1fr_9rem]"
            >
              <span className="tnum font-mono text-[0.72rem] text-ink-3">
                {e.year}
              </span>
              <div className="flex flex-col gap-1">
                <span className="flex flex-wrap items-center gap-2">
                  {e.href ? (
                    <ExternalLink href={e.href} className="text-sm font-semibold text-ink decoration-ink-3">
                      {e.name}
                    </ExternalLink>
                  ) : (
                    <span className="text-sm font-semibold">{e.name}</span>
                  )}
                  {e.status ? <StatusTag status={e.status} /> : null}
                </span>
                <span className="measure text-sm leading-relaxed text-ink-2">
                  {e.note}
                </span>
              </div>
              <span className="font-mono text-[0.66rem] leading-relaxed text-ink-3">
                {e.stack}
              </span>
            </li>
          ))}
        </ul>
        </RevealRows>
      </section>
      </SceneSection>
    </Shell>
  );
}

/* ----------------------------------------------------------------- footer */

export function Footer() {
  return (
    <Shell>
      <Reveal>
      <footer className="mt-16 border-t border-rule py-10 sm:mt-24">
        <div className="flex flex-col gap-5">
          <p className="measure text-lg font-medium leading-snug tracking-[-0.02em]">
            {profile.available
              ? "Open to work. The fastest way to reach me is email."
              : "The fastest way to reach me is email."}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.7rem]">
            <li>
              <CopyEmail email={profile.email} />
            </li>
            {profile.links.map((l) => (
              <li key={l.href}>
                <ExternalLink href={l.href} className="text-ink-2 decoration-ink-3">
                  {l.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <Link href="/cv" className="text-ink-2 underline decoration-ink-3">
                CV
              </Link>
            </li>
            <li>
              <Link href="/writing" className="text-ink-2 underline decoration-ink-3">
                Writing
              </Link>
            </li>
          </ul>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-3">
            {profile.location}
          </p>
        </div>
      </footer>
      </Reveal>
    </Shell>
  );
}
