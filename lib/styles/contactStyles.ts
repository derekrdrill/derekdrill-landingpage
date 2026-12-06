export const contactStyles = {
  layout: "flex flex-col gap-6",
  row: "flex flex-wrap items-center gap-4",
  email:
    "rounded-sm text-lg font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-xl",
} as const;

export const contactSchedulerStyles = {
  wrapper: "flex flex-col gap-4",
  row: "flex flex-wrap items-center gap-3",
  prompt: "text-sm text-muted",
  toggle:
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors duration-300 hover:border-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  embed: "overflow-hidden rounded-lg border border-border bg-surface-elevated",
} as const;
