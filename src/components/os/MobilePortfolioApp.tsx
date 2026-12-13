"use client";

import { useState } from "react";
import { OS_PROFILE, OS_PROJECTS, OS_SKILLS, type OsAppId } from "@/data/osData";
import { PixelIcon } from "./PixelIcons";

type MobileTab = Exclude<OsAppId, "terminal">;

const TABS: { id: MobileTab; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

interface MobilePortfolioAppProps {
  onShowCrt: () => void;
}

export function MobilePortfolioApp({ onShowCrt }: MobilePortfolioAppProps) {
  const [activeTab, setActiveTab] = useState<MobileTab>("about");

  const handleDownloadResume = () => {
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
    <div className="flex h-dvh w-screen flex-col bg-[#0d0d0d] font-[family-name:var(--font-ibm-plex-mono)] text-[#f2f2f2]">
      {/* Top App Bar */}
      <header className="flex shrink-0 items-center justify-between border-b border-[#2b2b2b] bg-[#141414] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 bg-[#FDD403]" aria-hidden="true" />
          <span className="font-[family-name:var(--font-silkscreen)] text-sm tracking-tight text-white">
            HASIN.OS
          </span>
          <span className="border border-[#FDD403]/50 bg-[#FDD403]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#FDD403]">
            3.99 CGPA
          </span>
        </div>

        <button
          type="button"
          onClick={onShowCrt}
          className="cursor-pointer border border-[#404040] bg-[#1c1c1c] px-2.5 py-1.5 text-[11px] font-medium text-[#e5e5e5] active:bg-[#2a2a2a]"
        >
          CRT View
        </button>
      </header>

      {/* Scrollable Main Content */}
      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5 select-text">
        {activeTab === "about" && (
          <div className="space-y-5">
            <section className="border border-[#2e2e2e] bg-[#141414] p-4">
              <p className="text-xs uppercase tracking-widest text-[#FDD403]">
                Software Engineer · AI Researcher
              </p>
              <h1 className="mt-1.5 font-[family-name:var(--font-silkscreen)] text-xl text-white">
                {OS_PROFILE.name}
              </h1>
              <p className="mt-2 text-sm text-[#d4d4d4]">{OS_PROFILE.degree}</p>
              <p className="text-xs text-[#9a9a9a]">{OS_PROFILE.institution}</p>
              <p className="mt-1.5 text-sm font-semibold text-[#FDD403]">{OS_PROFILE.cgpa}</p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#d4d4d4]">
              {OS_PROFILE.bio.map((line) => (
                <p key={line.slice(0, 24)} className="border-l-2 border-[#FDD403]/60 pl-3">
                  {line}
                </p>
              ))}
            </section>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className="cursor-pointer bg-[#FDD403] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0d0d0d] active:opacity-90"
              >
                View Projects
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className="cursor-pointer border border-[#525252] bg-[#161616] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white active:bg-[#222]"
              >
                Contact Me
              </button>
            </div>

            <p className="pt-1 text-xs text-[#8a8a8a]">Location: {OS_PROFILE.location}</p>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-[family-name:var(--font-silkscreen)] text-base text-white">
                Projects ({OS_PROJECTS.length})
              </h2>
              <span className="text-xs text-[#9a9a9a]">Tap links to open</span>
            </div>

            {OS_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="space-y-3 border border-[#2e2e2e] bg-[#141414] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-[family-name:var(--font-silkscreen)] text-sm text-white">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#FDD403]">{project.category}</p>
                  </div>
                  <span className="shrink-0 border border-[#3a3a3a] px-2 py-0.5 text-xs text-[#b5b5b5]">
                    {project.year}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#e5e5e5]">{project.summary}</p>

                <ul className="space-y-1.5 border-t border-[#262626] pt-2.5 text-xs leading-relaxed text-[#bdbdbd]">
                  {project.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#333333] bg-[#1b1b1b] px-2 py-0.5 text-[11px] text-[#d4d4d4]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.demo || project.repo || project.paper) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#FDD403] px-3 py-2 text-xs font-bold text-[#0d0d0d]"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#525252] bg-[#1c1c1c] px-3 py-2 text-xs font-medium text-white"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.paper && (
                      <a
                        href={project.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#525252] bg-[#1c1c1c] px-3 py-2 text-xs font-medium text-white"
                      >
                        arXiv Paper ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-base text-white">
              Technical Skills
            </h2>

            {OS_SKILLS.map((cat) => (
              <section
                key={cat.group}
                className="border border-[#2e2e2e] bg-[#141414] p-4"
              >
                <h3 className="font-[family-name:var(--font-silkscreen)] text-xs text-[#FDD403]">
                  {cat.group}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[#3a3a3a] bg-[#1b1b1b] px-2.5 py-1 text-xs text-[#e5e5e5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {activeTab === "resume" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 border border-[#2e2e2e] bg-[#141414] p-4">
              <div>
                <h2 className="font-[family-name:var(--font-silkscreen)] text-sm text-white">
                  {OS_PROFILE.name}
                </h2>
                <p className="mt-1 text-xs text-[#FDD403]">{OS_PROFILE.cgpa}</p>
              </div>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="shrink-0 cursor-pointer bg-[#FDD403] px-3 py-2.5 text-xs font-bold text-[#0d0d0d]"
              >
                Download .TXT
              </button>
            </div>

            <section className="space-y-1.5 border border-[#2e2e2e] bg-[#141414] p-4">
              <h3 className="font-[family-name:var(--font-silkscreen)] text-xs text-[#FDD403]">
                Education
              </h3>
              <p className="text-sm font-medium text-white">{OS_PROFILE.degree}</p>
              <p className="text-xs text-[#b5b5b5]">{OS_PROFILE.institution}</p>
              <p className="pt-1 text-xs text-[#9a9a9a]">HSC &amp; SSC: GPA 5.00 / 5.00</p>
            </section>

            <section className="space-y-3 border border-[#2e2e2e] bg-[#141414] p-4">
              <h3 className="font-[family-name:var(--font-silkscreen)] text-xs text-[#FDD403]">
                Experience
              </h3>
              <div>
                <p className="text-sm font-medium text-white">
                  Student Tutor, CSE110 · BRAC University
                </p>
                <p className="text-xs text-[#9a9a9a]">Summer 2025 – Summer 2026</p>
                <p className="mt-1 text-xs leading-relaxed text-[#cfcfcf]">
                  Mentored 40+ students/semester in Java, code reviews, and live debugging.
                </p>
              </div>
              <div className="border-t border-[#262626] pt-2.5">
                <p className="text-sm font-medium text-white">
                  Freelance Telegram Bot Developer
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#cfcfcf]">
                  python-telegram-bot + Groq, Gemini, OpenAI, and DeepSeek APIs.
                </p>
              </div>
            </section>

            <section className="space-y-2 border border-[#2e2e2e] bg-[#141414] p-4">
              <h3 className="font-[family-name:var(--font-silkscreen)] text-xs text-[#FDD403]">
                Highlights
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#d4d4d4]">
                <li>• Thesis: Cattle Health MTL (Grade A+, 97/100)</li>
                <li>• Co-author: BDBBQ (61,312 bilingual QA records, arXiv)</li>
                <li>• FusionBoard: Top 4 in CSE471 Showcase</li>
              </ul>
            </section>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-base text-white">
              Get In Touch
            </h2>
            <p className="text-xs text-[#a3a3a3]">
              Open to Software Engineer roles &amp; freelance builds.
            </p>

            {[
              { label: "Email", value: OS_PROFILE.email, href: `mailto:${OS_PROFILE.email}` },
              { label: "GitHub", value: "github.com/Hasinish", href: OS_PROFILE.github },
              { label: "LinkedIn", value: "Hasin Ishrak", href: OS_PROFILE.linkedin },
              { label: "Codeforces", value: "Hasinish", href: OS_PROFILE.codeforces },
              { label: "LeetCode", value: "hasinishrak2015", href: OS_PROFILE.leetcode },
              { label: "Art (@the_47_gallery)", value: "Instagram", href: OS_PROFILE.art },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#2e2e2e] bg-[#141414] px-4 py-3.5 active:bg-[#1f1f1f]"
              >
                <div>
                  <p className="text-xs text-[#FDD403]">{item.label}</p>
                  <p className="mt-0.5 text-sm text-white">{item.value}</p>
                </div>
                <span className="text-sm text-[#9a9a9a]">↗</span>
              </a>
            ))}
          </div>
        )}
      </main>

      {/* Bottom Tab Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="grid shrink-0 grid-cols-5 border-t border-[#2b2b2b] bg-[#141414] pb-[env(safe-area-inset-bottom)]"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1 py-2.5 text-[10px] transition-colors ${
                isActive ? "bg-[#1e1e1e] text-[#FDD403]" : "text-[#9a9a9a]"
              }`}
            >
              <div className="scale-75">
                <PixelIcon id={tab.id} />
              </div>
              <span className="font-[family-name:var(--font-silkscreen)]">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
