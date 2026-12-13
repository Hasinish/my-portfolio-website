export type OsAppId = "about" | "projects" | "skills" | "resume" | "contact" | "terminal";

export interface OsProject {
  id: string;
  name: string;
  year: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  paper?: string;
}

export const OS_PROFILE = {
  name: "Hasin Ishrak",
  degree: "BSc in Computer Science & Technology",
  institution: "BRAC University (2022–2026, Graduated Fall 2026)",
  cgpa: "3.99 / 4.00 · Highest Distinction",
  location: "Dhaka & Cumilla, Bangladesh",
  email: "hasinishrak2015@gmail.com",
  github: "https://github.com/Hasinish",
  linkedin: "https://www.linkedin.com/in/hasin-ishrak-396148167",
  codeforces: "https://codeforces.com/profile/Hasinish",
  leetcode: "https://leetcode.com/u/hasinishrak2015/",
  art: "https://www.instagram.com/the_47_gallery",
  bio: [
    "Computer Science graduate from BRAC University (CGPA 3.99/4.00, Highest Distinction) working across full-stack products, real-time systems, applied AI research, and embedded engineering.",
    "Former CSE110 Student Tutor (Summer 2025 – Summer 2026), mentoring 40+ students per semester in Java fundamentals, code reviews, and live debugging.",
    "Freelance Telegram bot developer building conversational workflows with python-telegram-bot and Groq, Gemini, OpenAI, and DeepSeek integrations.",
  ],
};

export const OS_PROJECTS: OsProject[] = [
  {
    id: "aether-goals",
    name: "Aether Goals",
    year: "2026",
    category: "Full-Stack / Android / PWA",
    summary:
      "Goal, habit, and deadline tracker built as an installable PWA and Android APK via Capacitor.",
    highlights: [
      "Guest sessions without account setup (/guest)",
      "Per-user PostgreSQL Row-Level Security (Supabase)",
      "100-day habit matrix, natural-language dates, 60fps spring motion",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Capacitor"],
    repo: "https://github.com/Hasinish/Aether-Goals",
    demo: "https://aethergoals.vercel.app/guest",
  },
  {
    id: "fusionboard",
    name: "FusionBoard",
    year: "2025",
    category: "Real-Time Systems / Full-Stack",
    summary:
      "Collaborative canvas, shared sticky notes, WebRTC voice mesh, and Dockerized remote code execution.",
    highlights: [
      "Ranked 4th in semester-wide CSE471 Project Showcase",
      "Multi-peer WebRTC voice mesh + Socket.io room synchronization",
      "Dockerized code sandbox for Java, C++, Python, and Rust",
    ],
    stack: ["MERN", "Socket.io", "WebRTC", "Docker", "Java", "C++", "Python", "Rust"],
    repo: "https://github.com/Hasinish/fusionboard",
    demo: "https://fusionboard.vercel.app",
  },
  {
    id: "cattle-mtl",
    name: "Cattle Health Monitoring MTL",
    year: "2025–2026",
    category: "AI Research / Computer Vision",
    summary:
      "Defended BRAC University undergraduate thesis (Grade A+, 97/100) supervised by Dr. Md. Khalilur Rahman.",
    highlights: [
      "Joint Body Condition Scoring, Behavior Recognition, and Cow Re-ID",
      "50,000+ benchmark images with RT-DETR & SAM pipeline",
      "Task-private residual bottleneck adapters + PCGrad (44,000+ opposing gradients resolved)",
    ],
    stack: ["Python", "PyTorch", "ResNet-18", "RT-DETR", "SAM", "PCGrad"],
    repo: "https://github.com/Hasinish/cattle-health-monitoring-multi-task-model",
  },
  {
    id: "bdbbq",
    name: "BDBBQ Bias Benchmark",
    year: "2026",
    category: "NLP / Responsible AI",
    summary:
      "Co-authored 61,312-record bilingual benchmark evaluating social bias in LLMs across Bengali and English.",
    highlights: [
      "30,656 English + 30,656 Bengali JSONL QA records",
      "12 social categories and 214 underlying themes",
      "Ambiguous vs. disambiguated contexts, counterfactuals, and Unknown option",
    ],
    stack: ["Python", "NLP", "LLM Evaluation", "Responsible AI", "JSONL"],
    repo: "https://github.com/BDBBQ-Research/BDBBQ",
    paper: "https://arxiv.org/abs/2611.12407v1",
  },
  {
    id: "arcade-architects",
    name: "Arcade Architects",
    year: "2026",
    category: "Client Work / Frontend",
    summary:
      "Architectural studio and 3D visualization showcase featuring filterable galleries and spec lightboxes.",
    highlights: [
      "Filterable Exterior, Interior, Exhibition, and 3D Visualization gallery",
      "Dynamic sticky render previews and multi-step inquiry flow",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    repo: "https://github.com/Hasinish/arcade-architects-website",
    demo: "https://arcadearchitects.vercel.app",
  },
  {
    id: "robot-car",
    name: "Gesture-Controlled Robot Car",
    year: "2025",
    category: "Embedded Systems / Robotics",
    summary:
      "Dual-Arduino wearable MPU-6050 glove transmitter and wireless Bluetooth receiver car with servo claw.",
    highlights: [
      "Proportional PWM motor speed from hand pitch/roll telemetry",
      "HC-SR04 ultrasonic obstacle detection + timeout auto-stop safety lock",
    ],
    stack: ["Arduino", "C/C++", "MPU-6050", "HC-05", "L298N", "HC-SR04", "Servo"],
    repo: "https://github.com/Hasinish/Hand-Gesture-Controlled-Robot-Car-With-Claw",
  },
];

export const OS_SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "C/C++", "PHP", "SQL"] },
  { group: "Frontend & Mobile", items: ["React", "Next.js", "Tailwind CSS", "Capacitor", "PWA"] },
  { group: "Backend & Realtime", items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "WebRTC"] },
  { group: "Databases", items: ["PostgreSQL", "Supabase", "MySQL", "MongoDB"] },
  { group: "AI & ML", items: ["PyTorch", "Deep Learning", "Computer Vision", "Multi-Task Learning", "ResNet-18"] },
  { group: "Bots & LLMs", items: ["python-telegram-bot", "Groq", "Gemini", "OpenAI", "DeepSeek"] },
  { group: "Tools & Systems", items: ["Git", "Docker", "Linux", "Postman", "Vercel", "RustDesk"] },
];
