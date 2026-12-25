// All the text on the site lives here.
export const git = "https://github.com/itzrakshie";
export const mail = "raksha.sp.2004@gmail.com";
export const linkedin = "https://www.linkedin.com/in/itzrakshie";

export const projects = {
  Aegis: { kind: "Distributed rate limiter", text: "Token Bucket and Sliding Window algorithms. 12K+ requests/sec, under 2 ms p99 latency and 40% lower Redis memory usage.", tech: "Go, Redis, gRPC, Lua, Docker, Kubernetes, k6", dare: "Try to get past it." },
  Helios: { kind: "Self-healing Kubernetes observability platform", text: "Automated monitoring, HPA-based autoscaling and deployment automation.", tech: "Kubernetes, Prometheus, Grafana, Loki, GitHub Actions, Helm", dare: "Go on, kill a pod." },
  SentinelCore: { kind: "Policy-driven subscription and entitlement engine", text: "Subscription state management, Kafka-based event processing, CQRS and idempotent consumers.", tech: "Java 17, Spring Boot, PostgreSQL, Kafka, Redis, Docker, JWT", dare: "Try charging someone twice." },
  Postly: { kind: "Multi-agent AI content orchestration platform", text: "Agent orchestration with LangGraph, RAG and asynchronous processing.", tech: "TypeScript, Node.js, Express.js, LangGraph, OpenAI, PostgreSQL, Pinecone, BullMQ, Redis", dare: "Put the agents to work." },
};
export const demos: Record<string, string> = {}; // e.g. { Postly: "https://..." }

export const jobs = [
  { org: "Agratas, a Tata Enterprise", role: "IT Intern, October 2026 to present", big: "30%", bigText: "fewer manual CR follow-ups", points: ["Introduced a sprint-based Azure DevOps workflow.", "Automated data preparation for SAP Ariba reporting through sourcing data validation and standardization.", "Worked on procurement transformation workflows and reporting processes."] },
  { org: "Infosys", role: "Java Developer Intern, November 2025 to February 2026", big: "95%+", bigText: "fraud detection accuracy", points: ["Engineered a real-time fraud detection platform using Spring Boot and FastAPI, with about 500 ms inference latency.", "Improved API throughput by 30–45% through MySQL query optimization.", "Built a React and WebSocket monitoring dashboard."] },
];

export const skills = [
  ["Java", "Go", "TypeScript", "SQL", "Spring Boot", "FastAPI", "Node.js", "REST APIs", "gRPC", "WebSockets"],
  ["PostgreSQL", "MySQL", "Redis", "Kafka", "Docker", "Kubernetes", "AWS", "GitHub Actions", "Prometheus", "Grafana", "Linux"],
  ["Data structures and algorithms", "OOP", "DBMS", "Operating systems", "Computer networks"],
];

export const wins = [
  ["Top 10", "Smart India Hackathon 2025", "Led a team building an AI-powered mental health platform."],
  ["3rd prize", "Science Idea Tank", "Sanjeevani Sync, an ESP32-based IoT medicine dispenser."],
  ["Finalist", "GDG Hackathon", "A YOLO-based smart traffic management system."],
  ["Top 200", "Reliance Foundation Scholar", "Selected from 5,000+ applicants nationally."],
];

export const hobbies = ["Travelling to new places", "Trekking and the outdoors", "Reading books", "Filmmaking and editing", "Experimenting with random ideas"];
