export const heroVisualStyles = {
  wrapper: "relative mx-auto hidden w-full max-w-md md:block lg:mx-0 lg:max-w-none",
  stage: "relative aspect-[16/12] w-full",
} as const;

export const heroShotStyles = {
  link: "ink-shadow group absolute block overflow-hidden rounded-lg border border-border bg-surface transition-transform duration-300 hover:z-30 hover:-translate-y-1 focus-visible:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
  image: "h-auto w-full",
  positions: [
    "bottom-0 left-0 z-20 w-[78%] lg:w-[85%]",
    "right-0 top-0 z-10 w-[68%] lg:w-[75%]",
  ],
} as const;
