export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  result: string;
  status: string;
  details: string[];
  primary?: boolean;
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "cse110-tutor",
    role: "Former Student Tutor — CSE110 (Programming Language I)",
    organization: "BRAC University",
    period: "Summer 2025 – Summer 2026",
    location: "Dhaka, Bangladesh",
    summary:
      "Supported first-year Computer Science undergraduates in mastering Java programming fundamentals and structured problem-solving.",
    highlights: [
      "Mentored 40+ students per semester through weekly technical consultations.",
      "Taught Java fundamentals, control structures, arrays, and introductory sorting algorithms.",
      "Conducted one-to-one code reviews to improve code clarity and correctness.",
      "Guided students through live debugging of programming logic and implementation errors prior to lab evaluations.",
    ],
    technologies: ["Java", "Object-Oriented Programming", "Code Review", "Debugging"],
  },
  {
    id: "telegram-bots",
    role: "Freelance Telegram Bot Developer",
    organization: "Independent Freelance",
    period: "Project-Based",
    summary:
      "Designed and shipped custom Telegram automation bots integrating conversational workflows and external LLM APIs.",
    highlights: [
      "Built command handlers, inline keyboard flows, and stateful lead-collection pipelines with python-telegram-bot.",
      "Integrated multi-provider AI response backends using Groq, Gemini, OpenAI, and DeepSeek APIs.",
    ],
    technologies: ["Python", "python-telegram-bot", "Groq", "Gemini", "OpenAI", "DeepSeek"],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "bracu",
    institution: "BRAC University",
    degree: "BSc in Computer Science and Technology",
    period: "2022 – 2026",
    location: "Dhaka, Bangladesh",
    result: "CGPA: 3.99 / 4.00 · Highest Distinction",
    status: "Graduated (Fall 2026) · 120 Credits Completed",
    primary: true,
    details: [
      "Completed undergraduate thesis on Multi-Task Deep Learning for Cattle Health Monitoring under Dr. Md. Khalilur Rahman (Grade A+, 97/100 marks).",
      "Core coursework spanning Object-Oriented Programming, Data Structures & Algorithms, Operating Systems, Software Engineering, and Computer Vision.",
    ],
  },
  {
    id: "hsc",
    institution: "Cumilla Victoria Govt. College",
    degree: "Higher Secondary Certificate (HSC) — Science",
    period: "2021",
    location: "Cumilla, Bangladesh",
    result: "GPA: 5.00 / 5.00",
    status: "Completed",
    details: [],
  },
  {
    id: "ssc",
    institution: "Cumilla Zilla School",
    degree: "Secondary School Certificate (SSC) — Science",
    period: "2019",
    location: "Cumilla, Bangladesh",
    result: "GPA: 5.00 / 5.00",
    status: "Completed",
    details: [],
  },
];
