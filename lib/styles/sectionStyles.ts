export const sectionStyles = {
  section: "relative w-full scroll-mt-20 py-16 lg:py-20",
  container: "mx-auto max-w-5xl px-6 lg:px-8",
  body: "mt-8 lg:mt-10",
} as const;

export const sectionHeaderStyles = {
  wrapper: "flex max-w-2xl flex-col gap-2",
  title:
    "font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl",
  subtitle: "text-pretty text-base leading-relaxed text-muted",
} as const;
