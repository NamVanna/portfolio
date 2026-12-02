/**
 * Learning journey — technical training, not certifications.
 * `provider` and `period` are optional; leave empty to hide them.
 */
export interface LearningEntry {
  id: string;
  title: string;
  kind: string;
  provider: string; // TODO: training provider / institution
  period: string; // TODO: e.g. "2025"
  description: string;
  topics: string[];
}

export const learningJourney: LearningEntry[] = [
  {
    id: "spring-boot-basic",
    title: "Spring Boot Basic Course",
    kind: "Technical training",
    provider: "",
    period: "",
    description:
      "Foundations of backend development with the Spring ecosystem — from web fundamentals to secured, database-backed REST APIs.",
    topics: [
      "Web Development Fundamentals",
      "Spring Framework and Spring Boot",
      "REST API Development",
      "Apache Maven",
      "MyBatis",
      "Database Integration",
      "Spring Security",
      "JWT Authentication",
      "File Uploading",
      "Redis and Caching",
    ],
  },
  {
    id: "spring-microservices",
    title: "Spring Microservices Course",
    kind: "Technical training",
    provider: "",
    period: "",
    description:
      "Designing distributed systems with Spring Cloud — containers, service discovery, gateways, resilience, messaging and AI integration.",
    topics: [
      "Docker and Docker Compose",
      "Gradle",
      "Spring Data JPA and Hibernate",
      "Unit and Integration Testing",
      "OAuth2 and OpenID Connect",
      "Keycloak",
      "Service Discovery with Eureka",
      "OpenFeign",
      "Spring Cloud Config Server",
      "Spring Cloud Gateway",
      "Circuit Breaker with Resilience4j",
      "Distributed Tracing",
      "RabbitMQ",
      "Apache Kafka",
      "WebSocket",
      "Spring AI and RAG",
    ],
  },
  {
    id: "self-directed",
    title: "Self-Directed Learning",
    kind: "Ongoing",
    provider: "",
    period: "Now",
    description:
      "Building personal projects, reading, and researching software architecture and AI to keep turning concepts into working software.",
    topics: [],
  },
];
