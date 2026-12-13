"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import {
  OS_PROFILE,
  OS_PROJECTS,
  OS_SKILLS,
  type OsProject,
} from "@/data/osData";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type MobileTabId = "about" | "work" | "stack" | "cv" | "ping";
type CrtMode = "mono" | "phosphor" | "paper";
type WorkFilter = "all" | "web" | "ai" | "sys";

const TABS: { id: MobileTabId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Skills" },
  { id: "cv", label: "Resume" },
  { id: "ping", label: "Contact" },
];

const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Full-Stack" },
  { id: "ai", label: "AI & Research" },
  { id: "sys", label: "Systems" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

interface CrtPalette {
  bg: string;
  surface: string;
  border: string;
  borderStrong: string;
  text: string;
  secondary: string;
  muted: string;
  accent: string;
  accentText: string;
  led: string;
  scanlineOpacity: number;
  label: string;
}

const PALETTES: Record<CrtMode, CrtPalette> = {
  mono: {
    bg: "#0B0B0D",
    surface: "#141417",
    border: "rgba(244, 242, 235, 0.12)",
    borderStrong: "rgba(244, 242, 235, 0.34)",
    text: "#F4F2EB",
    secondary: "#CFCDC3",
    muted: "#96948A",
    accent: "#FDD403",
    accentText: "#0B0B0D",
    led: "#39FF14",
    scanlineOpacity: 0.1,
    label: "Mono",
  },
  phosphor: {
    bg: "#041209",
    surface: "#092111",
    border: "rgba(120, 255, 166, 0.16)",
    borderStrong: "rgba(120, 255, 166, 0.42)",
    text: "#D9FFE5",
    secondary: "#A2E3B8",
    muted: "#65B07F",
    accent: "#5CFF8A",
    accentText: "#041209",
    led: "#5CFF8A",
    scanlineOpacity: 0.16,
    label: "P31",
  },
  paper: {
    bg: "#F3EFE4",
    surface: "#EAE4D5",
    border: "rgba(22, 21, 18, 0.14)",
    borderStrong: "rgba(22, 21, 18, 0.45)",
    text: "#161512",
    secondary: "#3A3730",
    muted: "#666155",
    accent: "#161512",
    accentText: "#F3EFE4",
    led: "#39FF14",
    scanlineOpacity: 0.03,
    label: "Paper",
  },
};

function matchesFilter(project: OsProject, filter: WorkFilter): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  if (filter === "web") {
    return (
      cat.includes("full-stack") ||
      cat.includes("frontend") ||
      cat.includes("pwa")
    );
  }
  if (filter === "ai") {
    return cat.includes("ai") || cat.includes("nlp") || cat.includes("vision");
  }
  if (filter === "sys") {
    return (
      cat.includes("real-time") ||
      cat.includes("embedded") ||
      cat.includes("robotics")
    );
  }
  return true;
}

/* Consistent 1.75px stroke SVG icons (no unicode arrow/bullet glyphs) */
function IconArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function IconArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function IconClose({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function IconCheck({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconDownload({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

function IconTerminal({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4 17 6-5-6-5" />
      <path d="M12 19h8" />
    </svg>
  );
}

function IconSun({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function IconPower({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 3v8" />
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    </svg>
  );
}

// Synthesized mechanical switch impulse click (no external audio files)
function useMechanicalClick() {
  const ctxRef = useRef<AudioContext | null>(null);

  return useCallback((heavy = false) => {
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      if (!ctxRef.current) {
        ctxRef.current = new AC();
      }
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const duration = heavy ? 0.022 : 0.011;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        const env = Math.pow(1 - i / sampleCount, heavy ? 2.4 : 3.5);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = heavy ? 820 : 1850;
      filter.Q.value = heavy ? 1.4 : 2.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(heavy ? 0.14 : 0.075, now);

      source.connect(filter).connect(gain).connect(ctx.destination);
      source.start(now);
    } catch {
      // Audio unavailable or blocked
    }
  }, []);
}

interface ProjectSheetProps {
  project: OsProject;
  palette: CrtPalette;
  reducedMotion: boolean;
  onClose: () => void;
  onClickSound: () => void;
}

function ProjectDetailSheet({
  project,
  palette,
  reducedMotion,
  onClose,
  onClickSound,
}: ProjectSheetProps) {
  const y = useMotionValue(0);
  const backdropOpacity = useTransform(y, [0, 260], [1, 0]);

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end overflow-hidden">
      <motion.div
        aria-hidden="true"
        onClick={() => {
          onClickSound();
          onClose();
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.08 : 0.2 }}
        style={{ opacity: backdropOpacity }}
        className="absolute inset-0 bg-black/68 backdrop-blur-[2px]"
      />

      <motion.section
        aria-label={project.name}
        initial={reducedMotion ? { opacity: 0 } : { y: "100%" }}
        animate={reducedMotion ? { opacity: 1 } : { y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { y: "100%" }}
        transition={{
          duration: reducedMotion ? 0.12 : 0.34,
          ease: EASE_DRAWER,
        }}
        drag={reducedMotion ? false : "y"}
        dragConstraints={{ top: 0 }}
        dragElastic={{ top: 0.08, bottom: 0.35 }}
        dragMomentum={false}
        style={{
          y,
          backgroundColor: palette.bg,
          borderColor: palette.borderStrong,
          color: palette.text,
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 85 || info.velocity.y > 420) {
            onClickSound();
            onClose();
          } else {
            animate(y, 0, {
              type: "spring",
              duration: 0.4,
              bounce: 0.16,
              velocity: info.velocity.y,
            });
          }
        }}
        className="relative z-10 flex max-h-[90%] flex-col border-t font-[family-name:var(--font-archivo)] shadow-[0_-18px_42px_rgba(0,0,0,0.58)]"
      >
        {/* Drag Handle Bar */}
        <div
          className="flex shrink-0 cursor-grab items-center justify-between border-b px-4 py-2.5 active:cursor-grabbing"
          style={{
            borderColor: palette.border,
            touchAction: "pan-x",
          }}
        >
          <span
            className="font-[family-name:var(--font-ibm-plex-mono)] text-xs tabular-nums"
            style={{ color: palette.muted }}
          >
            {project.year}
          </span>
          <span
            className="h-1 w-9 rounded-full"
            style={{ backgroundColor: palette.borderStrong }}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => {
              onClickSound();
              onClose();
            }}
            aria-label="Close project details"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border transition-transform duration-100 active:scale-95"
            style={{
              borderColor: palette.border,
              color: palette.text,
            }}
          >
            <IconClose size={14} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 select-text"
          style={{ overscrollBehavior: "contain" }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div>
            <h3
              className="text-[22px] leading-[1.15] font-semibold tracking-[-0.03em]"
              style={{ textWrap: "balance" }}
            >
              {project.name}
            </h3>
            <p
              className="mt-1 text-[13px] font-medium"
              style={{ color: palette.muted }}
            >
              {project.category}
            </p>
            <p
              className="mt-3 text-[15px] leading-[1.55]"
              style={{ color: palette.secondary, textWrap: "pretty" }}
            >
              {project.summary}
            </p>
          </div>

          <div
            className="space-y-2.5 border-t pt-4"
            style={{ borderColor: palette.border }}
          >
            <h4 className="text-[13px] font-semibold tracking-[-0.01em]">
              Key Highlights
            </h4>
            <ul className="space-y-2 text-[14px] leading-[1.55]">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5"
                  style={{ color: palette.secondary }}
                >
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: palette.accent }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="border-t pt-4"
            style={{ borderColor: palette.border }}
          >
            <h4 className="mb-2.5 text-[13px] font-semibold tracking-[-0.01em]">
              Built With
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border px-2 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[11.5px]"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    color: palette.secondary,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.demo || project.repo || project.paper) && (
            <div
              className="flex flex-wrap gap-2.5 border-t pt-4 pb-1"
              style={{ borderColor: palette.border }}
            >
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-sm px-4 py-2.5 text-[14px] font-semibold transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    backgroundColor: palette.accent,
                    color: palette.accentText,
                  }}
                >
                  <span>Live Demo</span>
                  <IconArrowUpRight size={15} />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-sm border px-4 py-2.5 text-[14px] font-medium transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    borderColor: palette.borderStrong,
                    color: palette.text,
                  }}
                >
                  <span>GitHub</span>
                  <IconArrowUpRight size={15} />
                </a>
              )}
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-sm border px-4 py-2.5 text-[14px] font-medium transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    borderColor: palette.borderStrong,
                    color: palette.text,
                  }}
                >
                  <span>arXiv Paper</span>
                  <IconArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}

interface MobilePortfolioAppProps {
  onShowCrt: () => void;
}

export function MobilePortfolioApp({ onShowCrt }: MobilePortfolioAppProps) {
  const reducedMotion = useReducedMotion();
  const playClick = useMechanicalClick();

  const [tabIndex, setTabIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [crtMode, setCrtMode] = useState<CrtMode>("mono");
  const [isPoweredOn, setIsPoweredOn] = useState(true);
  const [isDegaussing, setIsDegaussing] = useState(false);
  const [workFilter, setWorkFilter] = useState<WorkFilter>("all");
  const [activeProject, setActiveProject] = useState<OsProject | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloadedCv, setDownloadedCv] = useState(false);
  const [clock, setClock] = useState("19:00");

  const [showCli, setShowCli] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [cliLines, setCliLines] = useState<string[]>([
    "Type 'help' for available commands.",
  ]);

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null
  );
  const degaussTimerRef = useRef<number | null>(null);

  const activeTab = TABS[tabIndex].id;
  const palette = PALETTES[crtMode];
  const filteredProjects = OS_PROJECTS.filter((p) =>
    matchesFilter(p, workFilter)
  );

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (degaussTimerRef.current !== null) {
        window.clearTimeout(degaussTimerRef.current);
      }
    };
  }, []);

  const switchToTab = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TABS.length || nextIndex === tabIndex) {
        return;
      }
      playClick(false);
      setActiveProject(null);
      setDirection(nextIndex > tabIndex ? 1 : -1);
      setTabIndex(nextIndex);
    },
    [tabIndex, playClick]
  );

  const cycleCrtMode = useCallback(() => {
    playClick(true);
    if (!isPoweredOn) {
      setIsPoweredOn(true);
    }
    setIsDegaussing(true);
    if (degaussTimerRef.current !== null) {
      window.clearTimeout(degaussTimerRef.current);
    }
    degaussTimerRef.current = window.setTimeout(() => {
      setIsDegaussing(false);
    }, 150);

    setCrtMode((prev) =>
      prev === "mono" ? "phosphor" : prev === "phosphor" ? "paper" : "mono"
    );
  }, [isPoweredOn, playClick]);

  const togglePower = useCallback(() => {
    playClick(true);
    setActiveProject(null);
    setIsPoweredOn((prev) => !prev);
  }, [playClick]);

  const handleCopyEmail = useCallback(async () => {
    playClick(false);
    try {
      await navigator.clipboard.writeText(OS_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${OS_PROFILE.email}`;
    }
  }, [playClick]);

  const handleDownloadResume = useCallback(() => {
    playClick(true);
    const content = [
      `${OS_PROFILE.name}`,
      `${OS_PROFILE.location} | ${OS_PROFILE.email}`,
      `GitHub: ${OS_PROFILE.github}`,
      `LinkedIn: ${OS_PROFILE.linkedin}`,
      "",
      "EDUCATION",
      `- ${OS_PROFILE.degree}, ${OS_PROFILE.institution}`,
      `  ${OS_PROFILE.cgpa}`,
      "- HSC (Science), Cumilla Victoria Govt. College (2021) — GPA 5.00/5.00",
      "- SSC (Science), Cumilla Zilla School (2019) — GPA 5.00/5.00",
      "",
      "EXPERIENCE",
      "- Student Tutor, CSE110 (Programming Language I) — BRAC University (Summer 2025 – Summer 2026)",
      "  Mentored 40+ students/semester in Java, code reviews, and live debugging.",
      "- Freelance Telegram Bot Developer (python-telegram-bot, Groq, Gemini, OpenAI, DeepSeek)",
      "",
      "SELECTED PROJECTS",
      ...OS_PROJECTS.map(
        (p) => `- ${p.name} (${p.year}) [${p.category}]: ${p.summary}`
      ),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Hasin_Ishrak_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedCv(true);
    window.setTimeout(() => setDownloadedCv(false), 1800);
  }, [playClick]);

  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;
    playClick(false);
    setCliInput("");

    if (cmd === "clear") {
      setCliLines(["Console cleared."]);
      return;
    }
    if (cmd === "help") {
      setCliLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "Commands: whoami, work, skills, resume, theme, desk, clear",
      ]);
      return;
    }
    if (cmd === "whoami") {
      setCliLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "Hasin Ishrak — BRAC University CS (3.99 CGPA)",
      ]);
      return;
    }
    if (cmd === "work" || cmd === "projects") {
      switchToTab(1);
      return;
    }
    if (cmd === "stack" || cmd === "skills") {
      switchToTab(2);
      return;
    }
    if (cmd === "cv" || cmd === "resume") {
      switchToTab(3);
      return;
    }
    if (cmd === "theme") {
      cycleCrtMode();
      setCliLines((prev) => [...prev, `$ ${cmd}`, "Switched display mode."]);
      return;
    }
    if (cmd === "desk" || cmd === "crt") {
      onShowCrt();
      return;
    }
    setCliLines((prev) => [
      ...prev,
      `$ ${cmd}`,
      `Unknown command '${cmd}'. Try 'help'.`,
    ]);
  };

  const onScreenTouchStart = (e: React.TouchEvent) => {
    if (activeProject || !isPoweredOn || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const onScreenTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || activeProject || !isPoweredOn) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    const dt = Math.max(1, Date.now() - touchStartRef.current.time);
    touchStartRef.current = null;

    const velocity = Math.abs(dx) / dt;
    const isHorizontalIntent = Math.abs(dx) > Math.abs(dy) * 1.45;
    if (isHorizontalIntent && (Math.abs(dx) > 54 || velocity > 0.42)) {
      if (dx < 0 && tabIndex < TABS.length - 1) {
        switchToTab(tabIndex + 1);
      } else if (dx > 0 && tabIndex > 0) {
        switchToTab(tabIndex - 1);
      }
    }
  };

  const tabVariants = {
    enter: (dir: number) =>
      reducedMotion ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 22 : -22 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      reducedMotion ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -18 : 18 },
  };

  return (
    <div
      className="relative flex h-dvh w-screen flex-col items-center justify-center overflow-hidden bg-[#FDD403]"
      style={{
        paddingTop: "max(10px, env(safe-area-inset-top, 10px))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom, 10px))",
        paddingLeft: "max(10px, env(safe-area-inset-left, 10px))",
        paddingRight: "max(10px, env(safe-area-inset-right, 10px))",
      }}
    >
      {/* Tactile 1990s Beige ABS Portable CRT Unit */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="crt-chassis relative flex h-full w-full max-w-[460px] flex-col rounded-[20px] p-2.5 sm:p-3"
      >
        {/* TOP BEZEL: Speaker Louvers + Clean Model Stamp + Desk Toggle */}
        <header className="flex shrink-0 items-center justify-between px-1.5 pb-2">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((slot) => (
                <span
                  key={slot}
                  className="h-3.5 w-[2.5px] rounded-full bg-[#8f8062] shadow-[inset_0_1px_1px_rgba(38,31,16,0.6),0_1px_0_rgba(255,252,240,0.75)]"
                />
              ))}
            </div>
            <span className="font-[family-name:var(--font-archivo)] text-[11px] font-semibold tracking-[0.06em] text-[#453d2d] uppercase">
              HI-99
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick(true);
              onShowCrt();
            }}
            className="crt-hw-btn flex h-7 cursor-pointer items-center gap-1 rounded-[5px] px-2.5 font-[family-name:var(--font-archivo)] text-[11px] font-semibold text-[#3e3627]"
          >
            <span>Desk</span>
            <IconArrowUpRight size={12} />
          </button>
        </header>

        {/* RECESSED CRT SCREEN BAY */}
        <div className="crt-recess relative min-h-0 flex-1 rounded-[14px] p-[6px]">
          <div
            className="crt-screen-glass relative flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-[#08080A]"
            onTouchStart={onScreenTouchStart}
            onTouchEnd={onScreenTouchEnd}
          >
            {/* Subtle Glass Specular Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  "radial-gradient(120% 70% at 22% 0%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.015) 34%, transparent 62%)",
              }}
            />

            {/* Power-Off Standby State */}
            {!isPoweredOn ? (
              <motion.div
                key="standby"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.16 }}
                className="flex h-full w-full flex-col items-center justify-center px-6 text-center font-[family-name:var(--font-archivo)]"
              >
                <p className="text-[13px] font-medium text-[#6f6e68]">
                  Monitor is off
                </p>
                <button
                  type="button"
                  onClick={togglePower}
                  className="mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border border-[#3a3a37] px-4 py-2 text-[13px] font-medium text-[#c5c4bc] transition-transform duration-100 active:scale-95"
                >
                  <IconPower size={14} />
                  <span>Power on</span>
                </button>
              </motion.div>
            ) : null}

            {/* Live CRT Viewport */}
            <AnimatePresence initial={true}>
              {isPoweredOn ? (
                <motion.div
                  key="crt-tube"
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { scaleY: 0.014, scaleX: 0.9, opacity: 0.9 }
                  }
                  animate={{
                    scaleY: 1,
                    scaleX: 1,
                    opacity: 1,
                    filter: isDegaussing
                      ? "blur(1.5px) brightness(1.16)"
                      : "blur(0px) brightness(1)",
                  }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          scaleY: [1, 0.012, 0.008],
                          scaleX: [1, 1.02, 0.08],
                          opacity: [1, 1, 0],
                          transition: { duration: 0.26, ease: EASE_OUT },
                        }
                  }
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.42,
                    ease: EASE_OUT,
                  }}
                  style={{
                    backgroundColor: palette.bg,
                    color: palette.text,
                    transformOrigin: "center center",
                  }}
                  className="relative flex h-full w-full flex-col font-[family-name:var(--font-archivo)]"
                >
                  {/* Subtle Scanlines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      opacity: palette.scanlineOpacity,
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)",
                    }}
                  />

                  {/* Quiet Top Status Bar */}
                  <div
                    className="relative z-10 flex shrink-0 items-center justify-between border-b px-4 py-2 text-[12px]"
                    style={{ borderColor: palette.border }}
                  >
                    <span className="font-semibold tracking-[-0.01em]">
                      {TABS[tabIndex].label}
                    </span>
                    <span
                      className="font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tabular-nums"
                      style={{ color: palette.muted }}
                    >
                      {clock}
                    </span>
                  </div>

                  {/* Scrollable Screen Body */}
                  <div
                    className="relative z-10 min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 py-5 select-text"
                    style={{
                      overscrollBehavior: "contain",
                      touchAction: "pan-y",
                    }}
                  >
                    <AnimatePresence
                      mode="popLayout"
                      custom={direction}
                      initial={false}
                    >
                      <motion.div
                        key={activeTab}
                        custom={direction}
                        variants={tabVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          duration: reducedMotion ? 0.1 : 0.22,
                          ease: EASE_OUT,
                        }}
                      >
                        {/* ABOUT */}
                        {activeTab === "about" && (
                          <div className="space-y-6">
                            <motion.div
                              initial={
                                reducedMotion ? false : { opacity: 0, y: 8 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.26, ease: EASE_OUT }}
                            >
                              <h1
                                className="text-[32px] leading-[1.04] font-bold tracking-[-0.035em]"
                                style={{ textWrap: "balance" }}
                              >
                                {OS_PROFILE.name}
                              </h1>
                              <p
                                className="mt-2.5 text-[15px] leading-[1.45] font-medium"
                                style={{ color: palette.secondary }}
                              >
                                {OS_PROFILE.degree}
                              </p>
                              <p
                                className="mt-1 text-[13.5px]"
                                style={{ color: palette.muted }}
                              >
                                {OS_PROFILE.institution} · {OS_PROFILE.cgpa}
                              </p>
                            </motion.div>

                            <motion.div
                              initial={
                                reducedMotion ? false : { opacity: 0, y: 6 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: reducedMotion ? 0 : 0.06,
                                ease: EASE_OUT,
                              }}
                              className="space-y-3.5 border-t pt-5 text-[15px] leading-[1.6]"
                              style={{
                                borderColor: palette.border,
                                color: palette.secondary,
                                textWrap: "pretty",
                              }}
                            >
                              {OS_PROFILE.bio.map((line) => (
                                <p key={line.slice(0, 24)}>{line}</p>
                              ))}
                            </motion.div>

                            <div className="grid grid-cols-2 gap-2.5 pt-1">
                              <button
                                type="button"
                                onClick={() => switchToTab(1)}
                                className="flex min-h-11 cursor-pointer items-center justify-between rounded-sm px-3.5 text-[14px] font-semibold transition-transform duration-100 active:scale-[0.97]"
                                style={{
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                }}
                              >
                                <span>Projects</span>
                                <IconArrowRight size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => switchToTab(3)}
                                className="flex min-h-11 cursor-pointer items-center justify-between rounded-sm border px-3.5 text-[14px] font-medium transition-transform duration-100 active:scale-[0.97]"
                                style={{
                                  borderColor: palette.borderStrong,
                                  color: palette.text,
                                }}
                              >
                                <span>Resume</span>
                                <IconArrowRight size={15} />
                              </button>
                            </div>

                            <p
                              className="text-[13px]"
                              style={{ color: palette.muted }}
                            >
                              {OS_PROFILE.location}
                            </p>
                          </div>
                        )}

                        {/* WORK */}
                        {activeTab === "work" && (
                          <div className="space-y-4">
                            <div className="flex items-baseline justify-between">
                              <h2
                                className="text-[22px] leading-[1.15] font-bold tracking-[-0.03em]"
                                style={{ textWrap: "balance" }}
                              >
                                Selected Work
                              </h2>
                              <span
                                className="font-[family-name:var(--font-ibm-plex-mono)] text-xs tabular-nums"
                                style={{ color: palette.muted }}
                              >
                                {filteredProjects.length}
                              </span>
                            </div>

                            {/* Filter Chips */}
                            <div
                              className="flex gap-1.5 overflow-x-auto pb-0.5"
                              style={{ scrollbarWidth: "none" }}
                            >
                              {WORK_FILTERS.map((f) => {
                                const selected = workFilter === f.id;
                                return (
                                  <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => {
                                      playClick(false);
                                      setWorkFilter(f.id);
                                    }}
                                    className="shrink-0 cursor-pointer rounded-sm border px-3 py-1.5 text-[12.5px] font-medium transition-transform duration-100 active:scale-95"
                                    style={{
                                      borderColor: selected
                                        ? palette.accent
                                        : palette.border,
                                      backgroundColor: selected
                                        ? palette.accent
                                        : "transparent",
                                      color: selected
                                        ? palette.accentText
                                        : palette.secondary,
                                    }}
                                  >
                                    {f.label}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Editorial Project List */}
                            <div
                              className="divide-y border-t"
                              style={{ borderColor: palette.border }}
                            >
                              {filteredProjects.map((project) => (
                                <button
                                  key={project.id}
                                  type="button"
                                  onClick={() => {
                                    playClick(false);
                                    setActiveProject(project);
                                  }}
                                  className="flex w-full cursor-pointer items-start justify-between gap-3 py-4 text-left transition-transform duration-100 active:scale-[0.985]"
                                  style={{ borderColor: palette.border }}
                                >
                                  <div className="min-w-0 flex-1">
                                    <h3 className="text-[17px] leading-[1.25] font-semibold tracking-[-0.02em]">
                                      {project.name}
                                    </h3>
                                    <p
                                      className="mt-0.5 text-[12.5px] font-medium"
                                      style={{ color: palette.muted }}
                                    >
                                      {project.category}
                                    </p>
                                    <p
                                      className="mt-1.5 line-clamp-2 text-[14px] leading-[1.5]"
                                      style={{
                                        color: palette.secondary,
                                        textWrap: "pretty",
                                      }}
                                    >
                                      {project.summary}
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
                                    <span
                                      className="font-[family-name:var(--font-ibm-plex-mono)] text-[11.5px] tabular-nums"
                                      style={{ color: palette.muted }}
                                    >
                                      {project.year}
                                    </span>
                                    <span style={{ color: palette.accent }}>
                                      <IconArrowUpRight size={16} />
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* SKILLS */}
                        {activeTab === "stack" && (
                          <div className="space-y-4">
                            <h2
                              className="text-[22px] leading-[1.15] font-bold tracking-[-0.03em]"
                              style={{ textWrap: "balance" }}
                            >
                              Skills
                            </h2>

                            <div
                              className="divide-y border-t"
                              style={{ borderColor: palette.border }}
                            >
                              {OS_SKILLS.map((group) => (
                                <section
                                  key={group.group}
                                  className="py-4"
                                  style={{ borderColor: palette.border }}
                                >
                                  <h3 className="text-[14px] font-semibold tracking-[-0.01em]">
                                    {group.group}
                                  </h3>
                                  <p
                                    className="mt-1.5 text-[14.5px] leading-[1.65]"
                                    style={{
                                      color: palette.secondary,
                                      textWrap: "pretty",
                                    }}
                                  >
                                    {group.items.join(" · ")}
                                  </p>
                                </section>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* RESUME */}
                        {activeTab === "cv" && (
                          <div className="space-y-5">
                            <div
                              className="flex items-center justify-between gap-3 border-b pb-4"
                              style={{ borderColor: palette.border }}
                            >
                              <div>
                                <h2 className="text-[22px] leading-[1.15] font-bold tracking-[-0.03em]">
                                  Resume
                                </h2>
                                <p
                                  className="mt-1 text-[13px]"
                                  style={{ color: palette.muted }}
                                >
                                  {OS_PROFILE.cgpa}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={handleDownloadResume}
                                className="flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-[13px] font-semibold transition-transform duration-100 active:scale-95"
                                style={{
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                }}
                              >
                                {downloadedCv ? (
                                  <>
                                    <IconCheck size={14} />
                                    <span>Saved</span>
                                  </>
                                ) : (
                                  <>
                                    <IconDownload size={14} />
                                    <span>Download</span>
                                  </>
                                )}
                              </button>
                            </div>

                            <section className="space-y-1.5">
                              <h3
                                className="text-[13px] font-semibold"
                                style={{ color: palette.muted }}
                              >
                                Education
                              </h3>
                              <p className="text-[16px] font-semibold tracking-[-0.015em]">
                                {OS_PROFILE.degree}
                              </p>
                              <p
                                className="text-[14px]"
                                style={{ color: palette.secondary }}
                              >
                                {OS_PROFILE.institution}
                              </p>
                              <p
                                className="text-[13.5px]"
                                style={{ color: palette.muted }}
                              >
                                HSC &amp; SSC: GPA 5.00 / 5.00
                              </p>
                            </section>

                            <section
                              className="space-y-3.5 border-t pt-4"
                              style={{ borderColor: palette.border }}
                            >
                              <h3
                                className="text-[13px] font-semibold"
                                style={{ color: palette.muted }}
                              >
                                Experience
                              </h3>
                              <div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-[15.5px] font-semibold tracking-[-0.015em]">
                                    Student Tutor, CSE110
                                  </p>
                                  <span
                                    className="shrink-0 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tabular-nums"
                                    style={{ color: palette.muted }}
                                  >
                                    2025–2026
                                  </span>
                                </div>
                                <p
                                  className="mt-0.5 text-[14px] leading-[1.55]"
                                  style={{ color: palette.secondary }}
                                >
                                  BRAC University. Mentored 40+ students per
                                  semester in Java fundamentals, code reviews,
                                  and live debugging.
                                </p>
                              </div>
                              <div>
                                <p className="text-[15.5px] font-semibold tracking-[-0.015em]">
                                  Freelance Telegram Bot Developer
                                </p>
                                <p
                                  className="mt-0.5 text-[14px] leading-[1.55]"
                                  style={{ color: palette.secondary }}
                                >
                                  Conversational workflows with
                                  python-telegram-bot, Groq, Gemini, OpenAI, and
                                  DeepSeek APIs.
                                </p>
                              </div>
                            </section>

                            <section
                              className="space-y-2 border-t pt-4"
                              style={{ borderColor: palette.border }}
                            >
                              <h3
                                className="text-[13px] font-semibold"
                                style={{ color: palette.muted }}
                              >
                                Recognition
                              </h3>
                              <ul
                                className="space-y-1.5 text-[14px] leading-[1.55]"
                                style={{ color: palette.secondary }}
                              >
                                <li>
                                  Undergraduate thesis: Cattle Health MTL (Grade
                                  A+, 97/100)
                                </li>
                                <li>
                                  Co-author: BDBBQ bilingual benchmark (61,312
                                  records, arXiv)
                                </li>
                                <li>
                                  FusionBoard: Top 4 in CSE471 Project Showcase
                                </li>
                              </ul>
                            </section>
                          </div>
                        )}

                        {/* CONTACT */}
                        {activeTab === "ping" && (
                          <div className="space-y-5">
                            <div>
                              <h2
                                className="text-[22px] leading-[1.15] font-bold tracking-[-0.03em]"
                                style={{ textWrap: "balance" }}
                              >
                                Contact
                              </h2>
                              <p
                                className="mt-1.5 text-[14.5px] leading-[1.55]"
                                style={{ color: palette.secondary }}
                              >
                                Open to software engineering roles and select
                                freelance builds.
                              </p>
                            </div>

                            {/* Email Block */}
                            <div
                              className="rounded-sm border p-4"
                              style={{
                                borderColor: palette.borderStrong,
                                backgroundColor: palette.surface,
                              }}
                            >
                              <p className="break-all text-[15px] font-semibold">
                                {OS_PROFILE.email}
                              </p>
                              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                                <button
                                  type="button"
                                  onClick={handleCopyEmail}
                                  className="flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 text-[13.5px] font-semibold transition-transform duration-100 active:scale-[0.97]"
                                  style={{
                                    backgroundColor: palette.accent,
                                    color: palette.accentText,
                                  }}
                                >
                                  {copiedEmail ? (
                                    <>
                                      <IconCheck size={14} />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <span>Copy email</span>
                                  )}
                                </button>
                                <a
                                  href={`mailto:${OS_PROFILE.email}`}
                                  className="flex min-h-10 items-center justify-center gap-1.5 rounded-sm border px-3 text-[13.5px] font-medium transition-transform duration-100 active:scale-[0.97]"
                                  style={{
                                    borderColor: palette.borderStrong,
                                    color: palette.text,
                                  }}
                                >
                                  <span>Email</span>
                                  <IconArrowUpRight size={14} />
                                </a>
                              </div>
                            </div>

                            {/* Links */}
                            <div
                              className="divide-y border-y"
                              style={{ borderColor: palette.border }}
                            >
                              {[
                                {
                                  label: "GitHub",
                                  val: "Hasinish",
                                  href: OS_PROFILE.github,
                                },
                                {
                                  label: "LinkedIn",
                                  val: "Hasin Ishrak",
                                  href: OS_PROFILE.linkedin,
                                },
                                {
                                  label: "Codeforces",
                                  val: "Hasinish",
                                  href: OS_PROFILE.codeforces,
                                },
                                {
                                  label: "LeetCode",
                                  val: "hasinishrak2015",
                                  href: OS_PROFILE.leetcode,
                                },
                                {
                                  label: "Art Gallery",
                                  val: "@the_47_gallery",
                                  href: OS_PROFILE.art,
                                },
                              ].map((link) => (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-h-12 items-center justify-between py-2.5 text-[14.5px] transition-transform duration-100 active:scale-[0.985]"
                                  style={{ borderColor: palette.border }}
                                >
                                  <span className="font-medium">
                                    {link.label}
                                  </span>
                                  <span
                                    className="flex items-center gap-1.5 text-[13.5px]"
                                    style={{ color: palette.muted }}
                                  >
                                    <span>{link.val}</span>
                                    <IconArrowUpRight size={14} />
                                  </span>
                                </a>
                              ))}
                            </div>

                            {/* Optional Mini Terminal (Mono used strictly for CLI!) */}
                            <div>
                              <button
                                type="button"
                                onClick={() => {
                                  playClick(false);
                                  setShowCli((v) => !v);
                                }}
                                className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-sm border px-3.5 text-[13.5px] font-medium transition-transform duration-100 active:scale-[0.985]"
                                style={{
                                  borderColor: palette.border,
                                  color: palette.secondary,
                                }}
                              >
                                <span className="flex items-center gap-2">
                                  <IconTerminal size={14} />
                                  <span>Terminal</span>
                                </span>
                                <span
                                  className="text-[12px]"
                                  style={{ color: palette.muted }}
                                >
                                  {showCli ? "Hide" : "Open"}
                                </span>
                              </button>

                              {showCli && (
                                <div
                                  className="mt-2.5 rounded-sm border p-3 font-[family-name:var(--font-ibm-plex-mono)] text-[12px]"
                                  style={{
                                    borderColor: palette.borderStrong,
                                    backgroundColor: palette.surface,
                                  }}
                                >
                                  <div className="max-h-28 space-y-1 overflow-y-auto pb-2">
                                    {cliLines.map((line, i) => (
                                      <p
                                        key={`${i}-${line.slice(0, 12)}`}
                                        className="break-words leading-snug"
                                        style={{
                                          color: line.startsWith("$")
                                            ? palette.accent
                                            : palette.secondary,
                                        }}
                                      >
                                        {line}
                                      </p>
                                    ))}
                                  </div>
                                  <form
                                    onSubmit={handleCliSubmit}
                                    className="flex items-center gap-2 border-t pt-2"
                                    style={{ borderColor: palette.border }}
                                  >
                                    <span style={{ color: palette.accent }}>
                                      $
                                    </span>
                                    <input
                                      type="text"
                                      value={cliInput}
                                      onChange={(e) =>
                                        setCliInput(e.target.value)
                                      }
                                      placeholder="help, whoami, theme..."
                                      autoCapitalize="none"
                                      autoCorrect="off"
                                      enterKeyHint="send"
                                      className="min-w-0 flex-1 bg-transparent text-base outline-none"
                                      style={{ color: palette.text }}
                                    />
                                    <button
                                      type="submit"
                                      className="cursor-pointer rounded-sm px-2.5 py-1 text-[11px] font-semibold"
                                      style={{
                                        backgroundColor: palette.accent,
                                        color: palette.accentText,
                                      }}
                                    >
                                      Run
                                    </button>
                                  </form>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* 1:1 Drag-to-Dismiss Project Sheet */}
                  <AnimatePresence>
                    {activeProject ? (
                      <ProjectDetailSheet
                        key={activeProject.id}
                        project={activeProject}
                        palette={palette}
                        reducedMotion={reducedMotion}
                        onClose={() => setActiveProject(null)}
                        onClickSound={() => playClick(false)}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* LOWER HARDWARE CONTROL CHIN */}
        <div className="mt-2.5 flex shrink-0 flex-col gap-2 px-0.5">
          {/* Row 1: Physical Monitor Switches */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={cycleCrtMode}
              aria-label={`Switch display mode (current: ${palette.label})`}
              className="crt-hw-btn flex h-9 min-w-[76px] cursor-pointer items-center justify-center gap-1.5 rounded-[5px] px-2.5 font-[family-name:var(--font-archivo)] text-[11.5px] font-semibold text-[#3f3728]"
            >
              <IconSun size={13} />
              <span>{palette.label}</span>
            </button>

            <span className="font-[family-name:var(--font-archivo)] text-[10px] font-semibold tracking-[0.16em] text-[#6d6046] uppercase">
              Hasin OS
            </span>

            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: isPoweredOn ? palette.led : "#4c5142",
                  boxShadow: isPoweredOn
                    ? `0 0 8px ${palette.led}, 0 0 2px #ffffff`
                    : "inset 0 1px 2px rgba(0,0,0,0.6)",
                }}
              />
              <button
                type="button"
                onClick={togglePower}
                aria-label={isPoweredOn ? "Turn monitor off" : "Turn monitor on"}
                aria-pressed={isPoweredOn}
                className="crt-hw-btn flex h-9 w-11 cursor-pointer items-center justify-center rounded-[5px] text-[#3a3224]"
              >
                <IconPower size={14} />
              </button>
            </div>
          </div>

          {/* Row 2: Sculpted 90s Mechanical Keycaps */}
          <nav
            aria-label="Primary navigation"
            className="grid grid-cols-5 gap-1.5 rounded-[10px] bg-[#bcae8e] p-1.5 shadow-[inset_0_2px_4px_rgba(62,50,26,0.38)]"
          >
            {TABS.map((tab, idx) => {
              const isActive = isPoweredOn && tabIndex === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-active={isActive}
                  onClick={() => {
                    if (!isPoweredOn) setIsPoweredOn(true);
                    switchToTab(idx);
                  }}
                  className="crt-keycap relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-[6px] px-1 py-1.5 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="mb-1.5 h-[4px] w-3.5 rounded-full transition-colors duration-150"
                    style={{
                      backgroundColor: isActive ? "#29c716" : "#a89b7e",
                      boxShadow: isActive
                        ? "0 0 6px rgba(57,255,20,0.85)"
                        : "inset 0 1px 1px rgba(0,0,0,0.28)",
                    }}
                  />
                  <span className="font-[family-name:var(--font-archivo)] text-[11px] leading-none font-semibold tracking-[-0.01em] text-[#2e281d]">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </motion.div>
    </div>
  );
}
