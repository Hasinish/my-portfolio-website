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

const TABS: { id: MobileTabId; num: string; label: string }[] = [
  { id: "about", num: "01", label: "ABOUT" },
  { id: "work", num: "02", label: "WORK" },
  { id: "stack", num: "03", label: "STACK" },
  { id: "cv", num: "04", label: "CV" },
  { id: "ping", num: "05", label: "PING" },
];

const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "web", label: "FULL-STACK" },
  { id: "ai", label: "AI / ML" },
  { id: "sys", label: "SYSTEMS" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

interface CrtPalette {
  bg: string;
  surface: string;
  border: string;
  borderStrong: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  led: string;
  scanlineOpacity: number;
  label: string;
}

const PALETTES: Record<CrtMode, CrtPalette> = {
  mono: {
    bg: "#0A0A0C",
    surface: "#121216",
    border: "rgba(243, 242, 236, 0.14)",
    borderStrong: "rgba(243, 242, 236, 0.38)",
    text: "#F3F2EC",
    muted: "#9B9A93",
    accent: "#FDD403",
    accentText: "#0A0A0C",
    led: "#39FF14",
    scanlineOpacity: 0.16,
    label: "MONO",
  },
  phosphor: {
    bg: "#041209",
    surface: "#081F10",
    border: "rgba(107, 255, 155, 0.18)",
    borderStrong: "rgba(107, 255, 155, 0.45)",
    text: "#C8FFD8",
    muted: "#5CA876",
    accent: "#5CFF8A",
    accentText: "#041209",
    led: "#5CFF8A",
    scanlineOpacity: 0.22,
    label: "P31",
  },
  paper: {
    bg: "#F0ECE1",
    surface: "#E6E0D0",
    border: "rgba(20, 20, 18, 0.16)",
    borderStrong: "rgba(20, 20, 18, 0.55)",
    text: "#151513",
    muted: "#5A574E",
    accent: "#151513",
    accentText: "#F0ECE1",
    led: "#39FF14",
    scanlineOpacity: 0.05,
    label: "PAPER",
  },
};

function matchesFilter(project: OsProject, filter: WorkFilter): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  if (filter === "web") return cat.includes("full-stack") || cat.includes("frontend") || cat.includes("pwa");
  if (filter === "ai") return cat.includes("ai") || cat.includes("nlp") || cat.includes("vision");
  if (filter === "sys") return cat.includes("real-time") || cat.includes("embedded") || cat.includes("robotics");
  return true;
}

// Synthesized 8ms mechanical switch impulse click (no external audio files)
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

function ProjectDossierSheet({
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
      {/* Linked Backdrop */}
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

      {/* 1:1 Drag-to-Dismiss Dossier Sheet */}
      <motion.section
        aria-label={`${project.name} specifications`}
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
        className="relative z-10 flex max-h-[88%] flex-col border-t-2 shadow-[0_-16px_40px_rgba(0,0,0,0.65)]"
      >
        {/* Drag Handle Header */}
        <div
          className="flex shrink-0 cursor-grab items-center justify-between border-b px-4 py-2.5 active:cursor-grabbing"
          style={{
            borderColor: palette.border,
            touchAction: "pan-x",
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-1 w-8 rounded-full"
              style={{ backgroundColor: palette.borderStrong }}
            />
            <span
              className="text-[10px] tracking-[0.14em] uppercase"
              style={{ color: palette.muted }}
            >
              DOSSIER // {project.year}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClickSound();
              onClose();
            }}
            aria-label="Close project dossier"
            className="flex h-8 min-w-8 cursor-pointer items-center justify-center border px-2 text-[11px] font-medium transition-transform duration-100 active:scale-95"
            style={{
              borderColor: palette.borderStrong,
              color: palette.text,
            }}
          >
            ESC
          </button>
        </div>

        {/* Scrollable Spec Body */}
        <div
          className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 select-text"
          style={{ overscrollBehavior: "contain" }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div>
            <p
              className="text-[10px] tracking-[0.14em] uppercase"
              style={{ color: palette.accent }}
            >
              {project.category}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-silkscreen)] text-base leading-snug">
              {project.name}
            </h3>
            <p
              className="mt-2 text-[13px] leading-relaxed"
              style={{ color: palette.text }}
            >
              {project.summary}
            </p>
          </div>

          <div
            className="space-y-2 border-t pt-3"
            style={{ borderColor: palette.border }}
          >
            <p
              className="text-[10px] tracking-[0.14em] uppercase"
              style={{ color: palette.muted }}
            >
              ENGINEERING HIGHLIGHTS
            </p>
            <ul className="space-y-1.5 text-[12.5px] leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span style={{ color: palette.accent }} aria-hidden="true">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="border-t pt-3"
            style={{ borderColor: palette.border }}
          >
            <p
              className="mb-2 text-[10px] tracking-[0.14em] uppercase"
              style={{ color: palette.muted }}
            >
              ARCHITECTURE &amp; STACK
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border px-2 py-0.5 text-[11px]"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    color: palette.text,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.demo || project.repo || project.paper) && (
            <div
              className="flex flex-wrap gap-2 border-t pt-3.5 pb-1"
              style={{ borderColor: palette.border }}
            >
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    backgroundColor: palette.accent,
                    color: palette.accentText,
                  }}
                >
                  LIVE DEMO ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center border px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    borderColor: palette.borderStrong,
                    color: palette.text,
                  }}
                >
                  SOURCE ↗
                </a>
              )}
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center border px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                  style={{
                    borderColor: palette.borderStrong,
                    color: palette.text,
                  }}
                >
                  ARXIV ↗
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

  // Mini interactive CLI inside PING tab
  const [showCli, setShowCli] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [cliLines, setCliLines] = useState<string[]>([
    "HASIN.OS FIELD CONSOLE // TYPE 'help'",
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
      setCliLines(["HASIN.OS FIELD CONSOLE // CLEARED"]);
      return;
    }
    if (cmd === "help") {
      setCliLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "COMMANDS: whoami | work | stack | cv | theme | desk | clear",
      ]);
      return;
    }
    if (cmd === "whoami") {
      setCliLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "Hasin Ishrak — BRACU CS '26 (3.99 CGPA) · Full-Stack & AI Engineer",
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
      setCliLines((prev) => [...prev, `$ ${cmd}`, "DISPLAY MODE CYCLED."]);
      return;
    }
    if (cmd === "desk" || cmd === "crt") {
      onShowCrt();
      return;
    }
    setCliLines((prev) => [
      ...prev,
      `$ ${cmd}`,
      `ERR: '${cmd}' NOT FOUND. TYPE 'help'.`,
    ]);
  };

  // Horizontal swipe-to-switch tabs on the CRT viewport (respects vertical scroll)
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
      reducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 22 : -22 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? -18 : 18 },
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
        {/* TOP BEZEL: Speaker Louvers + Silkscreened Model Stamp + Desk Toggle */}
        <header className="flex shrink-0 items-center justify-between px-1.5 pb-2">
          <div className="flex items-center gap-2.5">
            {/* Molded Ventilation / Speaker Louvers */}
            <div className="flex gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((slot) => (
                <span
                  key={slot}
                  className="h-3.5 w-[2.5px] rounded-full bg-[#8f8062] shadow-[inset_0_1px_1px_rgba(38,31,16,0.6),0_1px_0_rgba(255,252,240,0.75)]"
                />
              ))}
            </div>
            <div className="leading-none">
              <p className="font-[family-name:var(--font-silkscreen)] text-[10px] tracking-[0.08em] text-[#453d2d]">
                HI-99 FIELD UNIT
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[8.5px] font-medium tracking-[0.14em] text-[#786b51] uppercase">
                SERIES 04 · DHAKA
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick(true);
              onShowCrt();
            }}
            className="crt-hw-btn flex h-7 cursor-pointer items-center gap-1 rounded-[5px] px-2 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] font-semibold tracking-wider text-[#3e3627]"
          >
            DESK ↗
          </button>
        </header>

        {/* RECESSED CRT SCREEN BAY */}
        <div className="crt-recess relative min-h-0 flex-1 rounded-[14px] p-[6px]">
          <div
            className="crt-screen-glass relative flex h-full w-full flex-col overflow-hidden rounded-[9px] bg-[#08080A]"
            onTouchStart={onScreenTouchStart}
            onTouchEnd={onScreenTouchEnd}
          >
            {/* CRT Glass Specular Glare (always visible even when powered off) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  "radial-gradient(120% 70% at 22% 0%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 34%, transparent 62%)",
              }}
            />

            {/* Power-Off Standby Screen */}
            {!isPoweredOn ? (
              <motion.div
                key="standby"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.16 }}
                className="flex h-full w-full flex-col items-center justify-center px-6 text-center font-[family-name:var(--font-ibm-plex-mono)]"
              >
                <p className="text-[10px] tracking-[0.22em] text-[#4c4c48] uppercase">
                  SIGNAL LOST // STANDBY
                </p>
                <button
                  type="button"
                  onClick={togglePower}
                  className="mt-4 cursor-pointer border border-[#3a3a37] px-4 py-2.5 text-[11px] tracking-[0.16em] text-[#9b9a93] uppercase transition-transform duration-100 active:scale-95"
                >
                  PRESS ⏻ TO BOOT
                </button>
              </motion.div>
            ) : null}

            {/* Live CRT Phosphor Tube Viewport */}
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
                    filter: isDegaussing ? "blur(1.5px) brightness(1.18)" : "blur(0px) brightness(1)",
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
                  className="relative flex h-full w-full flex-col font-[family-name:var(--font-ibm-plex-mono)]"
                >
                  {/* Subtle Scanlines Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      opacity: palette.scanlineOpacity,
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)",
                    }}
                  />

                  {/* In-CRT Telemetry Status Strip */}
                  <div
                    className="relative z-10 flex shrink-0 items-center justify-between border-b px-3.5 py-2 text-[10px] tracking-[0.12em]"
                    style={{ borderColor: palette.border }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="font-semibold"
                        style={{ color: palette.accent }}
                      >
                        {TABS[tabIndex].num}/{String(TABS.length).padStart(2, "0")}
                      </span>
                      <span>{TABS[tabIndex].label}</span>
                    </div>
                    <div
                      className="flex items-center gap-2.5 tabular-nums"
                      style={{ color: palette.muted }}
                    >
                      <span>{palette.label}</span>
                      <span>{clock}</span>
                    </div>
                  </div>

                  {/* Swipeable / Scrollable Screen Content */}
                  <div
                    className="relative z-10 min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-4 select-text"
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
                        {/* 01 // ABOUT */}
                        {activeTab === "about" && (
                          <div className="space-y-4">
                            {/* Lead Identity Block */}
                            <motion.div
                              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.26, ease: EASE_OUT }}
                            >
                              <p
                                className="text-[10px] tracking-[0.16em] uppercase"
                                style={{ color: palette.accent }}
                              >
                                SOFTWARE ENGINEER · AI RESEARCHER
                              </p>
                              <h1 className="mt-1.5 font-[family-name:var(--font-silkscreen)] text-[22px] leading-[1.15] tracking-tight">
                                {OS_PROFILE.name}
                              </h1>
                              <p
                                className="mt-2 text-xs leading-relaxed"
                                style={{ color: palette.muted }}
                              >
                                {OS_PROFILE.degree} · {OS_PROFILE.institution}
                              </p>
                            </motion.div>

                            {/* Telemetry KPI Strip */}
                            <motion.div
                              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: reducedMotion ? 0 : 0.05,
                                ease: EASE_OUT,
                              }}
                              className="grid grid-cols-3 border-y py-3 tabular-nums"
                              style={{ borderColor: palette.border }}
                            >
                              <div className="pr-2">
                                <p
                                  className="font-[family-name:var(--font-silkscreen)] text-base"
                                  style={{ color: palette.accent }}
                                >
                                  3.99
                                </p>
                                <p
                                  className="mt-0.5 text-[9.5px] tracking-wider uppercase"
                                  style={{ color: palette.muted }}
                                >
                                  CGPA / 4.00
                                </p>
                              </div>
                              <div
                                className="border-x px-2.5"
                                style={{ borderColor: palette.border }}
                              >
                                <p className="font-[family-name:var(--font-silkscreen)] text-base">
                                  97%
                                </p>
                                <p
                                  className="mt-0.5 text-[9.5px] tracking-wider uppercase"
                                  style={{ color: palette.muted }}
                                >
                                  A+ THESIS
                                </p>
                              </div>
                              <div className="pl-2.5">
                                <p className="font-[family-name:var(--font-silkscreen)] text-base">
                                  61K
                                </p>
                                <p
                                  className="mt-0.5 text-[9.5px] tracking-wider uppercase"
                                  style={{ color: palette.muted }}
                                >
                                  ARXIV DATA
                                </p>
                              </div>
                            </motion.div>

                            {/* Editorial Bio */}
                            <motion.div
                              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: reducedMotion ? 0 : 0.09,
                                ease: EASE_OUT,
                              }}
                              className="space-y-2.5 text-[12.5px] leading-[1.6]"
                            >
                              {OS_PROFILE.bio.map((line) => (
                                <p key={line.slice(0, 24)}>{line}</p>
                              ))}
                            </motion.div>

                            {/* Direct Command Triggers */}
                            <div className="grid grid-cols-2 gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => switchToTab(1)}
                                className="flex min-h-11 cursor-pointer items-center justify-between px-3 text-[11px] font-semibold tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                                style={{
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                }}
                              >
                                <span>OPEN WORK</span>
                                <span>→</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => switchToTab(3)}
                                className="flex min-h-11 cursor-pointer items-center justify-between border px-3 text-[11px] font-medium tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                                style={{
                                  borderColor: palette.borderStrong,
                                  color: palette.text,
                                }}
                              >
                                <span>VIEW CV</span>
                                <span>→</span>
                              </button>
                            </div>

                            <p
                              className="pt-1 text-[10px] tracking-[0.12em] uppercase"
                              style={{ color: palette.muted }}
                            >
                              LOC // {OS_PROFILE.location} · SWIPE OR PRESS KEYS
                            </p>
                          </div>
                        )}

                        {/* 02 // WORK */}
                        {activeTab === "work" && (
                          <div className="space-y-3.5">
                            {/* Category Filter Bar */}
                            <div
                              className="flex gap-1.5 overflow-x-auto pb-1"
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
                                    className="shrink-0 cursor-pointer border px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] transition-transform duration-100 active:scale-95"
                                    style={{
                                      borderColor: selected
                                        ? palette.accent
                                        : palette.border,
                                      backgroundColor: selected
                                        ? palette.accent
                                        : "transparent",
                                      color: selected
                                        ? palette.accentText
                                        : palette.muted,
                                    }}
                                  >
                                    {f.label}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Numbered Editorial Index */}
                            <div
                              className="divide-y border-y"
                              style={{ borderColor: palette.border }}
                            >
                              {filteredProjects.map((project, idx) => (
                                <button
                                  key={project.id}
                                  type="button"
                                  onClick={() => {
                                    playClick(false);
                                    setActiveProject(project);
                                  }}
                                  className="group flex w-full cursor-pointer items-start justify-between gap-3 py-3.5 text-left transition-transform duration-100 active:scale-[0.985]"
                                  style={{ borderColor: palette.border }}
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 text-[10px] tracking-[0.12em]">
                                      <span
                                        className="tabular-nums font-semibold"
                                        style={{ color: palette.accent }}
                                      >
                                        {String(idx + 1).padStart(2, "0")}
                                      </span>
                                      <span
                                        className="truncate uppercase"
                                        style={{ color: palette.muted }}
                                      >
                                        {project.category}
                                      </span>
                                    </div>
                                    <h3 className="mt-1 font-[family-name:var(--font-silkscreen)] text-[13px] leading-snug">
                                      {project.name}
                                    </h3>
                                    <p
                                      className="mt-1 line-clamp-2 text-[12px] leading-relaxed"
                                      style={{ color: palette.muted }}
                                    >
                                      {project.summary}
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
                                    <span
                                      className="text-[10px] tabular-nums"
                                      style={{ color: palette.muted }}
                                    >
                                      {project.year}
                                    </span>
                                    <span
                                      className="text-xs font-semibold"
                                      style={{ color: palette.accent }}
                                    >
                                      SPEC ↗
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>

                            <p
                              className="text-[10px] tracking-[0.12em] uppercase"
                              style={{ color: palette.muted }}
                            >
                              TAP ANY ROW TO INSPECT FULL DOSSIER
                            </p>
                          </div>
                        )}

                        {/* 03 // STACK (Hardware Spec Table) */}
                        {activeTab === "stack" && (
                          <div className="space-y-3">
                            <div
                              className="flex items-baseline justify-between border-b pb-2"
                              style={{ borderColor: palette.border }}
                            >
                              <h2 className="font-[family-name:var(--font-silkscreen)] text-sm">
                                TECH MATRIX
                              </h2>
                              <span
                                className="text-[10px] tracking-widest uppercase"
                                style={{ color: palette.muted }}
                              >
                                {OS_SKILLS.length} GROUPS
                              </span>
                            </div>

                            <div
                              className="divide-y"
                              style={{ borderColor: palette.border }}
                            >
                              {OS_SKILLS.map((group, idx) => (
                                <section
                                  key={group.group}
                                  className="py-3 first:pt-1"
                                  style={{ borderColor: palette.border }}
                                >
                                  <div className="flex items-center justify-between">
                                    <h3
                                      className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                                      style={{ color: palette.accent }}
                                    >
                                      {String(idx + 1).padStart(2, "0")} {"//"} {group.group}
                                    </h3>
                                    <span
                                      className="text-[10px] tabular-nums"
                                      style={{ color: palette.muted }}
                                    >
                                      [{group.items.length}]
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-[12.5px] leading-[1.65]">
                                    {group.items.join(" · ")}
                                  </p>
                                </section>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 04 // CV DOSSIER */}
                        {activeTab === "cv" && (
                          <div className="space-y-4">
                            <div
                              className="flex items-center justify-between gap-2 border-b pb-3"
                              style={{ borderColor: palette.border }}
                            >
                              <div>
                                <p className="font-[family-name:var(--font-silkscreen)] text-sm">
                                  {OS_PROFILE.name}
                                </p>
                                <p
                                  className="mt-0.5 text-[11px]"
                                  style={{ color: palette.accent }}
                                >
                                  {OS_PROFILE.cgpa}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={handleDownloadResume}
                                className="min-h-10 shrink-0 cursor-pointer px-3 py-2 text-[10.5px] font-semibold tracking-wider uppercase transition-transform duration-100 active:scale-95"
                                style={{
                                  backgroundColor: palette.accent,
                                  color: palette.accentText,
                                }}
                              >
                                {downloadedCv ? "SAVED ✓" : "EXPORT .TXT"}
                              </button>
                            </div>

                            <section className="space-y-1">
                              <p
                                className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                                style={{ color: palette.accent }}
                              >
                                01 // EDUCATION
                              </p>
                              <p className="text-[13px] font-medium">
                                {OS_PROFILE.degree}
                              </p>
                              <p
                                className="text-xs"
                                style={{ color: palette.muted }}
                              >
                                {OS_PROFILE.institution}
                              </p>
                              <p
                                className="text-[11px]"
                                style={{ color: palette.muted }}
                              >
                                HSC &amp; SSC: GPA 5.00 / 5.00
                              </p>
                            </section>

                            <section
                              className="space-y-2.5 border-t pt-3"
                              style={{ borderColor: palette.border }}
                            >
                              <p
                                className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                                style={{ color: palette.accent }}
                              >
                                02 // EXPERIENCE
                              </p>
                              <div>
                                <p className="text-[13px] font-medium">
                                  Student Tutor, CSE110 · BRACU
                                </p>
                                <p
                                  className="text-[11px]"
                                  style={{ color: palette.muted }}
                                >
                                  Summer 2025 – Summer 2026 · 40+ students/sem
                                  in Java &amp; debugging
                                </p>
                              </div>
                              <div>
                                <p className="text-[13px] font-medium">
                                  Freelance Telegram Bot Developer
                                </p>
                                <p
                                  className="text-[11px]"
                                  style={{ color: palette.muted }}
                                >
                                  python-telegram-bot · Groq, Gemini, OpenAI,
                                  DeepSeek APIs
                                </p>
                              </div>
                            </section>

                            <section
                              className="space-y-1.5 border-t pt-3"
                              style={{ borderColor: palette.border }}
                            >
                              <p
                                className="text-[10px] font-semibold tracking-[0.14em] uppercase"
                                style={{ color: palette.accent }}
                              >
                                03 // DISTINCTIONS
                              </p>
                              <ul className="space-y-1 text-[12px] leading-relaxed">
                                <li>
                                  ▸ Thesis: Cattle Health MTL (Grade A+, 97/100)
                                </li>
                                <li>
                                  ▸ Co-author: BDBBQ (61,312 QA records, arXiv)
                                </li>
                                <li>
                                  ▸ FusionBoard: Top 4 in CSE471 Showcase
                                </li>
                              </ul>
                            </section>
                          </div>
                        )}

                        {/* 05 // PING + INLINE FIELD CONSOLE */}
                        {activeTab === "ping" && (
                          <div className="space-y-3.5">
                            {/* Primary Email Action */}
                            <div
                              className="border p-3"
                              style={{
                                borderColor: palette.borderStrong,
                                backgroundColor: palette.surface,
                              }}
                            >
                              <p
                                className="text-[10px] tracking-[0.14em] uppercase"
                                style={{ color: palette.accent }}
                              >
                                DIRECT TRANSMISSION
                              </p>
                              <p className="mt-1 break-all text-[13px] font-medium">
                                {OS_PROFILE.email}
                              </p>
                              <div className="mt-3 grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={handleCopyEmail}
                                  className="min-h-10 cursor-pointer px-3 text-[11px] font-semibold tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                                  style={{
                                    backgroundColor: palette.accent,
                                    color: palette.accentText,
                                  }}
                                >
                                  <span
                                    className="inline-block transition-[opacity,filter] duration-150"
                                    style={{
                                      filter: copiedEmail
                                        ? "blur(0px)"
                                        : "blur(0px)",
                                    }}
                                  >
                                    {copiedEmail ? "COPIED ✓" : "COPY EMAIL"}
                                  </span>
                                </button>
                                <a
                                  href={`mailto:${OS_PROFILE.email}`}
                                  className="flex min-h-10 items-center justify-center border px-3 text-[11px] font-medium tracking-wider uppercase transition-transform duration-100 active:scale-[0.97]"
                                  style={{
                                    borderColor: palette.borderStrong,
                                    color: palette.text,
                                  }}
                                >
                                  OPEN MAIL ↗
                                </a>
                              </div>
                            </div>

                            {/* Channel Directory */}
                            <div
                              className="divide-y border-y"
                              style={{ borderColor: palette.border }}
                            >
                              {[
                                {
                                  k: "GH",
                                  label: "GitHub",
                                  val: "Hasinish",
                                  href: OS_PROFILE.github,
                                },
                                {
                                  k: "IN",
                                  label: "LinkedIn",
                                  val: "Hasin Ishrak",
                                  href: OS_PROFILE.linkedin,
                                },
                                {
                                  k: "CF",
                                  label: "Codeforces",
                                  val: "Hasinish",
                                  href: OS_PROFILE.codeforces,
                                },
                                {
                                  k: "LC",
                                  label: "LeetCode",
                                  val: "hasinishrak2015",
                                  href: OS_PROFILE.leetcode,
                                },
                                {
                                  k: "IG",
                                  label: "Art Gallery",
                                  val: "@the_47_gallery",
                                  href: OS_PROFILE.art,
                                },
                              ].map((link) => (
                                <a
                                  key={link.k}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-h-11 items-center justify-between py-2.5 text-xs transition-transform duration-100 active:scale-[0.985]"
                                  style={{ borderColor: palette.border }}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span
                                      className="w-6 text-[10px] font-semibold"
                                      style={{ color: palette.accent }}
                                    >
                                      {link.k}
                                    </span>
                                    <span>{link.label}</span>
                                  </div>
                                  <span style={{ color: palette.muted }}>
                                    {link.val} ↗
                                  </span>
                                </a>
                              ))}
                            </div>

                            {/* Interactive Field Terminal Toggle */}
                            <div>
                              <button
                                type="button"
                                onClick={() => {
                                  playClick(false);
                                  setShowCli((v) => !v);
                                }}
                                className="flex min-h-10 w-full cursor-pointer items-center justify-between border px-3 text-[11px] tracking-wider uppercase transition-transform duration-100 active:scale-[0.985]"
                                style={{
                                  borderColor: palette.border,
                                  color: palette.muted,
                                }}
                              >
                                <span>&gt;_ FIELD TERMINAL</span>
                                <span>{showCli ? "HIDE" : "OPEN"}</span>
                              </button>

                              {showCli && (
                                <div
                                  className="mt-2 border p-2.5 text-[11px]"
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
                                            : palette.text,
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
                                      className="cursor-pointer px-2 py-1 text-[10px] font-semibold uppercase"
                                      style={{
                                        backgroundColor: palette.accent,
                                        color: palette.accentText,
                                      }}
                                    >
                                      RUN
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

                  {/* In-CRT Drag-to-Dismiss Project Dossier Sheet */}
                  <AnimatePresence>
                    {activeProject ? (
                      <ProjectDossierSheet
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

        {/* LOWER HARDWARE CONTROL CHIN (Matches photographed CRT monitor controls!) */}
        <div className="mt-2.5 flex shrink-0 flex-col gap-2 px-0.5">
          {/* Row 1: Physical Monitor Chin (Brightness Switch + Hardware Badge + Green LED + Power Switch) */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={cycleCrtMode}
              aria-label={`Cycle display mode (current: ${palette.label})`}
              className="crt-hw-btn flex h-9 min-w-[74px] cursor-pointer items-center justify-center gap-1.5 rounded-[5px] px-2.5 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] font-semibold text-[#3f3728]"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <span>{palette.label}</span>
            </button>

            <span className="font-[family-name:var(--font-ibm-plex-mono)] text-[9px] font-semibold tracking-[0.2em] text-[#6d6046] uppercase">
              HASIN · OS
            </span>

            <div className="flex items-center gap-2.5">
              {/* Glowing Phosphor Green Power LED */}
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
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v8" />
                  <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                </svg>
              </button>
            </div>
          </div>

          {/* Row 2: Sculpted 90s Mechanical Keyboard Function Keycaps */}
          <nav
            aria-label="Hardware function keys"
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
                  className="crt-keycap relative flex min-h-[46px] cursor-pointer flex-col items-center justify-center rounded-[6px] px-1 py-1.5 text-center"
                >
                  {/* Embedded Keycap Indicator LED */}
                  <span
                    aria-hidden="true"
                    className="mb-1 h-[4px] w-3 rounded-full transition-colors duration-150"
                    style={{
                      backgroundColor: isActive ? "#29c716" : "#a89b7e",
                      boxShadow: isActive
                        ? "0 0 6px rgba(57,255,20,0.85)"
                        : "inset 0 1px 1px rgba(0,0,0,0.28)",
                    }}
                  />
                  <span className="font-[family-name:var(--font-ibm-plex-mono)] text-[8.5px] font-semibold tracking-wider text-[#6a5d43] tabular-nums">
                    {tab.num}
                  </span>
                  <span className="mt-0.5 font-[family-name:var(--font-silkscreen)] text-[8.5px] leading-none tracking-tight text-[#2e281d]">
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
