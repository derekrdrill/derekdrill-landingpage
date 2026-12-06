import type { EarlierRole, ExperienceRole } from "@/types/experience";
import type { SectionCopy } from "@/types/section";

export const experienceConfig = {
  enabled: true,
  previewInDevelopment: true,
} as const;

export const experienceSection: SectionCopy = {
  title: "Experience",
  subtitle: "Most of this lives behind logins, so I've linked what's public.",
};

export const experienceLabels = {
  outcomes: "Results",
  earlier: "Earlier",
  draftNotice:
    "Draft preview (development only). Set experienceConfig.enabled to true in lib/constants/experience.ts to publish.",
} as const;

export const experienceRoles: readonly ExperienceRole[] = [
  {
    id: "renuity",
    title: "Lead UI Engineer",
    company: "Renuity",
    period: "2026 to present",
    summary:
      "I lead frontend architecture and standards across our web apps, and my role reaches into cloud delivery, UI design, and product planning alongside business and product partners.",
    highlights: [
      {
        title: "Landing page platform",
        description:
          "Partnered with marketing to consolidate 200+ WordPress landing pages into 75, then built a Next.js and Sanity page builder with a branded component library. I also led discovery and component design, so the new pages are faster, consistent, and give marketing the freedom to launch campaigns as needed.",
        link: { href: "https://renuityhome.com/0/onetotrust", label: "One to Trust campaign" },
      },
      {
        title: "Repeat-customer scheduling",
        description:
          "An SMS rebooking app for past customers, and the first app on our modern stack: Next.js, Zustand, and TanStack Query on Azure, with Docker, GitHub Actions, PR preview environments, and Vitest, Storybook, and Playwright BDD tests. Its patterns now guide the apps that followed.",
      },
      {
        title: "Orbt",
        status: "Launching early 2027",
        description:
          "A phased modernization of our lead-management and call-center software, starting with scheduling and overbooking, delivered as a standalone app plus a widget inside the existing tool. I built on product's prototypes and our established design language, then partnered with our new lead designer to refine the UI and build out the Figma library.",
      },
    ],
    outcomes: [
      { metric: "4–6 wks", label: "Typical kickoff to production" },
      { metric: "200+ → 75", label: "Landing pages consolidated" },
    ],
  },
  {
    id: "rvo-health",
    title: "Senior Software Engineer",
    company: "RVO Health",
    period: "2023 to 2026",
    summary:
      "Primary UI engineer on healthcare client products, and the release owner for versioning and stakeholder release notes.",
    highlights: [
      {
        title: "UnitedHealthcare call center tool",
        description:
          "Helped build an internal tool that gives call-center agents a customer's coverage, prescriptions, doctors, eligible benefits, and recent activity across UHC apps before the conversation starts. It went from kickoff to production in 2.5 months and contributed to a 21% increase in Medicare plan bookings through the call center.",
      },
      {
        title: "UnitedHealthcare Find Medicare",
        status: "No longer live",
        description:
          "Contributed heavily to the plan search and matching flow RVO Health built for UHC, helping prospective Medicare members find a plan that fits.",
      },
      {
        title: "Novant Health Physician Finder",
        description: "Primary UI developer for Novant Health's provider search and online scheduling.",
        link: { href: "https://www.novanthealth.org/pf", label: "novanthealth.org/pf" },
      },
    ],
    outcomes: [
      { metric: "21%", label: "Lift in call-center Medicare bookings" },
      { metric: "2.5 mo", label: "Kickoff to production" },
    ],
  },
];

export const earlierRoles: readonly EarlierRole[] = [
  { title: "Senior Software Engineer", company: "Lowe's", period: "2022 to 2023" },
  { title: "Front-End & BI Developer", company: "IMPLAN", period: "2021 to 2022" },
  { title: "Business Solutions Consultant", company: "Softdocs", period: "2019 to 2021" },
  { title: "Web Application Developer", company: "BAE Systems", period: "2017 to 2019" },
];
