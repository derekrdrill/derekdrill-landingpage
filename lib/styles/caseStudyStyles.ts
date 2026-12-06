export const caseStudyStyles = {
  main: "flex flex-1 flex-col",
  container: "mx-auto w-full max-w-3xl px-6 lg:px-8",
  back: "inline-flex items-center gap-2 rounded-sm text-sm text-muted transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  header: "flex flex-col gap-4 pb-8 pt-10 lg:pt-14",
  title:
    "font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl",
  summary: "text-pretty text-base leading-relaxed text-muted sm:text-lg",
  media: "pb-12",
} as const;

export const caseStudyFactsStyles = {
  list: "grid grid-cols-1 gap-4 border-y border-border py-4 text-sm sm:grid-cols-3",
  item: "flex flex-col gap-1",
  term: "text-xs text-muted-foreground",
  value: "text-foreground",
} as const;

export const caseStudyBodyStyles = {
  wrapper: "flex flex-col gap-10 pb-16",
  block: "flex flex-col gap-3",
  heading: "text-lg font-semibold text-foreground",
  paragraph: "text-pretty text-base leading-relaxed text-muted",
  list: "flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-muted marker:text-accent",
  docsList: "flex flex-col divide-y divide-border border-y border-border",
  docsLink:
    "group flex flex-col gap-1 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  docsTitle:
    "inline-flex items-center gap-2 text-base font-medium text-foreground transition-colors duration-300 group-hover:text-accent",
  docsIcon: "text-xs text-muted-foreground",
  docsDescription: "text-sm text-muted",
} as const;

export const caseStudyNextStyles = {
  wrapper: "border-t border-border py-10",
  link: "group inline-flex flex-col gap-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
  label: "text-xs text-muted-foreground",
  name: "inline-flex items-center gap-3 font-display text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent",
  icon: "text-base transition-transform duration-300 group-hover:translate-x-1",
} as const;
