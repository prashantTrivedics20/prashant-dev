export const skills = {
  "Languages & Runtime": ["Node.js", "JavaScript", "TypeScript", "Python", "Java", "Gen AI"],
  "Backend": ["Express.js", "REST APIs", "FastAPI", "Sequelize", "JWT", "Swagger/OpenAPI"],
  "Frontend": ["React.js", "Angular", "HTML", "CSS"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS S3"],
  "Architecture": ["Microservices", "Event-Driven", "API Gateway", "Load Balancing"],
  "Cloud & DevOps": ["AWS (EC2, S3, IAM)", "Docker", "Git/GitHub"],
  "Messaging": ["Apache Kafka", "WebSocket", "RabbitMQ"],
  "Tools": ["Agile/Scrum", "Jira", "Postman", "Chai/Mocha"],
};

export const projects = [
  {
    title: "AI Calendar Assistant",
    description:
      "AI-powered calendar assistant that schedules, updates, and deletes meetings using natural language. Supports full CRUD on Google Calendar with contextual memory.",
    tech: ["Node.js", "React.js", "LangGraph", "LangChain", "Google Calendar API"],
    highlights: [
      "Natural language meeting management",
      "LangChain tool calling with short-term memory",
      "LangGraph workflow orchestration",
      "Full Google Calendar CRUD integration",
    ],
    color: "#00f5d4",
    icon: "🤖",
    github: "https://github.com/prashantTrivedics20?tab=repositories",
    live: null,
  },
  {
    title: "Secure File Sharing API",
    description:
      "Production-grade REST API platform for secure file transfers with granular access controls, JWT auth, Redis session caching, and AWS S3 storage.",
    tech: ["Node.js", "JWT", "Redis", "AWS S3", "PostgreSQL"],
    highlights: [
      "Granular access control per file",
      "JWT end-to-end auth & authorization",
      "Redis session caching",
      "Scalable AWS S3 file storage",
    ],
    color: "#7c3aed",
    icon: "🔐",
    github: "https://github.com/prashantTrivedics20?tab=repositories",
    live: null,
  },
  {
    title: "E-Commerce Order Microservice",
    description:
      "Scalable order-processing microservice with inventory automation, payment integration, Kafka async messaging, and RBAC security.",
    tech: ["Node.js", "Kafka", "PostgreSQL", "Docker", "JWT"],
    highlights: [
      "Kafka async service decoupling",
      "Inventory automation",
      "JWT + RBAC role-specific privileges",
      "Dockerized deployment",
    ],
    color: "#f59e0b",
    icon: "🛒",
    github: "https://github.com/prashantTrivedics20?tab=repositories",
    live: null,
  },
  {
    title: "QR Ordering System",
    description:
      "Restaurant QR code ordering platform with real-time order processing, Redis queues, RabbitMQ messaging, and email notifications.",
    tech: ["Node.js", "MongoDB", "Redis", "RabbitMQ", "React"],
    highlights: [
      "QR-based table ordering",
      "Real-time order status updates",
      "Redis queue processing",
      "Email notification system",
    ],
    color: "#10b981",
    icon: "🍽️",
    github: "https://github.com/prashantTrivedics20?tab=repositories",
    live: "https://restaurent-qrcode.vercel.app/",
  },
];

export const experience = [
  {
    company: "Ksolves India Limited",
    role: "Software Engineer",
    period: "Mar 2024 – Mar 2026",
    description: "Built and maintained scalable backend systems for a Global Diagnostic Tool platform.",
    achievements: [
      "Reduced API processing delays by 30% with Node.js/Express/TypeScript",
      "Integrated 5+ third-party APIs (Crelio, ShipHero, Twilio) — 35% efficiency gain",
      "Redis queue processing improved background task efficiency by 40%",
      "Real-time webhook services cut data sync delays by 30%",
      "Cron job automation reduced manual tasks by 50%",
      "MySQL/MongoDB query optimization — 25% faster data retrieval",
      "JWT auth securing 100+ API endpoints",
      "Swagger docs cut onboarding time by 30%",
    ],
  },
];

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "LeetCode Problems", value: "1800+" },
  { label: "API Endpoints Secured", value: "100+" },
  { label: "Efficiency Gains", value: "50%" },
];
