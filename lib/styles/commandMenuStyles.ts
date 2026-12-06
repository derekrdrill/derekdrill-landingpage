export const commandMenuStyles = {
  trigger:
    "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-sm text-muted transition-colors duration-300 hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  triggerIcon: "text-sm",
  triggerKbd:
    "hidden rounded border border-border px-1.5 py-0.5 font-mono text-[11px] leading-none text-muted-foreground sm:inline",
  dialog:
    "command-dialog m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-h-[70vh] overflow-hidden rounded-2xl border border-border bg-surface-elevated p-0 text-foreground shadow-2xl",
  panel: "flex max-h-[70vh] flex-col",
  inputRow: "flex items-center gap-3 border-b border-border px-4",
  inputIcon: "text-sm text-muted-foreground",
  input:
    "h-14 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none",
  escKbd:
    "rounded border border-border px-1.5 py-0.5 font-mono text-[11px] leading-none text-muted-foreground",
  list: "flex-1 overflow-y-auto p-2",
  groupLabel:
    "px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground",
  option:
    "flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm",
  optionIdle: "text-foreground",
  optionActive: "bg-foreground text-background",
  optionHint: "truncate text-xs opacity-70",
  empty: "px-3 py-10 text-center text-sm text-muted",
  footer:
    "flex items-center justify-between gap-4 border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground",
  status: "text-accent",
} as const;
