export type SocialId = "github" | "linkedin" | "email";

export type SocialLink = {
  readonly id: SocialId;
  readonly label: string;
  readonly href: string;
};
