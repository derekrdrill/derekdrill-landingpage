export const headerStyles = {
  root: "site-header sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70",
  inner:
    "relative mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 lg:h-[4.5rem] lg:px-8",
  navWrapper: "ml-auto hidden md:flex",
  actions: "ml-auto flex shrink-0 items-center gap-2 md:ml-2",
} as const;

export const headerBrandStyles = {
  link: "group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
  monogram:
    "flex h-9 w-9 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold italic text-background transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground",
  name: "hidden items-baseline gap-1.5 sm:flex",
  first: "text-base font-semibold tracking-tight text-foreground",
  last: "text-base font-medium tracking-tight text-muted transition-colors duration-300 group-hover:text-foreground",
} as const;

export const headerNavStyles = {
  list: "flex items-center gap-1",
} as const;

export const headerNavLinkStyles = {
  link: "nav-link rounded-md px-3.5 py-1.5 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
} as const;

export const headerIconButtonStyles = {
  button:
    "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  icon: "text-sm",
} as const;

export const headerCtaButtonStyles = {
  link: "group hidden h-10 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-[transform,background-color,color] duration-300 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] sm:inline-flex",
  icon: "text-xs transition-transform duration-300 group-hover:translate-y-px",
} as const;
