"use client";

import { useRef, type ReactNode } from "react";
import { playUiClick } from "@/lib/crtSound";

export type OsTheme = "mono" | "win98";

interface RetroWindowProps {
  id: string;
  title: string;
  theme: OsTheme;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isFocused: boolean;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onMinimize: () => void;
  onClose: () => void;
  mobileLayout?: boolean;
  children: ReactNode;
}

export function RetroWindow({
  title,
  theme,
  x,
  y,
  width,
  height,
  zIndex,
  isFocused,
  onFocus,
  onMove,
  onMinimize,
  onClose,
  mobileLayout = false,
  children,
}: RetroWindowProps) {
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    parentW: number;
    parentH: number;
  } | null>(null);

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mobileLayout) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.stopPropagation();
    onFocus();

    const winEl = e.currentTarget.parentElement;
    const desktopEl = winEl?.parentElement;
    if (!desktopEl) return;

    const rect = desktopEl.getBoundingClientRect();
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: x,
      originY: y,
      parentW: rect.width,
      parentH: rect.height,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.parentW === 0 || drag.parentH === 0) return;

    const dxPct = ((e.clientX - drag.startX) / drag.parentW) * 100;
    const dyPct = ((e.clientY - drag.startY) / drag.parentH) * 100;

    const nextX = Math.max(1, Math.min(100 - width - 1, drag.originX + dxPct));
    const nextY = Math.max(1, Math.min(100 - height - 1, drag.originY + dyPct));

    onMove(nextX, nextY);
  };

  const handleTitlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current) {
      dragStateRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const isWin98 = theme === "win98";

  return (
    <section
      aria-label={title}
      onPointerDown={onFocus}
      style={
        mobileLayout
          ? {
              left: "8px",
              top: "8px",
              right: "8px",
              bottom: "8px",
              zIndex,
            }
          : {
              left: `${x}%`,
              top: `${y}%`,
              width: `${width}%`,
              height: `${height}%`,
              zIndex,
            }
      }
      className={`absolute flex flex-col ${
        isWin98
          ? "border-2 border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] p-[2px] text-[#000000]"
          : "border border-[#e5e5e5] bg-[#111111] text-[#f2f2f2]"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onPointerCancel={handleTitlePointerUp}
        className={`flex h-6 shrink-0 cursor-move items-center justify-between px-2 select-none touch-none ${
          isWin98
            ? isFocused
              ? "bg-[#000080] text-[#ffffff]"
              : "bg-[#808080] text-[#d4d0c8]"
            : isFocused
              ? "border-b border-[#e5e5e5] bg-[#f2f2f2] text-[#0d0d0d]"
              : "border-b border-[#e5e5e5] bg-[#222222] text-[#bdbdbd]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate font-[family-name:var(--font-silkscreen)] text-[10px] tracking-tight">
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playUiClick();
              onMinimize();
            }}
            aria-label={`Minimize ${title}`}
            className={
              isWin98
                ? "flex h-4 w-4 cursor-pointer items-center justify-center border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[10px] font-bold leading-none text-[#000000] active:border-t-[#404040] active:border-l-[#404040]"
                : "flex h-4 w-4 cursor-pointer items-center justify-center border border-current text-[10px] leading-none hover:bg-[#808080]/30"
            }
          >
            _
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playUiClick();
              onClose();
            }}
            aria-label={`Close ${title}`}
            className={
              isWin98
                ? "flex h-4 w-4 cursor-pointer items-center justify-center border border-t-[#ffffff] border-l-[#ffffff] border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-[10px] font-bold leading-none text-[#000000] active:border-t-[#404040] active:border-l-[#404040]"
                : "flex h-4 w-4 cursor-pointer items-center justify-center border border-current text-[10px] leading-none hover:bg-[#808080]/30"
            }
          >
            x
          </button>
        </div>
      </div>

      {/* Scrollable window body */}
      <div
        className={`min-h-0 flex-1 overflow-y-auto p-3 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] leading-relaxed sm:p-3.5 sm:text-xs ${
          isWin98
            ? "mt-[2px] border border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] bg-[#ffffff] text-[#000000]"
            : "bg-[#111111] text-[#e5e5e5]"
        }`}
      >
        {children}
      </div>
    </section>
  );
}
