"use client";

import { useEffect, useRef, useState } from "react";
import { OS_PROFILE, OS_PROJECTS, OS_SKILLS, type OsAppId } from "@/data/osData";
import type { OsTheme } from "../RetroWindow";

export function AboutApp({ theme }: { theme: OsTheme }) {
  const w98 = theme === "win98";
  return (
    <div className="space-y-3">
      <div className={`border-b pb-2 ${w98 ? "border-[#c0c0c0]" : "border-[#3a3a3a]"}`}>
        <p className={`font-[family-name:var(--font-silkscreen)] text-xs ${w98 ? "text-[#000080]" : "text-white"}`}>
          {OS_PROFILE.name}
        </p>
        <p className={`mt-1 ${w98 ? "text-[#222222]" : "text-[#b5b5b5]"}`}>{OS_PROFILE.degree}</p>
        <p className={w98 ? "text-[#4a4a4a]" : "text-[#9a9a9a]"}>{OS_PROFILE.institution}</p>
        <p className={`mt-0.5 font-medium ${w98 ? "text-[#000000]" : "text-[#f2f2f2]"}`}>{OS_PROFILE.cgpa}</p>
      </div>

      <div className="space-y-2.5">
        {OS_PROFILE.bio.map((line) => (
          <p key={line.slice(0, 24)} className={w98 ? "text-[#111111]" : "text-[#d4d4d4]"}>
            {line}
          </p>
        ))}
      </div>

      <div className={`border-t pt-2 text-[10px] ${w98 ? "border-[#c0c0c0] text-[#4a4a4a]" : "border-[#3a3a3a] text-[#9a9a9a]"}`}>
        Location: {OS_PROFILE.location}
      </div>
    </div>
  );
}

export function ProjectsApp({ theme }: { theme: OsTheme }) {
  const [selectedId, setSelectedId] = useState(OS_PROJECTS[0].id);
  const active = OS_PROJECTS.find((p) => p.id === selectedId) ?? OS_PROJECTS[0];
  const w98 = theme === "win98";

  return (
    <div className="flex flex-col gap-3">
      <div className={`grid grid-cols-2 gap-1 border-b pb-2.5 sm:grid-cols-3 ${w98 ? "border-[#c0c0c0]" : "border-[#3a3a3a]"}`}>
        {OS_PROJECTS.map((project) => {
          const isSelected = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id)}
              className={`cursor-pointer border px-2 py-1 text-left text-[10px] transition-colors ${
                w98
                  ? isSelected
                    ? "border-[#000080] bg-[#000080] text-[#ffffff]"
                    : "border-t-[#ffffff] border-l-[#ffffff] border-r-[#808080] border-b-[#808080] bg-[#c0c0c0] text-[#000000] hover:bg-[#d4d0c8]"
                  : isSelected
                    ? "border-[#f2f2f2] bg-[#f2f2f2] text-[#0d0d0d]"
                    : "border-[#3a3a3a] bg-[#161616] text-[#d4d4d4] hover:border-[#8c8c8c]"
              }`}
            >
              {project.name}
            </button>
          );
        })}
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className={`font-[family-name:var(--font-silkscreen)] text-xs ${w98 ? "text-[#000080]" : "text-white"}`}>
            {active.name}
          </h3>
          <span className={`text-[10px] ${w98 ? "text-[#555555]" : "text-[#9a9a9a]"}`}>{active.year}</span>
        </div>

        <p className={`text-[10px] ${w98 ? "text-[#4a4a4a]" : "text-[#a3a3a3]"}`}>{active.category}</p>
        <p className={w98 ? "text-[#000000]" : "text-[#e5e5e5]"}>{active.summary}</p>

        <ul className={`space-y-1 border-t pt-2 ${w98 ? "border-[#d4d0c8]" : "border-[#2e2e2e]"}`}>
          {active.highlights.map((h) => (
            <li key={h} className={w98 ? "text-[#222222]" : "text-[#bdbdbd]"}>
              - {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1 pt-1">
          {active.stack.map((tech) => (
            <span
              key={tech}
              className={`border px-1.5 py-0.5 text-[10px] ${
                w98
                  ? "border-[#808080] bg-[#ece9d8] text-[#000000]"
                  : "border-[#3a3a3a] bg-[#191919] text-[#d4d4d4]"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {(active.repo || active.demo || active.paper) ? (
          <div className={`flex flex-wrap gap-2 border-t pt-2.5 ${w98 ? "border-[#d4d0c8]" : "border-[#2e2e2e]"}`}>
            {active.repo ? (
              <a
                href={active.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  w98
                    ? "border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] px-2 py-1 text-[10px] text-[#000000] hover:bg-[#d4d0c8]"
                    : "border border-[#e5e5e5] px-2 py-1 text-[10px] text-[#f2f2f2] hover:bg-[#f2f2f2] hover:text-[#0d0d0d]"
                }
              >
                [GitHub]
              </a>
            ) : null}
            {active.demo ? (
              <a
                href={active.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  w98
                    ? "border border-[#000080] bg-[#000080] px-2 py-1 text-[10px] text-[#ffffff] hover:bg-[#1010a0]"
                    : "border border-[#e5e5e5] bg-[#f2f2f2] px-2 py-1 text-[10px] text-[#0d0d0d] hover:bg-white"
                }
              >
                [Live Demo]
              </a>
            ) : null}
            {active.paper ? (
              <a
                href={active.paper}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  w98
                    ? "border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] px-2 py-1 text-[10px] text-[#000000] hover:bg-[#d4d0c8]"
                    : "border border-[#e5e5e5] px-2 py-1 text-[10px] text-[#f2f2f2] hover:bg-[#f2f2f2] hover:text-[#0d0d0d]"
                }
              >
                [arXiv Paper]
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function SkillsApp({ theme }: { theme: OsTheme }) {
  const w98 = theme === "win98";
  return (
    <div className="space-y-3">
      {OS_SKILLS.map((cat) => (
        <div
          key={cat.group}
          className={`border-b pb-2.5 last:border-b-0 ${w98 ? "border-[#d4d0c8]" : "border-[#2e2e2e]"}`}
        >
          <p className={`font-[family-name:var(--font-silkscreen)] text-[10px] ${w98 ? "text-[#000080]" : "text-white"}`}>
            {cat.group}
          </p>
          <p className={`mt-1 ${w98 ? "text-[#111111]" : "text-[#cfcfcf]"}`}>
            {cat.items.join(" · ")}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ResumeApp({ theme }: { theme: OsTheme }) {
  const w98 = theme === "win98";

  const handleDownloadTxt = () => {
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
      ...OS_PROJECTS.map((p) => `- ${p.name} (${p.year}) [${p.category}]: ${p.summary}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Hasin_Ishrak_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 ${w98 ? "border-[#c0c0c0]" : "border-[#3a3a3a]"}`}>
        <div>
          <p className={`font-[family-name:var(--font-silkscreen)] text-xs ${w98 ? "text-[#000080]" : "text-white"}`}>
            {OS_PROFILE.name}
          </p>
          <p className={`text-[10px] ${w98 ? "text-[#4a4a4a]" : "text-[#9a9a9a]"}`}>{OS_PROFILE.cgpa}</p>
        </div>
        <button
          type="button"
          onClick={handleDownloadTxt}
          className={
            w98
              ? "cursor-pointer border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] px-2.5 py-1 text-[10px] font-medium text-[#000000] hover:bg-[#d4d0c8]"
              : "cursor-pointer border border-[#f2f2f2] bg-[#f2f2f2] px-2.5 py-1 text-[10px] font-medium text-[#0d0d0d] hover:bg-white"
          }
        >
          [Download .TXT]
        </button>
      </div>

      <div>
        <p className={`font-[family-name:var(--font-silkscreen)] text-[10px] ${w98 ? "text-[#000080]" : "text-white"}`}>
          EDUCATION
        </p>
        <p className={`mt-1 ${w98 ? "text-[#000000]" : "text-[#e5e5e5]"}`}>{OS_PROFILE.degree}</p>
        <p className={w98 ? "text-[#333333]" : "text-[#a3a3a3]"}>{OS_PROFILE.institution}</p>
        <p className={`mt-1 text-[10px] ${w98 ? "text-[#555555]" : "text-[#9a9a9a]"}`}>HSC &amp; SSC: GPA 5.00 / 5.00</p>
      </div>

      <div className={`border-t pt-2 ${w98 ? "border-[#d4d0c8]" : "border-[#2e2e2e]"}`}>
        <p className={`font-[family-name:var(--font-silkscreen)] text-[10px] ${w98 ? "text-[#000080]" : "text-white"}`}>
          EXPERIENCE
        </p>
        <p className={`mt-1 ${w98 ? "text-[#000000]" : "text-[#e5e5e5]"}`}>
          Student Tutor, CSE110 · BRAC University (2025–2026)
        </p>
        <p className={w98 ? "text-[#333333]" : "text-[#a3a3a3]"}>
          Mentored 40+ students/semester in Java, code reviews, and debugging.
        </p>
        <p className={`mt-1.5 ${w98 ? "text-[#000000]" : "text-[#e5e5e5]"}`}>Freelance Telegram Bot Developer</p>
        <p className={w98 ? "text-[#333333]" : "text-[#a3a3a3]"}>
          python-telegram-bot + Groq, Gemini, OpenAI, and DeepSeek APIs.
        </p>
      </div>

      <div className={`border-t pt-2 ${w98 ? "border-[#d4d0c8]" : "border-[#2e2e2e]"}`}>
        <p className={`font-[family-name:var(--font-silkscreen)] text-[10px] ${w98 ? "text-[#000080]" : "text-white"}`}>
          HIGHLIGHTS
        </p>
        <ul className={`mt-1 space-y-1 ${w98 ? "text-[#111111]" : "text-[#cfcfcf]"}`}>
          <li>- Thesis: Cattle Health MTL (Grade A+, 97/100)</li>
          <li>- Co-author: BDBBQ (61,312 bilingual QA records, arXiv)</li>
          <li>- FusionBoard: Top 4 in CSE471 Showcase</li>
          <li>- Aether Goals: Next.js 15 + Supabase + Capacitor Android</li>
        </ul>
      </div>
    </div>
  );
}

export function ContactApp({ theme }: { theme: OsTheme }) {
  const [copied, setCopied] = useState(false);
  const w98 = theme === "win98";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OS_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { label: "Email", value: OS_PROFILE.email, href: `mailto:${OS_PROFILE.email}` },
    { label: "GitHub", value: "github.com/Hasinish", href: OS_PROFILE.github },
    { label: "LinkedIn", value: "in/hasin-ishrak-396148167", href: OS_PROFILE.linkedin },
    { label: "Codeforces", value: "profile/Hasinish", href: OS_PROFILE.codeforces },
    { label: "LeetCode", value: "u/hasinishrak2015", href: OS_PROFILE.leetcode },
    { label: "Art (@the_47_gallery)", value: "instagram.com/the_47_gallery", href: OS_PROFILE.art },
  ];

  return (
    <div className="space-y-3">
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 ${w98 ? "border-[#c0c0c0]" : "border-[#3a3a3a]"}`}>
        <span className={w98 ? "text-[#000000]" : "text-[#e5e5e5]"}>{OS_PROFILE.email}</span>
        <button
          type="button"
          onClick={copyEmail}
          className={
            w98
              ? "cursor-pointer border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] px-2 py-0.5 text-[10px] text-[#000000] hover:bg-[#d4d0c8]"
              : "cursor-pointer border border-[#e5e5e5] px-2 py-0.5 text-[10px] text-[#f2f2f2] hover:bg-[#f2f2f2] hover:text-[#0d0d0d]"
          }
        >
          {copied ? "[Copied]" : "[Copy]"}
        </button>
      </div>

      <div className={`divide-y ${w98 ? "divide-[#d4d0c8]" : "divide-[#292929]"}`}>
        {links.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className={`flex items-center justify-between gap-2 py-2 ${
              w98 ? "text-[#000080] hover:underline" : "text-[#d4d4d4] hover:text-white"
            }`}
          >
            <span>{item.label}</span>
            <span className={`truncate text-[10px] ${w98 ? "text-[#555555]" : "text-[#9a9a9a]"}`}>
              {item.value} -&gt;
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

interface TerminalLine {
  id: number;
  text: string;
}

export function TerminalApp({
  theme,
  onOpenApp,
}: {
  theme: OsTheme;
  onOpenApp: (id: OsAppId) => void;
}) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, text: theme === "win98" ? "HASIN.OS MS-DOS PROMPT [Version 98]" : "HASIN.OS MONOCHROME SHELL v1.0" },
    { id: 2, text: "Type 'help' for available commands." },
  ]);
  const nextIdRef = useRef(3);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const pushLines = (texts: string[]) => {
    setLines((prev) => [
      ...prev,
      ...texts.map((text) => {
        const id = nextIdRef.current;
        nextIdRef.current += 1;
        return { id, text };
      }),
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    setInput("");

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    const out: string[] = [`$ ${raw}`];

    if (cmd === "help") {
      out.push(
        "Commands: help, about, projects, skills, resume, contact, open <app>, whoami, date, clear"
      );
    } else if (cmd === "whoami") {
      out.push(`${OS_PROFILE.name} — ${OS_PROFILE.degree} (${OS_PROFILE.cgpa})`);
    } else if (cmd === "date") {
      out.push(new Date().toLocaleString());
    } else if (cmd === "about") {
      out.push(...OS_PROFILE.bio);
    } else if (cmd === "projects") {
      OS_PROJECTS.forEach((p) => out.push(`- ${p.name} (${p.year}): ${p.summary}`));
    } else if (cmd === "skills") {
      OS_SKILLS.forEach((s) => out.push(`${s.group}: ${s.items.join(", ")}`));
    } else if (cmd === "resume") {
      out.push(`${OS_PROFILE.institution} | ${OS_PROFILE.cgpa}`);
      out.push("Opening Resume window...");
      onOpenApp("resume");
    } else if (cmd === "contact") {
      out.push(`Email: ${OS_PROFILE.email}`);
      out.push(`GitHub: ${OS_PROFILE.github}`);
      out.push(`LinkedIn: ${OS_PROFILE.linkedin}`);
    } else if (cmd.startsWith("open ")) {
      const target = cmd.replace("open ", "").trim() as OsAppId;
      const valid: OsAppId[] = ["about", "projects", "skills", "resume", "contact", "terminal"];
      if (valid.includes(target)) {
        onOpenApp(target);
        out.push(`Opened '${target}'.`);
      } else {
        out.push(`Unknown app '${target}'. Try: about, projects, skills, resume, contact.`);
      }
    } else {
      out.push(`Command not found: ${raw}. Type 'help'.`);
    }

    pushLines(out);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-2 bg-[#0a0a0a] p-2 text-[#e5e5e5]">
      <div className="space-y-1">
        {lines.map((line) => (
          <p key={line.id} className="break-words text-[#e5e5e5]">
            {line.text}
          </p>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-1.5 border-t border-[#2e2e2e] pt-2">
        <span className="shrink-0 text-[#f2f2f2]">hasin@crt:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help"
          aria-label="Terminal command input"
          className="w-full bg-transparent text-[#ffffff] placeholder-[#666666] focus:outline-none"
        />
      </form>
    </div>
  );
}
