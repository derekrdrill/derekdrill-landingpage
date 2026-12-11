export const aboutStyles = {
  layout: "grid grid-cols-1 items-start gap-8 sm:grid-cols-[11rem_1fr] sm:gap-10",
  textColumn: "flex max-w-2xl flex-col gap-4",
  paragraph: "text-pretty text-base leading-relaxed text-muted",
  lookingFor: "mt-8 flex max-w-2xl flex-col gap-3",
  lookingForHeading: "text-sm font-medium text-foreground",
  lookingForList: "flex list-disc flex-col gap-2 pl-5 text-pretty text-sm leading-relaxed text-muted",
} as const;

export const aboutPortraitStyles = {
  figure: "flex flex-col gap-2",
  frame:
    "group relative aspect-square w-40 overflow-hidden rounded-lg border border-border bg-surface sm:w-44",
  photo:
    "h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0 group-active:opacity-0",
  monogram:
    "flex h-full w-full items-center justify-center font-display text-5xl font-medium italic text-accent transition-opacity duration-500 group-hover:opacity-0 group-active:opacity-0",
  bitmoji:
    "absolute inset-0 h-full w-full object-contain p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100",
  caption: "text-xs text-muted-foreground",
} as const;

export const stackStyles = {
  wrapper: "mt-12 flex flex-col gap-4",
  heading: "text-lg font-semibold text-foreground",
  grid: "grid grid-cols-1 gap-6 sm:grid-cols-3",
  group: "flex flex-col gap-2",
  groupLabel: "text-sm font-medium text-foreground",
  list: "flex flex-wrap gap-1.5",
  item: "rounded-full border border-border px-2.5 py-0.5 text-xs text-muted",
} as const;
