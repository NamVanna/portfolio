/**
 * Social profiles.
 *
 * Paste the full public profile URL into `url` for each network.
 * Links with an empty `url` are hidden from the hero/footer icons and shown
 * as plain text (not clickable) in the contact section — nothing is guessed.
 */
export type SocialKey = "github" | "linkedin" | "x" | "telegram";

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  url: string;
}

export const socialLinks: SocialLink[] = [
  {
    key: "github",
    label: "GitHub",
    handle: "vannabbu",
    url: "", // e.g. "https://github.com/<your-username>"
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "VANNA NAM",
    url: "", // e.g. "https://www.linkedin.com/in/<your-profile-id>"
  },
  {
    key: "x",
    label: "X",
    handle: "Vanna",
    url: "", // e.g. "https://x.com/<your-handle>"
  },
  {
    key: "telegram",
    label: "Telegram",
    handle: "@namvanna",
    url: "https://t.me/namvanna", // public username link only — never a phone number
  },
];

export const configuredSocials = socialLinks.filter((link) => link.url.trim() !== "");
