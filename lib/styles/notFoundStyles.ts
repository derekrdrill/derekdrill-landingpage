export const notFoundStyles = {
  main: "flex flex-1 items-center",
  container:
    "mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-20 text-center",
  image: "h-40 w-40",
  title: "font-display text-3xl font-medium tracking-tight text-foreground",
  description: "text-base text-muted",
  link: "mt-2 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors duration-300 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
} as const;
