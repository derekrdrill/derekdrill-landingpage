export const workStyles = {
  featuredList: "flex flex-col gap-14",
  moreWrapper: "mt-16 flex flex-col gap-6",
  moreHeading: "text-lg font-semibold text-foreground",
  moreGrid: "grid grid-cols-1 gap-8 sm:grid-cols-2",
} as const;

export const projectMediaStyles = {
  frame:
    "ink-shadow group/media relative block overflow-hidden rounded-lg border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
  media:
    "h-auto w-full transition-transform duration-500 ease-out group-hover/media:scale-[1.02]",
} as const;

export const featuredCardStyles = {
  card: "grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10",
  content: "flex flex-col gap-3",
  name: "font-display text-2xl font-medium tracking-tight text-foreground",
  summary: "text-pretty text-base leading-relaxed text-muted",
} as const;

export const compactCardStyles = {
  card: "flex flex-col gap-4",
  body: "flex flex-col gap-1.5",
  name: "text-lg font-semibold text-foreground",
  summary: "text-sm leading-relaxed text-muted",
} as const;

export const projectTagsStyles = {
  list: "flex flex-wrap gap-1.5",
  tag: "rounded-full border border-border px-2.5 py-0.5 text-xs text-muted",
} as const;

export const projectLinksStyles = {
  list: "flex flex-wrap items-center gap-x-5 gap-y-2 pt-1",
  primary:
    "group/link inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  link: "inline-flex items-center gap-2 rounded-sm text-sm font-medium text-muted underline-offset-4 transition-colors duration-300 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  icon: "text-xs transition-transform duration-300 group-hover/link:translate-x-0.5",
} as const;
