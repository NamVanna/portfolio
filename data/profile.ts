/**
 * Core personal information. Edit this file to update the site's identity.
 */
export const profile = {
  name: "Nam Vanna",
  initials: "NV",
  title: "Full-Stack Developer",
  focusLine: "Backend Engineering · Next.js · Spring AI",
  brandLine: "Full-Stack Developer | Backend Engineering | AI Enthusiast",
  location: "Cambodia",
  status: "Student · Self-learning developer",
  email: "vannanam62@gmail.com",

  /**
   * Profile photo. Place an image at /public/images/ and set the path,
   * e.g. "/images/profile.jpg". Leave as null to show the monogram placeholder.
   */
  avatar: "/images/profile.jpg" as string | null,

  /** Focus areas cycled by the typewriter line in the hero. */
  rotatingFocus: [
    "Backend Engineering",
    "REST API Development",
    "Next.js Development",
    "Spring AI & RAG",
    "Software Architecture",
  ],

  /**
   * CV file. Drop your PDF at /public/cv/Nam-Vanna-CV.pdf — the "Download CV"
   * buttons switch on automatically when the file exists at build time.
   */
  cvPath: "/cv/Nam-Vanna-CV.pdf",

  heroIntro:
    "I'm passionate about building modern web applications, developing reliable backend systems, exploring AI technologies, and continuously learning how software works.",

  about: [
    "I'm Nam Vanna, a self-learning Full-Stack Developer from Cambodia with a strong interest in software engineering and modern technologies.",
    "I enjoy building web applications, developing backend systems, working with APIs, and exploring artificial intelligence.",
    "I'm particularly interested in understanding how software systems work, from frontend interfaces to backend architecture and database integration.",
    "Outside programming, I enjoy playing chess, solving Rubik's Cubes, reading books, and researching new technologies. I believe continuous learning and curiosity are essential to becoming a better developer.",
  ],

  quickFacts: [
    { label: "Based in", value: "Cambodia" },
    { label: "Path", value: "Student & self-learner" },
    { label: "Focus", value: "Backend · Full-stack · AI" },
    { label: "Exploring", value: "Spring AI, RAG, microservices" },
  ],
} as const;

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  title: "Nam Vanna | Full-Stack Developer",
  description:
    "Explore the portfolio of Nam Vanna, a Full-Stack Developer from Cambodia interested in Next.js, Spring Boot, backend engineering, software architecture, and AI development.",
  keywords: [
    "Nam Vanna",
    "Full-Stack Developer",
    "Cambodia",
    "Next.js",
    "Spring Boot",
    "Spring AI",
    "Backend Engineering",
    "Software Architecture",
    "Portfolio",
  ],
};
