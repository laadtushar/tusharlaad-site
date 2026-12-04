/**
 * Single source of truth for the whole site.
 *
 * This object is read by the homepage, the /cv route, the print stylesheet that
 * produces the PDF, and the JSON-LD Person block. Change a fact once here and
 * every surface moves together.
 *
 * Anything still unverified is marked with a `pending` flag rather than guessed.
 */

import { family, familyUrl } from "@/lib/family";

export type Status = "shipped" | "building" | "archived";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  status: Status;
  /** Display name of the site, for link text. Never build a URL from it: use `url`. */
  domain?: string;
  /** The final host that serves the site, so the link never goes through a redirect. */
  url?: string;
  /**
   * Written for search results, like profile.metaDescription, not assembled
   * from the case study. Roughly 50 to 60 characters for the title and 140 to
   * 160 for the description. Both are on the case-study route only.
   */
  metaTitle?: string;
  metaDescription?: string;
  /** Play Store listing, where the product ships as an Android app. */
  playStore?: string;
  repo?: string;
  stack: string[];
  /** Which house shipped it. Treacle is a separate company, not part of the lab. */
  owner: "labynator" | "treacle" | "doorfeed";
  /** Optional screenshot at /public/shots/<file>. Cells upgrade when present. */
  image?: { src: string; alt: string };
  caseStudy?: {
    problem: string;
    approach: string;
    hard: string;
    outcome: string;
  };
  /** Every figure carries where it came from. Provenance is the whole idea. */
  metrics?: { value: string; label: string; source?: string }[];
}

export interface Role {
  org: string;
  title: string;
  from: string;
  to: string;
  location: string;
  kind: "current" | "founding" | "engineering" | "earlier";
  summary: string;
  points: string[];
  concurrent?: boolean;
  /** Slug of a product case study that goes deeper on this role's work. */
  caseStudy?: string;
  /** Work you can still open. Every href here was resolved before it was added. */
  links?: { label: string; href: string }[];
}

export interface Study {
  org: string;
  award: string;
  from: string;
  to: string;
  grade?: string;
  detail?: string;
  /**
   * What happened after the degree, where the institution itself is the source.
   * The href is the proof, so the claim never stands on this site's word alone.
   */
  since?: { note: string; href: string; image?: { src: string; alt: string } };
}

export interface Quote {
  body: string;
  name: string;
  role: string;
  date: string;
  relationship: string;
  /**
   * Optional photograph, at /public/people. These are five real people and
   * their likeness is theirs, so a photo ships only where the person has
   * agreed to it. Tushar confirmed on 4 December 2026 that all five of these
   * are fine to publish. With no photo the card draws a monogram from their
   * initials, which needs nobody's consent, and that stays the default for
   * anyone added later until they have actually said yes.
   */
  avatar?: { src: string; alt: string };
}

export const profile = {
  name: "Tushar Laad",
  /** His own framing, and the best line on the whole profile. */
  headline: "Data engineer at DoorFeed. Your friendly neighbourhood 0-to-1 engineer.",
  subhead:
    "I take systems from an empty repository to production, alone or in a small team. Four years across data pipelines, multi-tenant platforms and LLM applications; a four-product software lab the rest of the time.",
  location: "London, UK",
  portrait: {
    src: "/portrait.jpg",
    alt: "Tushar Laad, photographed against a dark background",
  } as { src: string; alt: string } | undefined,
  /**
   * Written for search results, not assembled from other copy. Google cuts at
   * roughly 155 characters, and headline + subhead ran to 245, so a third of
   * it was thrown away mid-sentence.
   */
  metaDescription:
    "Data engineer at DoorFeed, London. I take systems from an empty repository to production, and run LabyNator, a four-product software lab, the rest of the time.",
  /** Page titles are written for search results, like the description above. */
  metaTitle: "Tushar Laad, data engineer and founder of LabyNator",
  available: false,
  availableLabel: "Open to work",
  email: "tusharlaad2002@gmail.com",
  /** Display name only. */
  domain: "tusharlaad.com",
  /**
   * The canonical URL: the apex 308-redirects here, so every canonical, og:url,
   * sitemap entry and JSON-LD url is built from this and never from `domain`.
   */
  url: family.founder.url,
  links: [
    { label: "GitHub", href: "https://github.com/laadtushar" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tusharlaad2002/" },
    { label: "LabyNator", href: family.studio.url },
    { label: "Medium", href: "https://tusharlaad.medium.com" },
  ],
  sameAs: [
    "https://github.com/laadtushar",
    "https://www.linkedin.com/in/tusharlaad2002/",
    family.studio.url,
    ...family.apps.map((a) => a.url),
    "https://tusharlaad.medium.com",
  ],
  now: {
    date: "December 2026",
    body:
      "Building the agent platform and regulatory data service at DoorFeed. Shipping edytlab, a conversational audio editor in Rust, on the side.",
  },
};

/**
 * The CV as a file, for anyone who wants the document rather than the page.
 * `/cv` is generated from this object and is therefore never out of date; this
 * PDF is a dated artefact, so it carries the date it was written. When a newer
 * draft replaces it, change `version` in the same commit as the file.
 */
export const cvPdf = {
  href: "/tushar-laad-cv.pdf",
  version: "December 2026",
};

export const stack = [
  "Python",
  "TypeScript",
  "Rust",
  "Go",
  "PostgreSQL",
  "FastAPI",
  "Dagster",
  "Polars",
  "PySpark",
  "Kubernetes",
  "AWS",
  "Next.js",
];

/** One line to disable the hero animation if it ever stops earning its place. */
export const features = { heroField: true, heroStory: true };

/**
 * The pinned hero narrative. Scroll advances scenes instead of moving the
 * page: scattered points swirl as the problem states itself, resolve into a
 * lattice as the work lands, then split into clusters for the lab. Every
 * figure here also appears elsewhere on the page and traces to the same
 * source. Scene copy lives here, not in the component, like everything else.
 */
export const story = {
  /*
   * Scene copy rule, learned the hard way: nothing here describes an
   * employer's internals. No row counts, no source counts, no pipeline
   * shapes from work systems. Every figure in a scene belongs to Tushar
   * outright: his own products, his own repos, his own lab.
   */
  scenes: [
    {
      key: "problem",
      heading: "Nothing starts clean.",
      body: "No schema, no precedent, no obvious first move. Taking a system from an empty repository to something people depend on is the whole job.",
      figures: [],
    },
    {
      key: "resolve",
      heading: "Then it ships.",
      body: "Treacle went from an empty repository to the Play Store with one engineer across the backend, the app and the infrastructure.",
      figures: [
        {
          value: "109",
          label: "API routes",
          source: "The Next.js backend behind Treacle, written solo.",
        },
        {
          value: "1",
          label: "engineer",
          source: "Architected and shipped for Android alone, built cross-platform on React Native.",
        },
      ],
    },
    {
      key: "lab",
      heading: "Four more, on my own time.",
      body: "MemryLab, XpenseLab, HyredLab and edytlab, all live under LabyNator. One person from ideation through deployment and support.",
      figures: [
        {
          value: "4",
          label: "products live",
          source: "memrylab.com, xpenselab.com, hyredlab.com and edytlab.com all answered on 4 December 2026.",
        },
      ],
    },
  ],
};

export const lab = {
  name: "LabyNator",
  domain: "labynator.com",
  url: family.studio.url,
  blurb:
    "Four products, built and shipped alone as the ideas arrive. Not a company: somewhere to take an idea the whole way, from empty repository through to the people using it.",
};

export const products: Product[] = [
  {
    slug: "doorfeed-regulatory-data",
    name: "The rent-regulation service",
    tagline: "What can this property legally charge?",
    metaTitle: "Rent-regulation data service at DoorFeed, a case study",
    metaDescription:
      "How Tushar Laad built a service that answers what rent a property can legally charge in France and England, from empty repository to production in 27 days.",
    summary:
      "A service answering a question with no clean data source anywhere, built at DoorFeed. Rent ceilings across French rent-control sectors and English affordable-rent schemes, with every figure traceable to the decree behind it.",
    status: "shipped",
    owner: "doorfeed",
    stack: ["Python", "FastAPI", "PostgreSQL", "AWS"],
    metrics: [
      { value: "27", label: "days to production", source: "First commit to the service answering live queries in production." },
    ],
    caseStudy: {
      problem:
        "Property investment analysis across the UK and France turns on one question: what rent is this unit legally allowed to charge. There is no clean feed for it. The answer lives in prefectural decrees, council mapping services and boundary sets, in a different shape in every jurisdiction, and getting it wrong means a valuation that is quietly illegal.",
      approach:
        "Build the service that answers it directly rather than leaving the rules in analysts' heads. Public decrees, council mapping services and boundary sets normalise into one dated lookup, and the valuation logic applies French rent control and English social and affordable rent rules per unit.",
      hard:
        "Provenance, not volume. A number an institution cannot audit is a number it cannot act on, so every figure traces back to the specific decree that set it, and the lookup is dated because the rules change underneath you.",
      outcome:
        "Empty repository to production in 27 days, sitting under the agent platform that turns it into analyst output. What can be said publicly stops at what it does; how it is built inside stays at work.",
    },
  },
  {
    slug: "treacle",
    name: "Treacle",
    image: {
      src: "/shots/treacle.webp",
      alt: "Three screens from Treacle: the weekly match, which delivers one curated person rather than a feed to browse; the assistant opening a profiling conversation; and a voice call running, with the option to schedule one instead",
    },
    tagline: "An AI dating app with no swiping.",
    summary:
      "Voice profiling instead of forms. You talk, it listens, and it debriefs with you after dates to learn what actually worked. Architected and shipped alone, live on the Play Store.",
    status: "shipped",
    owner: "treacle",
    domain: "mytreacle.com",
    url: "https://www.mytreacle.com",
    metaTitle: "Treacle, an AI dating app with no swiping: a case study",
    metaDescription:
      "Treacle replaces the profile form with a voice conversation. How Tushar Laad architected and shipped the AI dating app alone, from voice stack to matching.",
    playStore: "https://play.google.com/store/apps/details?id=com.mytreacle.app",
    stack: ["Next.js", "React Native", "ElevenLabs", "WebRTC", "Neo4j", "pgvector", "AWS"],
    metrics: [
      { value: "109", label: "API routes", source: "The Next.js backend behind Treacle, written solo." },
      { value: "32", label: "matching dimensions", source: "Psychological domains across values, communication and lifestyle." },
      { value: "1", label: "engineer", source: "Architected and shipped for Android alone, built cross-platform on React Native." },
    ],
    caseStudy: {
      problem:
        "Dating apps ask you to describe yourself in a form, which is the one context where nobody is honest or interesting. The profile is the product, and the product is bad.",
      approach:
        "Replace the form with a conversation. An ElevenLabs voice stack, speech to text into a Claude LLM and back out through text to speech over WebRTC, builds the profile from how someone actually talks. Real-time prosody analysis captures voice reactivity signals into a Neo4j graph, and a 32-dimension model scores matches across values, communication and lifestyle.",
      hard:
        "Confidence. A model that infers personality from speech is wrong often enough that shipping its raw output would be irresponsible, so scoring runs on weekly Inngest jobs behind a confidence gate with an admin review workflow, and low-confidence inferences never reach a match.",
      outcome:
        "Live on the Play Store. Next.js backend across 109 API routes, React Native on Expo, PostgreSQL with pgvector across six embedding tables, AES-256 on sensitive profile data, and a Sentry observability facade with 38 tests holding the boundary between backend and mobile.",
    },
  },
  {
    slug: "memrylab",
    name: "MemryLab",
    image: {
      src: "/shots/memrylab.webp",
      alt: "The MemryLab timeline view: four years of imported documents as a zoomable monthly bar chart, with a period table beneath it and the ten analysis views down the left",
    },
    tagline: "A searchable timeline of how your thinking changed.",
    summary:
      "Point it at your journals, chat exports, notes and archives. It builds a visual timeline of how your beliefs and interests moved over years. Everything stays on the machine by default.",
    status: "shipped",
    owner: "labynator",
    domain: "memrylab.com",
    url: familyUrl("memrylab"),
    metaTitle: "MemryLab: a searchable timeline of how your thinking changed",
    metaDescription:
      "Case study of MemryLab, a local-first desktop app that turns journals, chats and notes into a searchable timeline, with no vector database and zero telemetry.",
    repo: "https://github.com/laadtushar/MemryLab",
    stack: ["Rust", "Tauri 2", "React 19", "SQLite FTS5", "D3", "Ollama"],
    metrics: [
      { value: "30+", label: "import formats", source: "Obsidian, Notion, Evernote, social archives and messaging exports, behind one detection layer." },
      { value: "5.7 MB", label: "Windows installer", source: "The setup.exe in the v0.3.6 release of 27 March 2026, 5,687,222 bytes. The whole app, including the search index, with no vector database." },
      { value: "0", label: "telemetry calls", source: "No analytics and no phone-home. It runs fully on the machine with a local Ollama model; a cloud model is optional." },
    ],
    caseStudy: {
      problem:
        "Your record of how you used to think is scattered across a dozen exports in a dozen formats, and the only tools that would index it want to upload the lot to someone else's server.",
      approach:
        "A native desktop app under a strict hexagonal architecture, so the domain has no knowledge of which database, which LLM provider, or which UI is attached. Nine port interfaces, seven SQLite-backed stores, and more than thirty source adapters behind one detection layer.",
      hard:
        "Semantic search with no vector database. Cosine similarity runs inside SQLite alongside BM25 keyword search, and the two are fused with reciprocal rank fusion, which keeps the whole index in one file and the Windows installer under six megabytes.",
      outcome:
        "Shipped, with installers for Windows, macOS and Linux (latest release v0.3.6, 27 March 2026). Eight-stage analysis pipeline covering themes, sentiment, beliefs, entities, contradictions and narrative evolution, ten interactive views, and a RAG chat interface that cites its sources. Zero telemetry, zero cloud dependency, MIT licensed.",
    },
  },
  {
    slug: "edytlab",
    name: "edytlab",
    image: {
      src: "/shots/edytlab.webp",
      alt: "The edytlab editor: four audio tracks with waveforms, markers and a volume envelope on the left, and on the right an agent turn that ran three editing tools and reported what it changed",
    },
    tagline: "Describe an audio edit in English. It renders.",
    summary:
      "Drop in your tracks and ask for the mashup you want. An agent plans the operations, the DSP runs locally in Rust, and only the chat goes to the model you pick.",
    status: "shipped",
    owner: "labynator",
    domain: "edytlab.com",
    url: familyUrl("edytlab"),
    metaTitle: "edytlab: describe an audio edit in English and it renders",
    metaDescription:
      "Case study of edytlab, a free, open-source desktop audio editor where an AI agent plans edits across 115 tools and a Rust engine renders them locally.",
    repo: "https://github.com/laadtushar/edytlab",
    stack: ["Rust", "Tauri 2", "React 19", "symphonia", "rubato", "Ollama"],
    metrics: [
      { value: "841", label: "commits", source: "Commits on the main branch of laadtushar/edytlab, counted 4 December 2026." },
      { value: "115", label: "tools the agent can call", source: "The count in docs/tools-reference.md of 4 December 2026, generated from the tool registry, so it cannot disagree with what the agent can call. The agent plans a sequence over them; session state lives in a branchable graph." },
    ],
    caseStudy: {
      problem:
        "Audio editing has a vocabulary problem. You can hear the edit you want long before you can find the six menu operations that produce it, and that gap is where most people give up.",
      approach:
        "A conversational layer over a modular Rust DSP engine. 115 deterministic tools are exposed to the agent, which plans a sequence, and session state lives in a branchable DAG so any plan can be undone or compared against an alternative.",
      hard:
        "Keeping it local. Decode, routing, effects, resampling and IO are all pure Rust, with the time and pitch work on a phase vocoder written in-house, so the only thing that leaves the machine is the language model request. Stem separation and transcription run on the machine too, which is what makes word-level editing of speech possible without uploading the audio.",
      outcome:
        "Free and open source under the MIT licence, with installers for macOS, Windows and Linux. The latest build is v0.9.4-dev.722, of 16 November 2026, published as an unsigned pre-release, so macOS and Windows warn on first launch. Branchable session graphs, A/B comparison and switching between six model providers all work.",
    },
  },
  {
    slug: "hyredlab",
    name: "HyredLab",
    image: {
      src: "/shots/hyredlab.webp",
      alt: "The HyredLab dashboard: a pipeline board of tracked applications with stage counts across applied, screening, interview, offer, rejected and ghosted",
    },
    tagline: "A job tracker that reads your inbox for you.",
    summary:
      "Syncs with Gmail and turns the mess of application confirmations, rejections and recruiter threads into a tracked pipeline, without any manual entry.",
    status: "shipped",
    owner: "labynator",
    domain: "hyredlab.com",
    url: familyUrl("hyredlab"),
    metaTitle: "HyredLab: a job tracker that reads your Gmail inbox for you",
    metaDescription:
      "Case study of HyredLab, a job-hunt dashboard that syncs with Gmail and turns application emails into a tracked pipeline, checked by a reflexion loop.",
    repo: "https://github.com/laadtushar/job-hunt-dashboard",
    stack: ["Next.js 16", "PostgreSQL", "Prisma", "Gemini 2.0 Flash", "NextAuth"],
    caseStudy: {
      problem:
        "Every job application generates four or five emails across weeks, from different addresses, in different formats, and none of them announce which application they belong to.",
      approach:
        "A multi-stage agent pipeline. An extraction agent structures each email with self-correction, then identity resolution merges fragmented signals into one application using semantic reasoning rather than string matching.",
      hard:
        "Hallucination. An extraction model confidently inventing a rejection is worse than no tracker at all, so a reflexion loop critiques each output against learned rules and corrects before anything is written.",
      outcome:
        "Live. Incremental Gmail sync, semantic threading, rejection reason extraction, and card, grid and kanban views over the same pipeline.",
    },
  },
  {
    slug: "xpenselab",
    name: "XpenseLab",
    image: {
      src: "/shots/xpenselab.webp",
      alt: "The XpenseLab dashboard: income, expenses and savings totals across the top, a seven day income against expenses chart, and the most recent transactions with their categories",
    },
    tagline: "Personal finance that categorises itself.",
    summary:
      "Income, expenses, budgets, loans and EMIs, with AI categorisation and optional client-side encryption.",
    status: "shipped",
    owner: "labynator",
    domain: "xpenselab.com",
    url: familyUrl("xpenselab"),
    metaTitle: "XpenseLab: personal finance that categorises itself",
    metaDescription:
      "Case study of XpenseLab, a personal finance app with AI categorisation, budgets, loans and optional client-side encryption, built with Next.js and Firebase.",
    repo: "https://github.com/laadtushar/xpenselab",
    stack: ["Next.js 16", "Firebase", "Genkit", "Gemini", "Stripe"],
    metrics: [
      { value: "336", label: "commits", source: "Commits on the main branch of laadtushar/xpenselab, counted 4 December 2026." },
    ],
    caseStudy: {
      problem:
        "Budgeting tools either want your bank credentials or want you to type every transaction. Most people quit at the second week.",
      approach:
        "Import from CSV and XLSX, categorise with Genkit and Gemini, and keep the whole thing optional: client-side encryption with recovery codes for anyone who would rather the server never see a line item.",
      hard:
        "Shipping the boring parts. Recurring transactions, EMI schedules, group expense splitting, debt tracking, GDPR export and deletion, and Stripe subscriptions are each individually dull and collectively the difference between a demo and a product.",
      outcome:
        "Live, with a paid tier. Budget progress tracking, AI budget recommendations, and the full import and export path working in both directions.",
    },
  },
];

/** Not from the lab, and not a repo, but the deepest system on the CV. */
export const platformWork = {
  slug: "appsatile-platform",
  name: "The Appsatile platform",
  tagline: "A 7-layer multi-tenant data system at sub-millisecond latency.",
  stack: ["Go", "FastAPI", "PostgreSQL", "Kafka", "Kubernetes", "ChromaDB", "NATS"],
};

export const roles: Role[] = [
  {
    org: "DoorFeed",
    title: "Data Engineer",
    from: "Apr 2026",
    to: "Present",
    location: "London, on-site",
    kind: "current",
    caseStudy: "doorfeed-regulatory-data",
    summary:
      "A property investment platform across the UK and France. I build the regulatory data the analysis stands on, the backend that serves it, and the agent that turns it into analyst output.",
    // Described at the level of what it does, never how it is built inside.
    // Internal counts, component names and pipeline shapes stay at work.
    points: [
      "Built the regulatory service that answers what rent a property can legally charge, from empty repository to production in 27 days.",
      "Sourced the data where no clean feed existed, from public decrees, council mapping services and boundary sets, with every figure traceable to the rule that set it.",
      "Built the backend and tool server under the analysis agent, and the valuation logic applying French rent control and English social and affordable rent rules.",
      "Own reliability for long-running agent runs: failure detection, recovery, and the telemetry behind both.",
    ],
  },
  {
    org: "LabyNator",
    title: "Founder",
    from: "Nov 2025",
    to: "Present",
    location: "UK, remote",
    kind: "current",
    concurrent: true,
    summary:
      "Where the side projects live. Four products built and shipped alone, one at a time, as the ideas arrive.",
    points: [
      "Built, shipped and still operate MemryLab, XpenseLab, HyredLab and edytlab.",
      "Took each one the full distance alone, from ideation through development, deployment and support.",
    ],
  },
  {
    org: "Treacle",
    title: "Founding Engineer",
    from: "Jan 2026",
    to: "Mar 2026",
    location: "London, hybrid",
    kind: "founding",
    concurrent: true,
    summary:
      "Architected and shipped an AI-native dating app to the Play Store as the solo engineer.",
    points: [
      "Designed a 32-dimension matching algorithm across psychological domains, with weekly Inngest jobs, confidence-gated scoring and an admin review workflow.",
      "Built the ElevenLabs voice architecture, speech to text into an LLM and back through text to speech over WebRTC, with real-time prosody analysis feeding a Neo4j graph.",
      "Shipped a Next.js backend across 109 API routes, React Native on Expo SDK 55, PostgreSQL with pgvector over six embedding tables, Redis and AWS, with AES-256 on sensitive profile data.",
      "Built a Sentry observability facade across backend and mobile, enforced by ESLint rules and 38 tests, plus CI/CD through EAS builds and auto-deploy to AWS App Runner.",
    ],
  },
  {
    org: "Appsatile",
    title: "Founding Software Engineer, Data",
    from: "Jun 2024",
    to: "Mar 2026",
    location: "Gateshead, on-site",
    kind: "founding",
    summary:
      "Architected the data platform and led the team building on it. Part-time to August 2024, then full-time.",
    points: [
      "Architected a 7-layer composable data system with cross-app interoperability, type safety and versioning, and designed cell-based multi-tenancy using row-level security with dedicated cells for enterprise tenants.",
      "Reached sub-millisecond latency through 3-tier caching across Caffeine, Redis and PostgreSQL.",
      "Built a Go-based master data management platform with fuzzy matching and golden record merging, ingesting from PostgreSQL, NATS JetStream, Redis and MinIO.",
      "Recovered 165 properties and 8,395 expenses from corrupt legacy systems with safe replay, through a FastAPI and Next.js CMS on a dynamic JSONB entity framework.",
      "Built a RAG system on ChromaDB and Ollama with auto-indexing and semantic search, deployed as an MCP server, alongside governance covering classification, retention and field-level masking.",
      "Deployed production Kubernetes on AWS with Keycloak, Kafka, Prometheus and Grafana, automated through Helm and Kustomize.",
      "Led a 5-developer team and authored the 20-page platform specification with PlantUML diagrams and architecture decision records.",
    ],
  },
  {
    org: "Hexis Lab",
    title: "Data Scientist",
    from: "Apr 2024",
    to: "Jun 2024",
    location: "Newcastle upon Tyne",
    kind: "engineering",
    summary:
      "A three-month internship bringing generative AI into a cosmetic science platform.",
    points: [
      "Integrated GPT-4o and spaCy for ingredient analysis with sentiment scoring and trend forecasting across more than 30,000 European Commission regulatory data points.",
      "Prototyped a vision assistant for personalised skincare recommendations, deployed through FastAPI and Docker.",
      "Built interactive 3D molecular rendering in React and Three.js.",
    ],
  },
  {
    org: "OceanFrogs",
    title: "Data Engineer",
    from: "Apr 2022",
    to: "Oct 2023",
    location: "Pune, remote",
    kind: "engineering",
    summary:
      "Started on WordPress builds, moved onto the data team, ended up owning the enrichment product and the APIs on top of it. Part-time to June 2023, then full-time.",
    points: [
      "Owned the Data Enrichment API product on FastAPI, MSSQL, NGINX and Docker over EC2, and built the PySpark ETL behind it for business intelligence datasets serving B2B customers.",
      "Migrated technographics labeling to Python and PySpark, making processing 400 percent faster and 50 percent more accurate.",
      "Designed and deployed REST APIs that increased data enrichment capacity by 60 percent.",
      "Implemented NLP-based keyword extraction for a 20 percent improvement in enrichment rate.",
      "Wrote SQL stored procedures that reorganised platform data and lifted client interaction by 20 percent.",
      "Cut deployment time by 80 percent, and built the Looker Studio dashboards, AppSmith internal tools and lead-qualifier script behind stakeholder reporting.",
    ],
  },
  {
    org: "Cantos Cautivos",
    title: "Full Stack Developer",
    from: "Mar 2024",
    to: "Apr 2024",
    location: "London, remote",
    kind: "earlier",
    summary: "A short internship on a PHP full-stack codebase.",
    points: ["PHP and full-stack development."],
  },
  {
    org: "Newcastle University",
    title: "Student Ambassador",
    from: "Nov 2023",
    to: "Jun 2024",
    location: "Newcastle upon Tyne",
    kind: "earlier",
    concurrent: true,
    summary: "A university role held alongside the MSc.",
    points: [
      "Represented the university to prospective and incoming students.",
    ],
  },
  {
    org: "Build My Site",
    title: "Founder",
    from: "Mar 2020",
    to: "Mar 2023",
    location: "India",
    kind: "earlier",
    summary: "A web development agency, founded and run solo alongside a degree.",
    points: [
      "Delivered WordPress builds for more than 10 small business and startup clients, scoping through to deployment.",
      "Published a Flutter hybrid application to the Play Store.",
      "Held every client site above 90 on PageSpeed.",
    ],
  },
];

export const education: Study[] = [
  {
    org: "Newcastle University",
    award: "MSc Advanced Computer Science",
    from: "Sep 2023",
    to: "Aug 2024",
    grade: "Distinction, 71.6 percent",
    detail:
      "Information security and cryptography, secure software development, system security, engineering for AI, cloud computing. Dissertation on LLM-driven identification of job intent, technologies and teams.",
    since: {
      note: "Invited back in March 2026 as an alumni panellist on the university's UK Work Culture Programme.",
      href: "https://www.ncl.ac.uk/careers/about/news/news-items/learning-about-uk-culture-2025/",
      image: {
        src: "/talk-newcastle.webp",
        alt: "Tushar presenting to the programme in a Newcastle University seminar room, the cohort seated at tables in front of him, beside a slide titled Parallel processing: the first 6 months that breaks the first half year of an MSc into coursework, a part-time job, university roles and an internship",
      },
    },
  },
  {
    org: "Symbiosis International University",
    award: "Bachelor of Computer Application",
    from: "Jun 2020",
    to: "Jun 2023",
    grade: "7.68 of 10 GPA",
    detail:
      "Vice President of the student council from August 2021 to September 2022, and of the cultural club. Orator's club, college magazine.",
  },
];

export const quotes: Quote[] = [
  {
    body:
      "He started as a website developer, took on a data engineer role, built APIs for us. He performed beautifully. When we assigned him his first labelling and machine learning project, he came back not only with a solution but alternative approaches, pros and cons, and all documented well.",
    /* Spelling confirmed by Tushar and deliberately left as it is.
       docs/CV-DATA.md records "Dr. Vinay Mehendiratta" in its final section;
       that is a different surname, not a typo to propagate. Do not "correct"
       this to match the doc. */
    name: "Vinay Mehendi, PhD",
    avatar: { src: "/people/vinay-mehendi.webp", alt: "Vinay Mehendi" },
    role: "Chief Executive, OceanFrogs",
    date: "Sep 2023",
    relationship: "Senior to Tushar at OceanFrogs",
  },
  {
    body:
      "He not only delivered on assigned responsibilities but regularly went beyond expectations, investing additional time to understand underlying systems and improve solution quality.",
    name: "Joel Joseph Joy",
    avatar: { src: "/people/joel-joseph-joy.webp", alt: "Joel Joseph Joy" },
    role: "Azure and Databricks Engineer",
    date: "Mar 2026",
    relationship: "Managed Tushar directly at Appsatile",
  },
  {
    body:
      "Excellent skills at building data pipelines, REST APIs and Docker. A great team player who communicates effectively and shares knowledge generously.",
    name: "Srujan P",
    avatar: { src: "/people/srujan-p.webp", alt: "Srujan P" },
    role: "Product and Engineering Manager, OceanFrogs",
    date: "Sep 2023",
    relationship: "Managed Tushar directly at OceanFrogs",
  },
  {
    body:
      "We were faced with the complex challenge of implementing end-to-end encryption, particularly how to securely store and manage encryption keys. He devised an elegant solution that balanced security with usability: storing public keys on our servers while keeping private keys on users' local devices.",
    name: "Suleiman Muhammad Sabo",
    avatar: { src: "/people/suleiman-muhammad-sabo.webp", alt: "Suleiman Muhammad Sabo" },
    role: "Cybersecurity researcher",
    date: "Mar 2024",
    relationship: "Worked on the same team",
  },
  {
    body:
      "An excellent developer and data engineer with extensive experience in data scraping, data mining, data labelling, data analytics and ML. Very proactive in taking up problems and coming up with novel solutions for them.",
    name: "Pranjal Upadhyaya",
    avatar: { src: "/people/pranjal-upadhyaya.webp", alt: "Pranjal Upadhyaya" },
    role: "Software Development Engineer",
    date: "Nov 2023",
    relationship: "Worked on the same team",
  },
];

export interface LedgerEntry {
  name: string;
  year: string;
  note: string;
  stack: string;
  href?: string;
  /**
   * Optional, because a status word sitting beside a GitHub link reads as
   * GitHub's own flag. "Archived" in particular means the repository is
   * archived on GitHub; do not use it to mean "finished". When nothing true
   * can be said, say nothing: the year and the note already carry the state.
   */
  status?: Status;
}

export const ledger: LedgerEntry[] = [
  {
    name: "wayfinder",
    year: "2026",
    note: "Guided space exploration for Samsung Galaxy XR, built on real Mars and Moon terrain. 72 fps on device.",
    stack: "Unity 6, OpenXR, C#",
    href: "https://github.com/laadtushar/wayfinder",
    status: "building",
  },
  {
    name: "rust-pair-teach",
    year: "2026",
    note: "A VS Code tutor for Rust that refuses to write your code and gives tiered hints instead.",
    stack: "TypeScript, VS Code API",
    href: "https://github.com/laadtushar/rust-pair-teach",
    status: "building",
  },
  {
    name: "end-to-end-encrypted-chat",
    year: "2024",
    note: "Asymmetric key management with private keys held on device. Written up as a paper on scalable chat encryption.",
    stack: "Vite, Firebase, WebCrypto",
    href: "https://github.com/laadtushar/end-to-end-encrypted-chat-app",
    status: "shipped",
  },
  {
    name: "llm-job-intent-classifier",
    year: "2024",
    note: "The MSc dissertation. Labels job descriptions with intent, required technologies and team shape; compares LLaMA 3 against GPT-4o and fine-tunes OpenAI models on the task.",
    stack: "Python, LLaMA 3, GPT-4o",
    href: "https://github.com/laadtushar/LLM-Driven-Identification-of-Job-Intent-Technologies-and-Teams",
  },
  {
    name: "spark-streaming-job-market",
    year: "2026",
    note: "Lambda architecture over live job postings, hot path to Redis and cold path to Parquet.",
    stack: "PySpark, Kafka, Redis",
    href: "https://github.com/laadtushar/spark-streaming-job-market",
  },
  {
    name: "fact-check-pro",
    year: "2026",
    note: "A packaged agent skill for verifying claims against sources, with a report linter.",
    stack: "Markdown, Python",
    href: "https://github.com/laadtushar/fact-checker-AI-Skill",
    status: "shipped",
  },
];

export const publication = {
  title: "Advancing Chat Security: Asymmetric Encryption for Scalable Web Applications",
  note: "Written alongside the end-to-end encrypted chat project.",
};

export interface Article {
  title: string;
  blurb: string;
  where: string;
  date: string;
  href: string;
}

/** Real, published, with real reach. Not a placeholder list. */
export const writing: Article[] = [
  {
    title: "I Was the Kid the School Wanted to Get Rid Of",
    blurb:
      "Indian schools are good at marketing the children they invested in, and much less honest about the ones they wrote off early.",
    where: "LinkedIn",
    date: "May 2026",
    href: "https://www.linkedin.com/pulse/i-kid-school-wanted-get-rid-tushar-laad-0rige/",
  },
  {
    title: "When AI Arrives at Work",
    blurb:
      "Why some engineers ran toward LLMs and others stepped back, and why both readings of the risk are defensible.",
    where: "LinkedIn",
    date: "Mar 2026",
    href: "https://www.linkedin.com/pulse/when-ai-arrives-work-why-some-engineers-run-toward-others-tushar-laad-jlxze/",
  },
  {
    title: "Innovation, Ethics, and Urgency",
    blurb:
      "If a cure took five years without regulation and fifteen with it, is the delay the ethical choice or the unethical one?",
    where: "Medium",
    date: "Mar 2026",
    href: "https://tusharlaad.medium.com/innovation-ethics-and-urgency-should-the-speed-of-progress-be-an-ethical-question-1fc5cca7c51e",
  },
];

export interface LinkedInPost {
  /** Full URN, e.g. "urn:li:ugcPost:74559...". The embed URL derives from it. */
  urn: string;
  /** Post date, decoded from the timestamp LinkedIn encodes in the id. */
  date: string;
  /** Iframe height LinkedIn's embed code specifies for this post. */
  height: number;
}

/**
 * LinkedIn posts, embedded on demand. The rows render natively in the site's
 * own type; the official iframe only loads when a reader asks for it, because
 * seven third-party iframes on page load would fail the performance budget
 * and clash with everything the design contract says. Dates come from the
 * timestamp encoded in each post id, not from memory.
 */
export const linkedinPosts: LinkedInPost[] = [
  { urn: "urn:li:ugcPost:7455919976303120384", date: "May 2026", height: 602 },
  { urn: "urn:li:ugcPost:7437048197098827778", date: "Mar 2026", height: 620 },
  { urn: "urn:li:share:7428461908850204672", date: "Feb 2026", height: 559 },
  { urn: "urn:li:share:7428423483094827008", date: "Feb 2026", height: 621 },
  { urn: "urn:li:ugcPost:7417468446755549184", date: "Jan 2026", height: 620 },
  { urn: "urn:li:ugcPost:7395013997345009665", date: "Nov 2025", height: 620 },
  { urn: "urn:li:ugcPost:6979881000424124416", date: "Sep 2022", height: 570 },
];

export function productBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
