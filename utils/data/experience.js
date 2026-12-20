export const experiences = [
  {
    id: 1,
    title: "Lead Backend Software Engineer",
    company: "Zagoal",
    location: "Remote",
    duration: "Jan 2026 — Present",
    summary:
      "Lifestyle booking platform for accommodation, activities, dining, entertainment, and transport. I lead the architecture of a 16-service NestJS/TypeScript platform with about 1,260 API endpoints, and I am its main contributor.",
    highlights: [
      "Guard against lost events and duplicate processing with the Outbox Pattern, idempotency, and transactional workflows.",
      "Contain failures and overload between services with circuit breakers, exponential backoff, and backpressure.",
      "Control load and release risk through priority queues, capacity limits, and staged rollouts.",
      "Make requests traceable across services with correlation and trace IDs, health checks, and real-time metrics.",
      "Build on Kafka, Redis, Neo4j, and 13 PostgreSQL databases, deploying with Docker, GitHub Actions, and GCP CI/CD.",
      "Helped build a test suite of about 6,400 automated tests.",
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "Kafka",
      "PostgreSQL",
      "Redis",
      "Neo4j",
      "Bull Queue",
      "TypeORM",
      "Docker",
      "GitHub Actions",
      "GCP",
    ],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "Inspur",
    location: "Addis Ababa, Ethiopia",
    duration: "Nov 2024 — Aug 2026",
    summary:
      "Enterprise e-commerce and logistics systems. I delivered backend services across 3 enterprise systems: e-commerce, port delivery, and integrated e-commerce.",
    highlights: [
      "Optimised logistics services for the Port Delivery System using PostgreSQL, Kafka, and Spring Cloud Config.",
      "Secured and supported real-time orders and transactions with Spring Boot, Redis, Liquibase, and Nginx.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Cloud Config",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Liquibase",
      "Nginx",
    ],
  },
  {
    id: 3,
    title: "Software Developer",
    company: "Kegebrew Technology Solution",
    location: "Addis Ababa, Ethiopia",
    duration: "Jan 2024 — Nov 2024",
    summary:
      "I built Node.js backends for 3 business systems: affordable housing, consumer credit, and taxi booking administration.",
    highlights: [
      "Added real-time data management to the taxi administration system.",
      "Built the taxi administration screens with React, Next.js, and Redux.",
    ],
    stack: ["Node.js", "React", "Next.js", "Redux"],
  },
];
