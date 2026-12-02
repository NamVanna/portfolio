export type InterestArt = "chess" | "cube" | "reading" | "research";

export interface Interest {
  title: string;
  description: string;
  art: InterestArt;
}

export const interests: Interest[] = [
  {
    title: "Chess",
    description: "Strategic thinking, planning, and problem-solving.",
    art: "chess",
  },
  {
    title: "Rubik's Cube",
    description: "Logical thinking, patterns, and algorithmic problem-solving.",
    art: "cube",
  },
  {
    title: "Reading",
    description: "Learning new concepts and expanding knowledge.",
    art: "reading",
  },
  {
    title: "Technology Research",
    description: "Exploring emerging technologies, software architecture, and development trends.",
    art: "research",
  },
];
