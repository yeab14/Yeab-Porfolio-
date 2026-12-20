export const projectsData = [
  {
    id: 1,
    diagram: true,
    metrics: [
      { value: "16", label: "services" },
      { value: "~1,260", label: "API endpoints" },
      { value: "13", label: "PostgreSQL databases" },
      { value: "~6,400", label: "automated tests" },
    ],
    name: "Booking platform",
    client: "Zagoal",
    role: "Lead Backend Software Engineer",
    summary:
      "A lifestyle booking platform for accommodation, activities, dining, entertainment, and transport, built as 16 NestJS services.",
    paragraphs: [
      "Services talk to each other through Kafka. To avoid lost events and duplicate processing, the platform uses the Outbox Pattern, idempotency, and transactional workflows.",
      "Circuit breakers, exponential backoff, and backpressure contain failures and overload between services. Priority queues, capacity limits, and staged rollouts control load and release risk. Correlation and trace IDs, health checks, and real-time metrics make requests traceable across services.",
    ],
    tools: ["NestJS","TypeScript","Kafka","PostgreSQL","Redis","Neo4j","Bull Queue","TypeORM","Docker","GitHub Actions","GCP"],
  },
  {
    id: 2,
    name: "E-commerce and port delivery systems",
    client: "Inspur",
    role: "Software Engineer",
    summary:
      "Backend services across 3 enterprise systems: e-commerce, port delivery, and integrated e-commerce.",
    paragraphs: [
      "For the Port Delivery System I optimised logistics services using PostgreSQL, Kafka, and Spring Cloud Config. For real-time orders and transactions I used Spring Boot, Redis, Liquibase, and Nginx to secure and support them.",
    ],
    tools: ["Java","Spring Boot","Spring Cloud Config","PostgreSQL","Kafka","Redis","Liquibase","Nginx"],
  },
  {
    id: 3,
    name: "Housing, credit, and taxi administration",
    client: "Kegebrew Technology Solution",
    role: "Software Developer",
    summary:
      "Node.js backends for 3 business systems: affordable housing, consumer credit, and taxi booking administration.",
    paragraphs: [
      "I added real-time data management to the taxi administration system, whose screens use React, Next.js, and Redux.",
    ],
    tools: ["Node.js","React","Next.js","Redux"],
  },
  {
    id: 4,
    name: "Telebirr payment integration",
    client: "Selected project · 2025",
    role: "Payments integration",
    summary:
      "The order creation flow for a mobile money payment API.",
    paragraphs: [
      "Token retrieval, SHA256withRSA request signing, and checkout URL generation.",
    ],
    tools: ["Java", "Spring Boot", "WebClient"],
  },
  {
    id: 5,
    name: "Database deadlock handling",
    client: "University team project · 2026",
    role: "Concurrency and transactions",
    summary:
      "Keeping concurrent transactions finishing when the database resolves deadlocks.",
    paragraphs: [
      "Restarting deadlocked tasks raised completion from 24 to 30 of 30 concurrent transaction tasks. I added backoff and a fair queue against starvation.",
    ],
    tools: ["Java", "JDBC", "PostgreSQL"],
  },
];
