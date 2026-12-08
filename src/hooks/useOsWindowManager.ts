"use client";

import { useCallback, useState } from "react";
import type { OsAppId } from "@/data/osData";

export interface OsWindowState {
  id: OsAppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export const DESKTOP_APPS: {
  id: OsAppId;
  label: string;
  title: string;
  defaultRect: { x: number; y: number; width: number; height: number };
}[] = [
  { id: "about", label: "About", title: "ABOUT.TXT", defaultRect: { x: 18, y: 6, width: 64, height: 74 } },
  { id: "projects", label: "Projects", title: "PROJECTS.DIR", defaultRect: { x: 15, y: 8, width: 74, height: 78 } },
  { id: "skills", label: "Skills", title: "SKILLS.SYS", defaultRect: { x: 20, y: 10, width: 64, height: 74 } },
  { id: "resume", label: "Resume", title: "RESUME.DOC", defaultRect: { x: 18, y: 7, width: 68, height: 78 } },
  { id: "contact", label: "Contact", title: "CONTACT.CFG", defaultRect: { x: 22, y: 11, width: 62, height: 70 } },
  { id: "terminal", label: "Terminal", title: "TERM.EXE", defaultRect: { x: 17, y: 9, width: 70, height: 74 } },
];

export interface OsWindowManager {
  windows: OsWindowState[];
  focusedId: OsAppId;
  openOrFocusApp: (id: OsAppId) => void;
  focusWindow: (id: OsAppId) => void;
  moveWindow: (id: OsAppId, x: number, y: number) => void;
  minimizeWindow: (id: OsAppId) => void;
  closeWindow: (id: OsAppId) => void;
}

export function useOsWindowManager(): OsWindowManager {
  const [windows, setWindows] = useState<OsWindowState[]>(() =>
    DESKTOP_APPS.map((app, index) => ({
      id: app.id,
      title: app.title,
      isOpen: app.id === "about",
      isMinimized: false,
      ...app.defaultRect,
      zIndex: index + 10,
    }))
  );
  const [focusedId, setFocusedId] = useState<OsAppId>("about");
  const [topZ, setTopZ] = useState(20);

  const openOrFocusApp = useCallback(
    (id: OsAppId) => {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setFocusedId(id);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ } : w
        )
      );
    },
    [topZ]
  );

  const focusWindow = useCallback(
    (id: OsAppId) => {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setFocusedId(id);
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
      );
    },
    [topZ]
  );

  const moveWindow = useCallback((id: OsAppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const minimizeWindow = useCallback((id: OsAppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const closeWindow = useCallback((id: OsAppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMinimized: false } : w))
    );
  }, []);

  return {
    windows,
    focusedId,
    openOrFocusApp,
    focusWindow,
    moveWindow,
    minimizeWindow,
    closeWindow,
  };
}
