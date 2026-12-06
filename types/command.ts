export type CommandAction =
  | { readonly type: "navigate"; readonly href: string; readonly external?: boolean }
  | { readonly type: "toggle-theme" }
  | { readonly type: "copy"; readonly value: string };

export type CommandItem = {
  readonly id: string;
  readonly label: string;
  readonly group: string;
  readonly hint?: string;
  readonly keywords?: readonly string[];
  readonly action: CommandAction;
};
