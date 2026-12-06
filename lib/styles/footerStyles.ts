export const footerStyles = {
  root: "w-full border-t border-border",
  inner:
    "mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8",
  tagline: "font-display italic",
  meta: "flex items-center gap-5",
  link: "rounded-sm underline-offset-4 transition-colors duration-300 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
} as const;
