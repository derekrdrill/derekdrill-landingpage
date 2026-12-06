export const experienceStyles = {
  draftNotice:
    "mb-6 rounded-md border border-dashed border-accent/60 px-3 py-2 text-xs text-accent",
  list: "flex flex-col",
} as const;

export const experienceRoleStyles = {
  entry:
    "grid grid-cols-1 gap-4 border-b border-border py-10 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-10",
  aside: "flex flex-col gap-1",
  period: "text-xs text-muted-foreground",
  title: "text-base font-semibold text-foreground",
  company: "text-sm text-muted",
  body: "flex flex-col gap-6",
  summary: "text-pretty text-base leading-relaxed text-foreground",
  highlights: "flex flex-col gap-5",
  highlight: "flex flex-col gap-1",
  highlightHeader: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
  highlightTitle: "text-sm font-semibold text-foreground",
  highlightStatus: "text-xs text-muted-foreground",
  highlightText: "text-pretty text-sm leading-relaxed text-muted",
  highlightLink:
    "inline-flex w-fit items-center gap-1.5 rounded-sm text-sm text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  highlightLinkIcon: "text-[0.65rem]",
  outcomes: "flex flex-wrap gap-x-10 gap-y-3",
  outcome: "flex flex-col-reverse justify-end",
  outcomeMetric: "text-xl font-semibold text-foreground",
  outcomeLabel: "text-xs text-muted-foreground",
} as const;

export const earlierRolesStyles = {
  wrapper:
    "grid grid-cols-1 gap-4 pt-10 sm:grid-cols-[11rem_1fr] sm:gap-10",
  heading: "text-xs font-medium text-muted-foreground",
  list: "flex flex-col gap-2",
  item: "flex flex-col gap-x-3 text-sm sm:flex-row sm:items-baseline",
  role: "text-foreground",
  company: "text-muted",
  period: "text-xs text-muted-foreground sm:ml-auto",
} as const;
