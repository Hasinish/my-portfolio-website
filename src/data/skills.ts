export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: {
    name: string;
    projects: string[]; // project slugs
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Programming Languages",
    summary: "Core languages used across systems, web, research, and microcontrollers.",
    items: [
      { name: "Java", projects: ["fusionboard"] },
      { name: "Python", projects: ["cattle-health-monitoring", "bdbbq", "fusionboard"] },
      { name: "TypeScript", projects: ["aether-goals", "arcade-architects"] },
      { name: "JavaScript", projects: ["fusionboard", "aether-goals"] },
      { name: "C / C++", projects: ["gesture-controlled-robot-car", "fusionboard"] },
      { name: "SQL", projects: ["aether-goals"] },
      { name: "PHP", projects: [] },
    ],
  },
  {
    id: "frontend",
    category: "Frontend & Mobile",
    summary: "Interfaces, progressive web delivery, and native Android packaging.",
    items: [
      { name: "React", projects: ["aether-goals", "fusionboard", "arcade-architects"] },
      { name: "Next.js", projects: ["aether-goals"] },
      { name: "Tailwind CSS", projects: ["aether-goals", "arcade-architects"] },
      { name: "Capacitor", projects: ["aether-goals"] },
      { name: "Progressive Web Apps", projects: ["aether-goals"] },
    ],
  },
  {
    id: "backend",
    category: "Backend & Real-Time Systems",
    summary: "Low-latency synchronization, peer-to-peer media, and service APIs.",
    items: [
      { name: "Node.js", projects: ["fusionboard"] },
      { name: "Express.js", projects: ["fusionboard"] },
      { name: "REST APIs", projects: ["aether-goals", "fusionboard"] },
      { name: "WebSockets", projects: ["fusionboard"] },
      { name: "WebRTC", projects: ["fusionboard"] },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    summary: "Relational row-level security schemas and document stores.",
    items: [
      { name: "PostgreSQL", projects: ["aether-goals"] },
      { name: "Supabase", projects: ["aether-goals"] },
      { name: "MongoDB", projects: ["fusionboard"] },
      { name: "MySQL", projects: [] },
    ],
  },
  {
    id: "aiml",
    category: "AI & Machine Learning",
    summary: "Computer vision pipelines, multi-task optimization, and LLM evaluation.",
    items: [
      { name: "PyTorch", projects: ["cattle-health-monitoring"] },
      { name: "Deep Learning", projects: ["cattle-health-monitoring"] },
      { name: "Computer Vision", projects: ["cattle-health-monitoring"] },
      { name: "Multi-Task Learning", projects: ["cattle-health-monitoring"] },
      { name: "ResNet-18", projects: ["cattle-health-monitoring"] },
    ],
  },
  {
    id: "bots",
    category: "Bot Development & AI Integrations",
    summary: "Conversational workflows and multi-provider LLM orchestration.",
    items: [
      { name: "python-telegram-bot", projects: [] },
      { name: "Groq", projects: [] },
      { name: "Gemini", projects: [] },
      { name: "OpenAI", projects: [] },
      { name: "DeepSeek", projects: [] },
    ],
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    summary: "Containerization, deployment, remote lab workflows, and diagnostics.",
    items: [
      { name: "Git", projects: ["aether-goals", "fusionboard", "bdbbq", "arcade-architects", "gesture-controlled-robot-car"] },
      { name: "Docker", projects: ["fusionboard"] },
      { name: "Linux", projects: ["fusionboard", "cattle-health-monitoring"] },
      { name: "Postman", projects: ["fusionboard", "aether-goals"] },
      { name: "Vercel", projects: ["aether-goals", "arcade-architects"] },
      { name: "RustDesk", projects: ["cattle-health-monitoring"] },
    ],
  },
];
