import type { Project } from "@/types/project";
import type { SectionCopy } from "@/types/section";

export const workSection: SectionCopy = {
  title: "Work",
  subtitle: "Personal projects I design, build, and maintain.",
};

export const moreWorkHeading = "More projects";

export const projects: readonly Project[] = [
  {
    slug: "nba-everything",
    name: "NBA Everything",
    title: "NBA stats platform with a custom API",
    summary:
      "Box scores, schedules, and season trends for all 30 teams, backed by a Node API I built with caching and AI game recaps.",
    featured: true,
    order: 1,
    year: "2025 to present",
    role: "Design, front end, API",
    media: {
      type: "image",
      src: "/projects/nba-everything.jpg",
      alt: "NBA Everything home page listing all 30 teams by conference and division",
      width: 1440,
      height: 900,
    },
    tags: ["Next.js", "TypeScript", "React Query", "Zustand", "Node / Express"],
    links: [
      { type: "live", href: "https://nba-everything.vercel.app/" },
      { type: "source", href: "https://github.com/derekrdrill/nba-everything" },
      {
        type: "source",
        href: "https://github.com/derekrdrill/nba-everything-api",
        label: "API source",
      },
    ],
    caseStudy: {
      problem:
        "NBA data is split across providers, rate-limited, and missing derived stats like team averages. I wanted a fast product on top of it, not a thin API wrapper.",
      approach:
        "A Next.js front end plus a separate Express + TypeScript API. The API merges Ball Don't Lie and SportsDataIO data, computes derived stats, and caches responses in memory and Memcachier. AI game recaps are generated once with LangChain and OpenAI and stored in MongoDB.",
      decisions: [
        "The UI only talks to my API, never to rate-limited providers.",
        "Two cache layers so a server restart doesn't mean a cold cache.",
        "Each AI recap is generated once and stored, so there's no repeat LLM cost.",
        "React Query for server state, Zustand for UI state.",
      ],
      outcomes: [
        "All 30 teams, box scores, and season trends in one searchable UI with ⌘K search.",
        "Components documented in Storybook and tested with Vitest, Testing Library, and Playwright.",
      ],
    },
  },
  {
    slug: "vizstro",
    name: "Vizstro",
    title: "Local-first visual regression for Storybook",
    summary:
      "A Storybook visual testing CLI with a bistro voice: Chef Vizcenzo, Sous Tess, and Diffany the Expo. Local-first, and the same sync → diff → report loop is what you run in GitHub Actions. Public 0.3 — the kitchen works; treat the CLI and CI workflow as beta until 1.0.",
    featured: true,
    order: 2,
    year: "2025 to present",
    role: "Design, CLI, and report UI",
    media: {
      type: "image",
      src: "/projects/vizstro-report.jpg",
      alt: "Vizstro Diffany report with a Changed Button story open on the Slider comparison view",
      width: 1440,
      height: 900,
    },
    tags: ["TypeScript", "Playwright", "Storybook", "Next.js", "pnpm"],
    links: [
      {
        type: "live",
        href: "https://www.npmjs.com/package/@vizstro/cli",
        label: "npm",
      },
      { type: "docs", href: "https://vizstrodocs.vercel.app/docs" },
      { type: "source", href: "https://github.com/derekrdrill/vizstro" },
    ],
    caseStudy: {
      problem:
        "Hosted visual regression tools are powerful, but teams often want baselines in git, a local workflow, and a report they can open without sending screenshots to a third party. Playwright screenshot flows get you partway there, then leave you stitching together classification, review UI, and CI yourself. I wanted a kitchen you actually own.",
      approach:
        "A pnpm monorepo CLI (`@vizstro/cli`) framed as a bistro. Chef Vizcenzo handles init and config, Sous Tess syncs baselines from a git ref and diffs Playwright captures of Storybook stories, and Diffany the Expo plates a static report with slider, side-by-side, and expected vs actual views. The names are optional CLI color; the roles match the packages.",
      decisions: [
        "Local-first: there is no Vizstro cloud. The same CLI runs on a laptop and in CI.",
        "Classify results as added, changed, removed, or errored so a missing baseline is a reviewable new story, not a red failure.",
        "Document a GitHub Actions loop: viz sync, viz diff as a gate, upload the static Diffany report as a workflow artifact. Reviewers open the zip — there is no hosted preview or PR comment yet.",
        "Bistro mode is the default CLI voice, and it can be turned off. The metaphor stays in the terminal, not in the review UI.",
      ],
      outcomes: [
        "Published on npm as `@vizstro/cli` 0.3.0, with companion packages for core, capture, and the report UI. Still 0.x — beta until 1.0.",
        "Unit and Storybook-backed component tests cover classification, report entry building, and Diffany variants.",
      ],
      docs: [
        {
          title: "Vizstro docs",
          href: "https://vizstrodocs.vercel.app/docs",
          description: "Install, commands, GitHub Actions, and reading the Diffany report.",
        },
      ],
    },
  },
  {
    slug: "find-cocktails",
    name: "Find Cocktails",
    title: "Cocktail search and discovery",
    summary:
      "Search 600+ cocktails by name, glass, or ingredient, or browse by spirit.",
    featured: true,
    order: 3,
    year: "2025 to present",
    role: "Design & front end",
    media: {
      type: "image",
      src: "/projects/find-cocktails.jpg",
      alt: "Find Cocktails home page with a neon Cocktail Finder sign, search bar, and spirit categories",
      width: 1440,
      height: 900,
    },
    tags: ["Next.js", "TypeScript", "React Query", "Radix UI", "Tailwind CSS"],
    links: [
      { type: "live", href: "https://find-cocktails.vercel.app/" },
      { type: "source", href: "https://github.com/derekrdrill/the-cocktail-app" },
    ],
    caseStudy: {
      problem:
        "Recipe sites bury the answer under ads and slow pages. I wanted one search box that gets you to a recipe fast.",
      approach:
        "Next.js and TypeScript, with React Query caching API responses and Zustand holding search state. The UI uses Radix primitives and cmdk, styled with Tailwind and class-variance-authority.",
      decisions: [
        "One search box with a 'search by' selector instead of separate search pages.",
        "Radix for dialogs and menus, so focus and keyboard handling are built in.",
        "A CVA variant system to keep components consistent.",
      ],
      outcomes: [
        "600+ recipes searchable by name, glass, or ingredient.",
        "Browse by spirit or through a full A to Z directory.",
      ],
    },
  },
  {
    slug: "morning-dough",
    name: "Morning Dough",
    title: "Donut shop storefront",
    summary:
      "Donut shop storefront with a menu, cart, rewards, and Square payments.",
    featured: false,
    order: 4,
    year: "2023",
    role: "Design & front end",
    media: {
      type: "image",
      src: "/projects/morning-dough.jpg",
      alt: "Morning Dough rewards page with a sprinkled donut and coffee cup",
      width: 1440,
      height: 900,
    },
    tags: ["Next.js", "TypeScript", "Styled Components", "Square"],
    links: [
      { type: "live", href: "https://morning-dough.vercel.app/" },
      { type: "source", href: "https://github.com/derekrdrill/donut-shop-frontend" },
    ],
  },
];
