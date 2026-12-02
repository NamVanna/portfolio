/**
 * Technical skills.
 *
 * level:
 *  - "practical" → used hands-on in projects or coursework
 *  - "familiar"  → studied and tried; basic working knowledge
 *  - "learning"  → currently learning / early exploration
 *
 * Adjust each level so it honestly reflects your experience.
 */
export type SkillLevel = "practical" | "familiar" | "learning";

export type SkillIcon =
  | "frontend"
  | "backend"
  | "database"
  | "architecture"
  | "messaging"
  | "ai"
  | "devops"
  | "mobile";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIcon;
  summary: string;
  skills: Skill[];
}

export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  practical: { label: "Practical", description: "Used hands-on in projects" },
  familiar: { label: "Familiar", description: "Studied with basic working knowledge" },
  learning: { label: "Learning", description: "Currently exploring" },
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "frontend",
    summary: "Interfaces that are fast, accessible and pleasant to use.",
    skills: [
      { name: "Next.js", level: "practical" },
      { name: "React.js", level: "practical" },
      { name: "JavaScript", level: "practical" },
      { name: "TypeScript", level: "practical" },
      { name: "HTML", level: "practical" },
      { name: "CSS", level: "practical" },
      { name: "Tailwind CSS", level: "practical" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "backend",
    summary: "APIs and services with security built in from the start.",
    skills: [
      { name: "Java", level: "practical" },
      { name: "Spring Boot", level: "practical" },
      { name: "Spring MVC", level: "practical" },
      { name: "REST API", level: "practical" },
      { name: "Spring Security", level: "practical" },
      { name: "JWT Authentication", level: "practical" },
      { name: "OAuth2", level: "familiar" },
      { name: "Keycloak", level: "familiar" },
    ],
  },
  {
    id: "database",
    title: "Database & Data Access",
    icon: "database",
    summary: "Relational modelling, persistence layers and caching.",
    skills: [
      { name: "MySQL", level: "practical" },
      { name: "MyBatis", level: "practical" },
      { name: "Spring Data JPA", level: "practical" },
      { name: "Hibernate", level: "practical" },
      { name: "Redis", level: "familiar" },
    ],
  },
  {
    id: "architecture",
    title: "Microservices & Architecture",
    icon: "architecture",
    summary: "Breaking systems into services that discover, call and protect each other.",
    skills: [
      { name: "Microservices Architecture", level: "familiar" },
      { name: "Spring Cloud", level: "familiar" },
      { name: "Eureka", level: "familiar" },
      { name: "OpenFeign", level: "familiar" },
      { name: "Spring Cloud Gateway", level: "familiar" },
      { name: "Resilience4j", level: "familiar" },
      { name: "Distributed Tracing", level: "learning" },
    ],
  },
  {
    id: "messaging",
    title: "Messaging",
    icon: "messaging",
    summary: "Event-driven communication between services.",
    skills: [
      { name: "RabbitMQ", level: "familiar" },
      { name: "Apache Kafka", level: "learning" },
    ],
  },
  {
    id: "ai",
    title: "AI Development",
    icon: "ai",
    summary: "Bringing language models into real applications with Spring AI.",
    skills: [
      { name: "Spring AI", level: "practical" },
      { name: "AI Question & Answer Systems", level: "practical" },
      { name: "Prompt Engineering", level: "practical" },
      { name: "Embeddings", level: "learning" },
      { name: "Vector Stores", level: "learning" },
      { name: "Retrieval-Augmented Generation (RAG)", level: "learning" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Development Tools",
    icon: "devops",
    summary: "The everyday toolkit for building, shipping and testing.",
    skills: [
      { name: "Git", level: "practical" },
      { name: "GitHub", level: "practical" },
      { name: "Docker", level: "practical" },
      { name: "Docker Compose", level: "practical" },
      { name: "Apache Maven", level: "practical" },
      { name: "Postman", level: "practical" },
      { name: "IntelliJ IDEA", level: "practical" },
      { name: "VS Code", level: "practical" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Ecosystem",
    icon: "mobile",
    summary: "Basic knowledge of how apps get found in app stores.",
    skills: [
      { name: "Basic App Store Optimization (ASO)", level: "familiar" },
      { name: "App listing optimization concepts", level: "familiar" },
      { name: "Keyword research fundamentals", level: "familiar" },
      { name: "App description optimization", level: "familiar" },
      { name: "App discoverability concepts", level: "familiar" },
    ],
  },
];
