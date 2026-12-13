"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { DESKTOP_APPS, type OsWindowManager } from "@/hooks/useOsWindowManager";
import { PixelIcon } from "./PixelIcons";
import { RetroWindow, type OsTheme } from "./RetroWindow";
import { playKeyClick, playUiClick } from "@/lib/crtSound";
import {
  AboutApp,
  ContactApp,
  ProjectsApp,
  ResumeApp,
  SkillsApp,
  TerminalApp,
} from "./apps/OsApps";

interface RetroOsDesktopProps {
  manager: OsWindowManager;
  interactive?: boolean;
  isBooting?: boolean;
  theme?: OsTheme;
  compactTaskbar?: boolean;
  mobileLayout?: boolean;
  onToggleTheme?: () => void;
  onExitMonitor?: () => void;
}

export function RetroOsDesktop({
  manager,
  interactive = true,
  isBooting = false,
  theme = "mono",
  compactTaskbar = false,
  mobileLayout = false,
  onToggleTheme,
  onExitMonitor,
}: RetroOsDesktopProps) {
  const {
    windows,
    focusedId,
    openOrFocusApp,
    focusWindow,
    moveWindow,
    minimizeWindow,
    closeWindow,
  } = manager;
  const [clock, setClock] = useState("12:00");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClock(`${hh}:${mm}`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const openWindows = windows.filter((w) => w.isOpen);
  const isWin98 = theme === "win98";

  if (isBooting) {
    return (
      <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center bg-[#0a0a0a] px-6 font-[family-name:var(--font-ibm-plex-mono)] text-[#f2f2f2]">
        <div className="flex w-full max-w-[230px] flex-col items-center text-center sm:max-w-[260px]">
          <div className="mb-4 grid grid-cols-2 gap-1 border border-[#e5e5e5] p-1.5">
            <span className={`h-3.5 w-3.5 ${isWin98 ? "bg-[#ff3b30]" : "bg-[#f2f2f2]"}`} />
            <span className={`h-3.5 w-3.5 ${isWin98 ? "bg-[#34c759]" : "bg-[#a3a3a3]"}`} />
            <span className={`h-3.5 w-3.5 ${isWin98 ? "bg-[#007aff]" : "bg-[#a3a3a3]"}`} />
            <span className={`h-3.5 w-3.5 ${isWin98 ? "bg-[#ffcc00]" : "bg-[#f2f2f2]"}`} />
          </div>

          <p className="font-[family-name:var(--font-silkscreen)] text-sm tracking-wide text-white sm:text-base">
            Hasin OS
          </p>

          <div className="mt-5 h-3.5 w-full border border-[#e5e5e5] bg-[#111111] p-0.5">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.05, ease: [0.25, 0.1, 0.25, 1] }}
              className={`h-full ${isWin98 ? "bg-[#008080]" : "bg-[#f2f2f2]"}`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col ${
        isWin98 ? "bg-[#008080] text-[#ffffff]" : "bg-[#0d0d0d] text-[#f2f2f2]"
      } ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
      style={
        isWin98
          ? undefined
          : {
              backgroundImage: "radial-gradient(#242424 1px, transparent 1px)",
              backgroundSize: "4px 4px",
            }
      }
    >
      {/* Desktop Workspace */}
      <div className="relative min-h-0 flex-1 overflow-hidden px-[4%] pb-3 pt-[4%]">
        {/* 6 Desktop Icons */}
        <div
          className={
            mobileLayout
              ? "grid grid-cols-3 justify-items-center gap-x-2 gap-y-5 pt-4"
              : "flex flex-col flex-wrap gap-3 sm:gap-4"
          }
          style={mobileLayout ? undefined : { maxHeight: "100%", width: "fit-content" }}
        >
          {DESKTOP_APPS.map((app) => {
            const isSelected = focusedId === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  if (!interactive) return;
                  playUiClick();
                  openOrFocusApp(app.id);
                }}
                className={`group flex w-16 cursor-pointer flex-col items-center gap-1 p-1 text-center focus-visible:outline-1 focus-visible:outline-white ${
                  isSelected ? "text-white" : "text-[#e5e5e5]"
                }`}
              >
                <div
                  className={
                    isWin98
                      ? "flex h-10 w-10 items-center justify-center border-2 border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[#000080] transition-colors group-hover:bg-[#d4d0c8]"
                      : "flex h-10 w-10 items-center justify-center border border-[#525252] bg-[#111111] transition-colors group-hover:border-[#f2f2f2] group-hover:bg-[#f2f2f2] group-hover:text-[#0d0d0d]"
                  }
                >
                  <PixelIcon id={app.id} />
                </div>
                <span
                  className={`px-1 font-[family-name:var(--font-silkscreen)] text-[9px] leading-tight ${
                    isWin98
                      ? isSelected
                        ? "bg-[#000080] text-[#ffffff]"
                        : "bg-transparent text-[#ffffff]"
                      : "bg-[#0d0d0d] text-[#f2f2f2]"
                  }`}
                >
                  {app.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Open Windows (rendered in all views so full, monitor, and close-ups match 1:1) */}
        {windows
          .filter((w) => w.isOpen && !w.isMinimized)
          .map((win) => (
            <RetroWindow
              key={win.id}
              id={win.id}
              title={win.title}
              theme={theme}
              x={win.x}
              y={win.y}
              width={win.width}
              height={win.height}
              zIndex={win.zIndex}
              isFocused={focusedId === win.id}
              onFocus={() => interactive && focusWindow(win.id)}
              mobileLayout={mobileLayout}
              onMove={(x, y) => interactive && moveWindow(win.id, x, y)}
              onMinimize={() => interactive && minimizeWindow(win.id)}
              onClose={() => interactive && closeWindow(win.id)}
            >
              {win.id === "about" && <AboutApp theme={theme} />}
              {win.id === "projects" && <ProjectsApp theme={theme} />}
              {win.id === "skills" && <SkillsApp theme={theme} />}
              {win.id === "resume" && <ResumeApp theme={theme} />}
              {win.id === "contact" && <ContactApp theme={theme} />}
              {win.id === "terminal" && (
                <TerminalApp theme={theme} onOpenApp={openOrFocusApp} />
              )}
            </RetroWindow>
          ))}
      </div>

      {/* Bottom Taskbar */}
      <footer
        className={`flex shrink-0 items-center justify-between ${
          mobileLayout
            ? "h-11 px-3 py-1"
            : compactTaskbar
              ? "h-8 px-[4.5%] pb-1 pt-0.5"
              : "h-16 px-[5%] pb-6 pt-1"
        } ${
          isWin98
            ? "border-t-2 border-t-[#ffffff] bg-[#c0c0c0] text-[#000000]"
            : "border-t border-[#e5e5e5] bg-[#f2f2f2] text-[#0d0d0d]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
          <span
            className={`shrink-0 px-2 py-0.5 font-[family-name:var(--font-silkscreen)] text-[10px] font-bold tracking-tight ${
              isWin98
                ? "border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[#000000]"
                : ""
            }`}
          >
            Hasin OS
          </span>

          {interactive && onToggleTheme ? (
            <button
              type="button"
              onClick={() => {
                playKeyClick();
                onToggleTheme();
              }}
              className={`shrink-0 cursor-pointer border px-1.5 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[9px] ${
                isWin98
                  ? "border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[#000000] hover:bg-[#d4d0c8]"
                  : "border-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#f2f2f2]"
              }`}
            >
              [{isWin98 ? "Mono" : "Win98"}]
            </button>
          ) : null}

          {interactive && onExitMonitor ? (
            <button
              type="button"
              onClick={() => {
                playKeyClick();
                onExitMonitor();
              }}
              className={`shrink-0 cursor-pointer border px-1.5 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[9px] ${
                isWin98
                  ? "border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[#000000] hover:bg-[#d4d0c8]"
                  : "border-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#f2f2f2]"
              }`}
            >
              {mobileLayout ? "[CRT]" : "[Desk]"}
            </button>
          ) : null}

          {openWindows.map((win) => {
            const activeTask = !win.isMinimized && focusedId === win.id;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => {
                  if (!interactive) return;
                  playKeyClick();
                  openOrFocusApp(win.id);
                }}
                className={`hidden shrink-0 cursor-pointer border px-2 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[9px] sm:inline-block ${
                  isWin98
                    ? activeTask
                      ? "border-t-[#404040] border-l-[#404040] border-r-[#ffffff] border-b-[#ffffff] bg-[#dcdcdc] font-semibold text-[#000000]"
                      : "border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[#000000]"
                    : activeTask
                      ? "border-[#0d0d0d] bg-[#0d0d0d] text-[#f2f2f2]"
                      : "border-[#525252] bg-transparent text-[#0d0d0d]"
                }`}
              >
                {win.title}
              </button>
            );
          })}
        </div>

        <div
          className={`shrink-0 px-2 py-0.5 font-[family-name:var(--font-ibm-plex-mono)] text-[10px] font-medium tabular-nums ${
            isWin98
              ? "border border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] bg-[#c0c0c0] text-[#000000]"
              : ""
          }`}
        >
          {clock}
        </div>
      </footer>
    </div>
  );
}
