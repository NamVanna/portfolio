export type AsoIcon = "fundamentals" | "keywords" | "copy" | "listing" | "search" | "discover";

export interface AsoTopic {
  title: string;
  description: string;
  icon: AsoIcon;
}

export const asoIntro =
  "Alongside web development, I have basic knowledge of App Store Optimization (ASO) and how mobile applications can improve their discoverability in app stores.";

export const asoTopics: AsoTopic[] = [
  {
    title: "ASO fundamentals",
    description: "How app stores rank and surface apps to users.",
    icon: "fundamentals",
  },
  {
    title: "Keyword optimization",
    description: "Finding the terms people actually search for.",
    icon: "keywords",
  },
  {
    title: "Title & description",
    description: "Writing clear titles and descriptions that convert.",
    icon: "copy",
  },
  {
    title: "Listing presentation",
    description: "Making a store listing easy to scan and trust.",
    icon: "listing",
  },
  {
    title: "Search visibility",
    description: "How metadata affects where an app appears.",
    icon: "search",
  },
  {
    title: "App discoverability",
    description: "Helping the right users find the right app.",
    icon: "discover",
  },
];
