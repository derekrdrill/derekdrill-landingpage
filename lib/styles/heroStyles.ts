export const heroStyles = {
  section: "relative w-full",
  container:
    "mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 md:grid-cols-2 md:gap-8 md:px-8 lg:gap-12 lg:pb-20 lg:pt-20",
} as const;

export const heroContentStyles = {
  wrapper: "flex flex-col items-start gap-5",
  availability:
    "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted",
  availabilityDot: "h-2 w-2 rounded-full bg-emerald-600",
  greeting: "font-display text-base italic text-muted",
  heading:
    "font-display text-4xl font-medium tracking-tight text-foreground lg:text-5xl",
  role: "text-lg font-medium text-foreground",
  description: "max-w-md text-pretty text-base leading-relaxed text-muted",
} as const;

export const heroActionsStyles = {
  wrapper: "flex flex-wrap items-center gap-3 pt-1",
} as const;

export const heroButtonStyles = {
  base: "group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  variant: {
    primary:
      "bg-foreground text-background hover:bg-accent hover:text-accent-foreground",
    secondary:
      "border border-border text-foreground hover:border-foreground/60",
  },
  icon: "text-xs transition-transform duration-300 group-hover:translate-x-0.5",
} as const;
