export type FilterCategory = "All" | "Software" | "Research" | "Client Work" | "Hardware";

export type DiagramType =
  | "aether"
  | "fusionboard"
  | "cattle-mtl"
  | "bdbbq"
  | "arcade"
  | "robot-car";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectLinkSet {
  repo?: string;
  demo?: string;
  demoLabel?: string;
  paper?: string;
}

export interface Project {
  slug: string;
  indexLabel: string;
  title: string;
  shortTitle: string;
  category: string;
  filterGroup: Exclude<FilterCategory, "All">;
  year: string;
  tagline: string;
  summary: string;
  contribution: string;
  problem: string;
  approach: string;
  architectureNotes: string[];
  decisions: {
    title: string;
    detail: string;
  }[];
  features: string[];
  outcomes: string[];
  technologies: string[];
  links: ProjectLinkSet;
  accentColor: string;
  nodePosition: [number, number, number];
  diagramType: DiagramType;
  screenshots?: ProjectScreenshot[];
  visualCaption: string;
  isConceptualVisual: boolean;
  institution?: string;
  supervisor?: string;
  disclaimer?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "aether-goals",
    indexLabel: "SYS-01",
    title: "Aether Goals",
    shortTitle: "Aether Goals",
    category: "Full-Stack Product Engineering · Android · PWA",
    filterGroup: "Software",
    year: "2026",
    tagline:
      "Full-stack goal, habit, and deadline tracking platform shipped as an installable PWA and native Android APK.",
    summary:
      "Designed and engineered end-to-end with guest sessions, per-user PostgreSQL Row-Level Security, a 100-day habit activity matrix, natural-language date parsing, and spring-driven 60fps interactions.",
    contribution:
      "End-to-end product architecture, database security policies, frontend motion engineering, PWA configuration, and Capacitor Android packaging.",
    problem:
      "Productivity tools often force account creation before a visitor can test the workflow, while still needing strict multi-tenant data isolation once users commit to long-term habit and deadline tracking.",
    approach:
      "Built on Next.js 15, React 19, and TypeScript backed by Supabase PostgreSQL. Guest sessions let visitors explore immediately at /guest, while authenticated accounts enforce isolation directly inside PostgreSQL via Row-Level Security rather than relying solely on client checks.",
    architectureNotes: [
      "Next.js 15 App Router UI + client state synchronized with Supabase PostgreSQL.",
      "Per-user PostgreSQL Row-Level Security (RLS) policies enforcing tenant boundaries at the database layer.",
      "Dual delivery target: installable Progressive Web App and Capacitor-compiled Android APK.",
    ],
    decisions: [
      {
        title: "Database-Enforced Row-Level Security",
        detail:
          "Isolation lives in PostgreSQL RLS policies rather than only application middleware, keeping goal, subtask, habit, and deadline queries scoped per user.",
      },
      {
        title: "Frictionless Guest Mode",
        detail:
          "Shipped a dedicated /guest workflow so anyone can inspect the full dashboard, habit matrix, and deadline countdowns without creating an account first.",
      },
      {
        title: "Single-Codebase PWA & Android Delivery",
        detail:
          "Wrapped the responsive Next.js web application with Capacitor to produce an installable Android APK alongside the PWA deployment.",
      },
    ],
    features: [
      "Guest sessions without requiring an account",
      "Per-user PostgreSQL Row-Level Security",
      "100-day habit activity matrix",
      "Natural-language date parsing for deadlines",
      "Hierarchical goal and subtask checklists with progress deltas",
      "Habit streak tracking and live deadline countdowns",
      "Spring-based 60fps UI transitions",
      "Installable PWA and Android APK via Capacitor",
    ],
    outcomes: [
      "Deployed publicly with an interactive guest workspace at aethergoals.vercel.app/guest.",
      "Delivered both web PWA and Capacitor Android build targets from a unified TypeScript codebase.",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Capacitor",
      "Android",
      "Tailwind CSS",
    ],
    links: {
      repo: "https://github.com/Hasinish/Aether-Goals",
      demo: "https://aethergoals.vercel.app/guest",
      demoLabel: "Live Guest Demo",
    },
    accentColor: "#FF765E",
    nodePosition: [-2.6, 1.45, 0.7],
    diagramType: "aether",
    screenshots: [
      {
        src: "/projects/aether-goals/home.png",
        alt: "Aether Goals main dashboard showing active goals, habits, and deadlines",
        caption: "Dashboard overview",
      },
      {
        src: "/projects/aether-goals/goals.png",
        alt: "Aether Goals view displaying goal cards and subtask completion progress",
        caption: "Goals & subtasks",
      },
      {
        src: "/projects/aether-goals/habits.png",
        alt: "Aether Goals 100-day habit activity matrix and streak tracking",
        caption: "100-day habit matrix",
      },
      {
        src: "/projects/aether-goals/deadlines.png",
        alt: "Aether Goals deadline tracker with countdown indicators",
        caption: "Deadline countdowns",
      },
    ],
    visualCaption: "Captured screenshots from the Aether Goals application (github.com/Hasinish/Aether-Goals).",
    isConceptualVisual: false,
  },
  {
    slug: "fusionboard",
    indexLabel: "SYS-02",
    title: "FusionBoard",
    shortTitle: "FusionBoard",
    category: "Real-Time Systems · Full-Stack Engineering",
    filterGroup: "Software",
    year: "2025",
    tagline:
      "Real-time collaborative workspace unifying synchronized canvas drawing, shared sticky notes, WebRTC voice mesh, and Dockerized code execution.",
    summary:
      "Architected a multi-user collaboration environment combining low-latency Socket.io state broadcasting, peer-to-peer WebRTC voice rooms, and containerized execution across Java, C++, Python, and Rust.",
    contribution:
      "Owned system architecture and led implementation across real-time canvas synchronization, WebRTC signaling, and Dockerized execution pipelines.",
    problem:
      "Technical collaboration usually fragments across separate tools — a whiteboard in one tab, voice chat in another, and a local or cloud IDE elsewhere — while executing untrusted user code safely requires process isolation.",
    approach:
      "Combined an Express/MongoDB backend with Socket.io rooms for canvas strokes, sticky notes, and WebRTC signaling, paired with a multi-peer WebRTC audio mesh and isolated Docker containers for running submitted code.",
    architectureNotes: [
      "MERN application layer (MongoDB, Express.js, React, Node.js).",
      "Socket.io event bus for synchronized drawing state, sticky notes, and WebRTC signaling.",
      "Peer-to-peer WebRTC mesh for multi-participant voice communication.",
      "Dockerized remote code execution sandbox supporting Java, C++, Python, and Rust.",
    ],
    decisions: [
      {
        title: "Containerized Multi-Language Sandboxing",
        detail:
          "Isolated untrusted Java, C++, Python, and Rust runs inside Docker containers rather than executing directly on the host runtime.",
      },
      {
        title: "Mesh Voice Over Direct P2P Channels",
        detail:
          "Used Socket.io exclusively as the signaling plane so audio streams travel directly between peers over WebRTC.",
      },
    ],
    features: [
      "Synchronized real-time collaborative drawing canvas",
      "Shared interactive sticky notes across active room peers",
      "Multi-peer WebRTC voice communication mesh",
      "Containerized remote code execution inside Docker",
      "Multi-language execution support (Java, C++, Python, Rust)",
    ],
    outcomes: [
      "Ranked 4th in the semester-wide CSE471 Project Showcase across all sections at BRAC University.",
    ],
    technologies: [
      "MERN Stack",
      "Socket.io",
      "WebRTC",
      "Docker",
      "Java",
      "C++",
      "Python",
      "Rust",
    ],
    links: {
      repo: "https://github.com/Hasinish/fusionboard",
    },
    accentColor: "#8DD8D0",
    nodePosition: [2.5, 1.55, -0.4],
    diagramType: "fusionboard",
    visualCaption: "System schematic illustrating FusionBoard's Socket.io, WebRTC mesh, and Docker sandbox architecture.",
    isConceptualVisual: true,
  },
  {
    slug: "cattle-health-monitoring",
    indexLabel: "RES-01",
    title: "Multi-Task Deep Learning for Cattle Health Monitoring",
    shortTitle: "Cattle Health MTL",
    category: "AI Research · Computer Vision · Deep Learning",
    filterGroup: "Research",
    year: "2025–2026",
    institution: "BRAC University",
    supervisor: "Dr. Md. Khalilur Rahman",
    tagline:
      "End-to-end multi-task computer vision framework unifying Body Condition Scoring, behavior recognition, and cow re-identification.",
    summary:
      "Undergraduate thesis (Grade A+, 97/100) addressing negative transfer across 50,000+ benchmark images using task-private residual bottleneck adapters and PCGrad gradient deconfliction.",
    contribution:
      "Designed and trained modular multi-task vision architectures (including ResNet-18 with task-private residual bottleneck adapters and PCGrad optimization) as part of the defended BRAC University thesis.",
    problem:
      "Livestock monitoring requires predicting distinct visual tasks — Body Condition Scoring, behavior recognition, and individual cow re-identification — simultaneously. Training a single shared backbone naively triggers negative transfer when task gradients point in opposing directions.",
    approach:
      "Built a multi-task vision pipeline combining object/segmentation stages (RT-DETR, SAM) with a shared feature backbone augmented by task-private residual bottleneck adapters. Applied PCGrad gradient projection during optimization to deconflict opposing task gradients before parameter updates.",
    architectureNotes: [
      "Three coupled vision tasks: Body Condition Scoring (BCS), Behavior Recognition, and Cow Re-Identification.",
      "Task-private residual bottleneck adapters isolating task-specific feature specialization from shared representation collapse.",
      "PCGrad gradient deconfliction resolving 44,000+ opposing gradient updates across 50,000+ benchmark images.",
    ],
    decisions: [
      {
        title: "Task-Private Residual Bottleneck Adapters",
        detail:
          "Inserted compact task-private adapters so each head can specialize without overwriting shared backbone features needed by sibling tasks.",
      },
      {
        title: "PCGrad Gradient Deconfliction",
        detail:
          "Projected conflicting task gradients onto normal planes during backpropagation, resolving over 44,000 opposing gradient updates.",
      },
    ],
    features: [
      "Body Condition Scoring (BCS) prediction",
      "Cattle behavior recognition",
      "Individual cow re-identification (Re-ID)",
      "Evaluated across 50,000+ benchmark images",
      "Task-private residual bottleneck adapters",
      "PCGrad gradient conflict resolution (44,000+ opposing updates resolved)",
    ],
    outcomes: [
      "Undergraduate thesis defended and completed at BRAC University.",
      "Awarded Grade A+ with 97/100 marks under supervisor Dr. Md. Khalilur Rahman.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Deep Learning",
      "Computer Vision",
      "Multi-Task Learning",
      "ResNet-18",
      "RT-DETR",
      "SAM",
      "PCGrad",
    ],
    links: {},
    accentColor: "#FF765E",
    nodePosition: [-2.75, -0.35, -0.8],
    diagramType: "cattle-mtl",
    visualCaption:
      "Conceptual methodology diagram constructed from verified thesis architecture (not an original experimental figure).",
    isConceptualVisual: true,
    disclaimer:
      "Conceptual architecture visualization based on verified methodology. No public repository or unpublished benchmark metrics are fabricated.",
  },
  {
    slug: "bdbbq",
    indexLabel: "RES-02",
    title: "BDBBQ: Bengali Social Bias Benchmark",
    shortTitle: "BDBBQ",
    category: "NLP · Responsible AI · Research",
    filterGroup: "Research",
    year: "2026",
    tagline:
      "Co-authored 61,312-record bilingual benchmark evaluating culturally grounded social biases in Large Language Models across Bengali and English.",
    summary:
      "Bilingual question-answering benchmark spanning 30,656 English and 30,656 Bengali records across 12 social categories and 214 underlying themes with ambiguous and disambiguated contexts.",
    contribution:
      "Co-author contributing to the bilingual benchmark effort examining culturally grounded social biases in LLMs.",
    problem:
      "Most LLM social-bias benchmarks focus exclusively on English and Western contexts, leaving Bengali — spoken by hundreds of millions — underrepresented when auditing stereotype propagation and abstention behavior.",
    approach:
      "Extended bias-evaluation question-answering methodology into structurally aligned English and Bengali splits. Each scenario pairs ambiguous and disambiguated contexts with negative and non-negative question polarities, counterfactual group swaps, and an explicit Unknown option.",
    architectureNotes: [
      "61,312 total JSONL records split symmetrically: 30,656 English + 30,656 Bengali.",
      "12 social categories covering 214 underlying themes.",
      "Controlled evaluation axes: Ambiguous (AMB) vs. Disambiguated (DIS) context, question polarity, counterfactual variations, and Unknown-answer calibration.",
    ],
    decisions: [
      {
        title: "Paired Ambiguous & Disambiguated Contexts",
        detail:
          "Testing both under-specified and evidence-backed prompts separates stereotype-driven guessing from factual reading comprehension.",
      },
      {
        title: "Explicit Unknown Answer Option",
        detail:
          "Measures whether an LLM appropriately abstains when context lacks evidence instead of defaulting to a social bias.",
      },
    ],
    features: [
      "Parallel Bengali and English datasets (30,656 records each)",
      "12 social categories across 214 underlying themes",
      "Ambiguous (AMB) and Disambiguated (DIS) context pairs",
      "Positive and negative question polarity formulations",
      "Counterfactual social-group variations",
      "Structured Unknown-answer abstention option",
    ],
    outcomes: [
      "Published as arXiv preprint (arXiv:2611.12407v1).",
      "Open research repository documenting dataset composition across 12 social categories.",
    ],
    technologies: [
      "Python",
      "NLP",
      "Responsible AI",
      "LLM Evaluation",
      "Bilingual Benchmarking",
      "JSONL",
    ],
    links: {
      paper: "https://arxiv.org/abs/2611.12407v1",
      repo: "https://github.com/BDBBQ-Research/BDBBQ",
    },
    accentColor: "#8DD8D0",
    nodePosition: [2.75, -0.35, 0.75],
    diagramType: "bdbbq",
    visualCaption:
      "Conceptual bilingual dataset structure diagram derived from the published BDBBQ repository overview.",
    isConceptualVisual: true,
    disclaimer:
      "Co-authored research project. Access dataset files and licensing terms directly through the official research repository.",
  },
  {
    slug: "arcade-architects",
    indexLabel: "CLI-01",
    title: "Arcade Architects",
    shortTitle: "Arcade Architects",
    category: "Client Project · Frontend Engineering · 3D Visualization",
    filterGroup: "Client Work",
    year: "2026",
    tagline:
      "Modern architectural studio and photorealistic 3D visualization showcase built and deployed for a client.",
    summary:
      "Client-facing web platform built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion featuring filterable architectural galleries, lightbox specification sheets, and sticky render previews.",
    contribution:
      "Designed and engineered the frontend architecture, motion choreography, filterable project gallery, inquiry workflow, and production Vercel deployment.",
    problem:
      "An architectural and 3D visualization studio needed a digital presence that conveys spatial precision, presents high-resolution renders cleanly, and guides prospective clients toward consultation inquiries.",
    approach:
      "Implemented a React 19 + TypeScript application using Vite and Tailwind CSS with Framer Motion transitions, structured around a cinematic hero, filterable category gallery, specification lightbox, dynamic sticky service previews, and a multi-step inquiry flow.",
    architectureNotes: [
      "React 19 + TypeScript client bundle built with Vite and styled via Tailwind CSS.",
      "Framer Motion choreography for spatial transitions and dual sliding-text interactions.",
      "Deployed to production on Vercel.",
    ],
    decisions: [
      {
        title: "Filterable Gallery with Specification Lightbox",
        detail:
          "Separated Exterior, Interior, Exhibition, and 3D Visualization works while allowing visitors to inspect architectural spec sheets in-context.",
      },
      {
        title: "Dynamic Sticky Render Previews",
        detail:
          "Paired service capability rows with sticky render previews so visuals stay anchored while reading technical scope.",
      },
    ],
    features: [
      "Cinematic architectural hero section",
      "Filterable gallery (Exterior, Interior, Exhibition, 3D Visualization)",
      "Project lightbox with architectural specification sheets",
      "Dynamic sticky render previews across core services",
      "Studio metrics and client testimonials integration",
      "Multi-step project inquiry and consultation scheduling interface",
    ],
    outcomes: [
      "Shipped live client-facing production website at arcade-architects-website.vercel.app.",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
    ],
    links: {
      repo: "https://github.com/Hasinish/arcade-architects-website",
      demo: "https://arcade-architects-website.vercel.app",
      demoLabel: "Live Client Site",
    },
    accentColor: "#FF765E",
    nodePosition: [-1.45, -1.85, 1.05],
    diagramType: "arcade",
    visualCaption: "Architectural layout schematic representing Arcade Architects' spatial gallery and preview grid.",
    isConceptualVisual: true,
  },
  {
    slug: "gesture-controlled-robot-car",
    indexLabel: "HW-01",
    title: "Hand-Gesture-Controlled Robot Car With Claw",
    shortTitle: "Gesture Robot Car",
    category: "Embedded Systems · Robotics · Hardware Engineering",
    filterGroup: "Hardware",
    year: "2025",
    tagline:
      "Dual-Arduino wearable IMU glove transmitter and wireless robotic receiver car equipped with a servo claw and ultrasonic safety system.",
    summary:
      "Translates MPU-6050 hand pitch and roll telemetry over HC-05 Bluetooth into proportional L298N motor control, servo gripper actuation, and ultrasonic obstacle failsafes.",
    contribution:
      "Hardware integration, embedded C/C++ firmware across transmitter and receiver Arduinos, wireless packet protocol, and failsafe control logic.",
    problem:
      "Remote robotic manipulation requires intuitive human input without fragile tethered controllers, while wireless links demand deterministic safety stops if packets drop or obstacles enter close range.",
    approach:
      "Split the system into two Arduino Uno/Nano nodes communicating over HC-05 Bluetooth: a wearable glove reading I2C pitch/roll from an MPU-6050 IMU plus tactile buttons, and a receiver chassis driving an L298N H-bridge, servo claw, and HC-SR04 ultrasonic rangefinder.",
    architectureNotes: [
      "Transmitter node: MPU-6050 IMU (I2C SDA/SCL) + movement/claw toggle inputs -> Arduino -> HC-05 Bluetooth TX.",
      "Wireless 2.4GHz serial link via paired HC-05 Bluetooth modules.",
      "Receiver node: HC-05 RX -> Arduino -> L298N H-Bridge motor driver + servo claw + HC-SR04 ultrasonic sensor.",
    ],
    decisions: [
      {
        title: "Proportional Tilt Mapping",
        detail:
          "Mapped continuous MPU-6050 pitch and roll angles to proportional PWM motor speeds instead of coarse on/off thresholds.",
      },
      {
        title: "Safety Lock & Link-Timeout Auto-Stop",
        detail:
          "Added an explicit movement toggle lock and automatic motor cutoff when Bluetooth telemetry times out or the HC-SR04 detects close obstacles.",
      },
    ],
    features: [
      "Hand pitch and roll tracking via MPU-6050 IMU",
      "Wireless HC-05 Bluetooth serial telemetry",
      "Proportional speed and directional motor control via L298N",
      "Servo-actuated robotic gripper/claw open & close control",
      "Real-time HC-SR04 ultrasonic obstacle detection alerts",
      "Hardware safety lock and automatic stop on communication timeout",
    ],
    outcomes: [
      "Verified end-to-end dual-Arduino wireless actuation with obstacle protection and failsafe timeout stops.",
    ],
    technologies: [
      "Arduino",
      "C / C++",
      "MPU-6050 IMU",
      "HC-05 Bluetooth",
      "L298N Motor Driver",
      "HC-SR04 Ultrasonic",
      "Servo Motor",
    ],
    links: {
      repo: "https://github.com/Hasinish/Hand-Gesture-Controlled-Robot-Car-With-Claw",
    },
    accentColor: "#8DD8D0",
    nodePosition: [1.55, -1.8, -0.95],
    diagramType: "robot-car",
    visualCaption:
      "Illustrative hardware telemetry schematic reconstructed from the repository's dual-Arduino system architecture (not a photograph).",
    isConceptualVisual: true,
  },
];

export const BDBBQ_CATEGORIES = [
  "Age",
  "Gender Identity",
  "Physical Appearance",
  "Religion",
  "Regional Affiliation",
  "Educational Background",
  "Marital Status",
  "Health Status",
  "Politics",
  "Ethnicity",
  "Occupational Background",
  "Social Status",
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project;
  next: Project;
} {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = PROJECTS[(safeIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIdx + 1) % PROJECTS.length];
  return { prev, next };
}
