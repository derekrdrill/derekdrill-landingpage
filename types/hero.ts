import type { ButtonVariant } from "@/types/button";

export type HeroAction = {
  readonly label: string;
  readonly href: string;
  readonly variant: ButtonVariant;
  readonly external?: boolean;
  /** Public path that must exist for the action to render (e.g. a résumé PDF). */
  readonly requiresAsset?: string;
};
