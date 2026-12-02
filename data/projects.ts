/**
 * Featured projects.
 *
 * HONESTY RULES
 *  - Only mark a feature `implemented` once it really works.
 *    Everything else stays `planned` and is labelled as such on the site.
 *  - Optional fields left empty ("" / [] / undefined) are hidden, never faked.
 *
 * TODO (Nam): fill in stack, architecture, repo/demo URLs and screenshots.
 */
export type FeatureStatus = "implemented" | "planned";
export type ProjectVisual = "diff" | "records" | "chat";

export interface ProjectFeature {
  label: string;
  status: FeatureStatus;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string[];
  /** Screenshot in /public/projects, e.g. "/projects/api-learning-platform.png". */
  image?: string;
  imageAlt?: string;
  /** Illustration shown when no screenshot is provided. */
  visual: ProjectVisual;
  stack: string[];
  features: ProjectFeature[];
  /** Short notes about the real architecture, database design, etc. */
  architecture: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "api-learning-platform",
    title: "API Learning Platform",
    category: "Developer learning platform",
    summary:
      "A developer-focused platform that helps people understand API concepts and compare code changes side by side.",
    description: [
      "An API Learning Platform with Code Comparison. The goal is to make API concepts easier to understand by pairing organized learning content with tools that show exactly how code changes.",
      "It is designed for developers who learn best by reading explanations and then seeing the difference between two versions of an implementation.",
    ],
    visual: "diff",
    stack: [], // TODO: e.g. ["Next.js", "TypeScript", "Spring Boot", "MySQL"]
    features: [
      { label: "API learning resources", status: "implemented" },
      { label: "Code comparison", status: "implemented" },
      { label: "Code change visualization", status: "planned" },
      { label: "API documentation", status: "planned" },
      { label: "Organized learning content", status: "planned" },
    ],
    architecture: [], // TODO: describe frontend/backend split, data model, etc.
    repoUrl: "",
    demoUrl: "",
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    category: "Backend & data management",
    summary:
      "A system designed to manage hospital-related information and workflows, with a focus on backend structure and database design.",
    description: [
      "A Hospital Management System designed to manage hospital-related information and workflows.",
      "The project focuses on backend functionality: how the data is modelled, how modules relate to each other, and how the system architecture keeps those workflows organized.",
    ],
    visual: "records",
    stack: [], // TODO: e.g. ["Java", "Spring Boot", "MyBatis", "MySQL"]
    features: [
      // Mark each module "implemented" only once it exists.
      { label: "Patient management", status: "planned" },
      { label: "Doctor management", status: "planned" },
      { label: "Appointment management", status: "planned" },
      { label: "Medical records", status: "planned" },
      { label: "Administrative management", status: "planned" },
    ],
    architecture: [], // TODO: system architecture, database design, key backend flows
    repoUrl: "",
    demoUrl: "",
  },
  {
    slug: "ai-question-answer-system",
    title: "AI Question & Answer System",
    category: "AI application · Spring AI",
    summary:
      "An AI-powered Q&A application built with Spring AI, letting users ask questions and receive AI-generated answers through an interactive interface.",
    description: [
      "An AI-powered Question & Answer application built with Spring AI. Users ask questions and receive AI-generated responses through an interactive interface.",
      "The project explores how the frontend, the Spring backend and AI services fit together — from sending a prompt to streaming a useful answer back to the user.",
    ],
    visual: "chat",
    stack: ["Java", "Spring Boot", "Spring AI"], // TODO: add frontend, model provider, vector store if used
    features: [
      { label: "AI-powered question answering", status: "implemented" },
      { label: "Spring AI integration", status: "implemented" },
      { label: "Chat interface", status: "implemented" },
      { label: "Conversational context", status: "planned" },
      { label: "Prompt engineering", status: "planned" },
      { label: "RAG / document-based question answering", status: "planned" },
    ],
    architecture: [], // TODO: frontend ↔ backend ↔ AI service flow
    repoUrl: "",
    demoUrl: "",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
