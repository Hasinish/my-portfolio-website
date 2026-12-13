"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useOsWindowManager } from "@/hooks/useOsWindowManager";
import { RetroOsDesktop } from "@/components/os/RetroOsDesktop";
import type { OsTheme } from "@/components/os/RetroWindow";

type ViewMode = "full" | "monitor" | "power" | "brightness";

const CRT_ASSETS = [
  "/crt/desktop-full-off.png",
  "/crt/desktop-full-on.png",
  "/crt/monitor-off-normal.png",
  "/crt/monitor-on-normal.png",
  "/crt/monitor-off-power-pressed.png",
  "/crt/monitor-on-power-pressed.png",
  "/crt/monitor-off-brightness-pressed.png",
  "/crt/monitor-on-brightness-pressed.png",
  "/crt/power-off-normal.png",
  "/crt/power-off-pressed.png",
  "/crt/power-on-normal.png",
  "/crt/power-on-pressed.png",
  "/crt/brightness-normal.png",
  "/crt/brightness-pressed.png",
  "/crt/screen-full.png",
  "/crt/screen-monitor.png",
  "/crt/screen-power.png",
  "/crt/screen-brightness.png",
] as const;

const CAMERA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function RetroCrtScene() {
  const reducedMotion = useReducedMotion();
  const osManager = useOsWindowManager();
  const [viewMode, setViewMode] = useState<ViewMode>("full");
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [osTheme, setOsTheme] = useState<OsTheme>("mono");
  const [powerPressed, setPowerPressed] = useState(false);
  const [brightnessPressed, setBrightnessPressed] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [forceCrtOnMobile, setForceCrtOnMobile] = useState(false);

  const powerTimersRef = useRef<number[]>([]);
  const brightnessTimerRef = useRef<number | null>(null);
  const isTogglingPowerRef = useRef(false);
  const [barrelMapUrl, setBarrelMapUrl] = useState<string | null>(null);

  // Generate 128x128 radial convex CRT barrel displacement map once
  useEffect(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y += 1) {
      const ny = (y / (size - 1)) * 2 - 1;
      for (let x = 0; x < size; x += 1) {
        const nx = (x / (size - 1)) * 2 - 1;
        // Smooth parabolic CRT tube curvature (bows edges gently outward without corner kinks)
        const dx = nx * (-0.12 + 0.22 * ny * ny);
        const dy = ny * (-0.14 + 0.24 * nx * nx);
        const r = Math.max(0, Math.min(255, Math.round((0.5 + dx) * 255)));
        const g = Math.max(0, Math.min(255, Math.round((0.5 + dy) * 255)));
        const idx = (y * size + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    setBarrelMapUrl(canvas.toDataURL("image/png"));
  }, []);

  // Preload all state images so transitions never flicker
  useEffect(() => {
    CRT_ASSETS.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [reducedMotion]);

  // Detect coarse pointer & portrait mobile viewport for touch-friendly UX
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setIsTouchDevice(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    mq.addEventListener("change", onChange);

    const checkMobile = () => {
      setIsMobilePortrait(window.innerWidth < 768 && window.innerHeight > window.innerWidth);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      mq.removeEventListener("change", checkMobile);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Escape key returns to full scene
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && viewMode !== "full") {
        setViewMode("full");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      powerTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (brightnessTimerRef.current !== null) {
        window.clearTimeout(brightnessTimerRef.current);
      }
    };
  }, []);

  const triggerPowerToggle = useCallback(() => {
    if (isTogglingPowerRef.current) return;
    isTogglingPowerRef.current = true;

    powerTimersRef.current.forEach((id) => window.clearTimeout(id));
    powerTimersRef.current = [];

    // 1. Show pressed physical button immediately
    setPowerPressed(true);

    // 2. Toggle CRT screen + LED state mid-press
    const toggleId = window.setTimeout(() => {
      setIsPoweredOn((prev) => {
        const next = !prev;
        if (next && !reducedMotion) {
          setIsBooting(true);
          const bootDoneId = window.setTimeout(() => {
            setIsBooting(false);
          }, 3200);
          powerTimersRef.current.push(bootDoneId);
        } else {
          setIsBooting(false);
        }
        return next;
      });
    }, 150);

    // 3. Release physical button
    const releaseId = window.setTimeout(() => {
      setPowerPressed(false);
      isTogglingPowerRef.current = false;
    }, 310);

    powerTimersRef.current = [toggleId, releaseId];
  }, [reducedMotion]);

  const toggleOsTheme = useCallback(() => {
    setOsTheme((prev) => (prev === "mono" ? "win98" : "mono"));
  }, []);

  const triggerBrightnessTap = useCallback(() => {
    if (brightnessTimerRef.current !== null) {
      window.clearTimeout(brightnessTimerRef.current);
    }
    setBrightnessPressed(true);
    toggleOsTheme();
    brightnessTimerRef.current = window.setTimeout(() => {
      setBrightnessPressed(false);
      brightnessTimerRef.current = null;
    }, 200);
  }, [toggleOsTheme]);

  const fullSrc = isPoweredOn
    ? "/crt/desktop-full-on.png"
    : "/crt/desktop-full-off.png";

  const monitorSrc = isPoweredOn
    ? powerPressed
      ? "/crt/monitor-on-power-pressed.png"
      : brightnessPressed
        ? "/crt/monitor-on-brightness-pressed.png"
        : "/crt/monitor-on-normal.png"
    : powerPressed
      ? "/crt/monitor-off-power-pressed.png"
      : brightnessPressed
        ? "/crt/monitor-off-brightness-pressed.png"
        : "/crt/monitor-off-normal.png";

  const powerSrc = isPoweredOn
    ? powerPressed
      ? "/crt/power-on-pressed.png"
      : "/crt/power-on-normal.png"
    : powerPressed
      ? "/crt/power-off-pressed.png"
      : "/crt/power-off-normal.png";

  const brightnessSrc = brightnessPressed
    ? "/crt/brightness-pressed.png"
    : "/crt/brightness-normal.png";

  const transitionDuration = reducedMotion ? 0.01 : 0.5;
  const screenTransitionDuration = reducedMotion ? 0.01 : 0.08;

  if (isMobilePortrait && !forceCrtOnMobile) {
    return (
      <main className="relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#FDD403] p-2.5 select-none">
        <div className="h-full w-full overflow-hidden rounded-xl border-[6px] border-[#292723] shadow-[0_14px_40px_rgba(0,0,0,0.28)]">
          <RetroOsDesktop
            manager={osManager}
            interactive
            isBooting={false}
            theme={osTheme}
            mobileLayout
            onToggleTheme={toggleOsTheme}
            onExitMonitor={() => setForceCrtOnMobile(true)}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#FDD403] select-none">
      {/* SVG CRT Barrel Distortion Filter */}
      {barrelMapUrl ? (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="crt-barrel" x="0%" y="0%" width="100%" height="100%">
              <feImage
                href={barrelMapUrl}
                result="barrelMap"
                preserveAspectRatio="none"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="barrelMap"
                scale={36}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      ) : null}

      {/* Layer 1: Full Desktop Scene (contained so monitor, keyboard, and mouse are never cut off) */}
      <div className="relative aspect-video w-[min(100vw,calc(100dvh*16/9))] shrink-0 overflow-hidden bg-[#FDD403]">
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: viewMode === "full" ? 1 : 0 }}
          transition={{ duration: transitionDuration, ease: CAMERA_EASE }}
        >
          <img
            src={fullSrc}
            alt="Retro CRT desktop computer"
            draggable={false}
            className="h-full w-full object-cover"
          />

          {/* Pixel-exact curved CRT Screen OS Preview (Full View) */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isPoweredOn ? 1 : 0 }}
            transition={{ duration: screenTransitionDuration, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage: "url(/crt/screen-full.png)",
              WebkitMaskImage: "url(/crt/screen-full.png)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          >
            <div
              className="absolute overflow-hidden"
              style={{
                left: "31.56%",
                top: "13.33%",
                width: "58.33%",
                height: "67.41%",
                transform: "scale(0.6072, 0.662)",
                transformOrigin: "top left",
              }}
            >
              <RetroOsDesktop manager={osManager} interactive={false} isBooting={isBooting} theme={osTheme} compactTaskbar />
            </div>
            {/* Real CRT glass glare + subtle curved tube vignette & scanlines */}
            <img
              src="/crt/desktop-full-off.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "repeating-linear-gradient(to bottom, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Full-Scene Interactive Hotspots (active when viewMode === "full") */}
        {viewMode === "full" ? (
          <div className="absolute inset-0">
            {/* Monitor / Screen Hotspot -> click to enter monitor focus view */}
            <button
              type="button"
              aria-label="Focus on CRT monitor"
              onClick={() => setViewMode("monitor")}
              className="absolute cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              style={{
                left: "26.5%",
                top: "5.2%",
                width: "45.5%",
                height: "62.5%",
              }}
            />

            {/* Brightness Button Hotspot (Full View: ~601..641 x 678..714) */}
            <button
              type="button"
              aria-label="Inspect and press CRT brightness button"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") {
                  setViewMode("brightness");
                }
              }}
              onClick={() => {
                if (isTouchDevice) {
                  setViewMode("brightness");
                } else {
                  triggerBrightnessTap();
                }
              }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              style={{
                left: "32.35%",
                top: "64.45%",
                width: "max(3.2%, 36px)",
                height: "max(4.4%, 36px)",
              }}
            />

            {/* Power Button Hotspot (Full View: ~1237..1290 x 678..715) */}
            <button
              type="button"
              aria-label={isPoweredOn ? "Turn CRT monitor off" : "Turn CRT monitor on"}
              aria-pressed={isPoweredOn}
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") {
                  setViewMode("power");
                }
              }}
              onClick={() => {
                if (isTouchDevice) {
                  setViewMode("power");
                } else {
                  triggerPowerToggle();
                }
              }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              style={{
                left: "65.8%",
                top: "64.45%",
                width: "max(3.6%, 36px)",
                height: "max(4.4%, 36px)",
              }}
            />
          </div>
        ) : null}
      </div>

      {/* Layer 1.5: Monitor Focus View (contained 16:9 so top/bottom bezel & both buttons stay 100% visible) */}
      <AnimatePresence>
        {viewMode === "monitor" ? (
          <motion.div
            key="monitor-focus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: transitionDuration, ease: CAMERA_EASE }}
            onClick={(e) => {
              // Clicking the outer yellow margin returns to full desk
              if (e.target === e.currentTarget) {
                setPowerPressed(false);
                setBrightnessPressed(false);
                setViewMode("full");
              }
            }}
            className="pointer-events-auto absolute inset-0 flex items-center justify-center overflow-hidden bg-[#FDD403]"
          >
            <div
              className="relative aspect-video w-[min(100vw,calc(100dvh*16/9))] shrink-0 scale-[1.05] overflow-hidden bg-[#FDD403]"
              style={{ transformOrigin: "50% 48%" }}
            >
              <img
                src={monitorSrc}
                alt="Focused view of CRT monitor"
                draggable={false}
                className="h-full w-full object-cover"
              />

              {/* Pixel-exact curved CRT Screen Interactive OS (Monitor Focus View) */}
              <motion.div
                animate={{ opacity: isPoweredOn ? 1 : 0 }}
                transition={{ duration: screenTransitionDuration, ease: "easeOut" }}
                className={`absolute inset-0 z-10 ${
                  isPoweredOn ? "pointer-events-auto" : "pointer-events-none"
                }`}
                style={{
                  maskImage: "url(/crt/screen-monitor.png)",
                  WebkitMaskImage: "url(/crt/screen-monitor.png)",
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              >
                <div
                  className="absolute overflow-hidden"
                  style={{
                    left: "19.7%",
                    top: "9.4%",
                    width: "59.6%",
                    height: "68.7%",
                    filter: barrelMapUrl && !reducedMotion ? "url(#crt-barrel)" : undefined,
                  }}
                >
                  <RetroOsDesktop
                    manager={osManager}
                    interactive={isPoweredOn && !isBooting}
                    isBooting={isBooting}
                    theme={osTheme}
                    onExitMonitor={() => {
                      setPowerPressed(false);
                      setBrightnessPressed(false);
                      setViewMode("full");
                    }}
                  />
                </div>
                {/* Real Photoshop CRT glass glare + subtle CRT tube curvature vignette & scanlines */}
                <img
                  src="/crt/monitor-off-normal.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 44%, transparent 58%, rgba(0,0,0,0.45) 100%), repeating-linear-gradient(to bottom, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
                  }}
                />
              </motion.div>

              {/* Left & Right yellow margin click-to-exit zones inside 16:9 */}
              <button
                type="button"
                aria-label="Return to full desk view"
                onClick={() => {
                  setPowerPressed(false);
                  setBrightnessPressed(false);
                  setViewMode("full");
                }}
                className="absolute inset-y-0 left-0 w-[12%] cursor-pointer"
              />
              <button
                type="button"
                aria-label="Return to full desk view"
                onClick={() => {
                  setPowerPressed(false);
                  setBrightnessPressed(false);
                  setViewMode("full");
                }}
                className="absolute inset-y-0 right-0 w-[12%] cursor-pointer"
              />

              {/* Monitor Brightness Button Hotspot (348..512 x 862..1018) */}
              <button
                type="button"
                aria-label="Press CRT monitor brightness button"
                onPointerDown={(e) => {
                  if (e.pointerType !== "touch") {
                    setBrightnessPressed(true);
                  }
                }}
                onPointerUp={(e) => {
                  if (e.pointerType !== "touch") {
                    setBrightnessPressed(false);
                    toggleOsTheme();
                  }
                }}
                onPointerCancel={() => setBrightnessPressed(false)}
                onPointerLeave={() => setBrightnessPressed(false)}
                onClick={(e) => {
                  if (isTouchDevice || e.detail === 0) {
                    triggerBrightnessTap();
                  }
                }}
                className="absolute z-10 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                style={{
                  left: "18.13%",
                  top: "79.81%",
                  width: "8.54%",
                  height: "14.44%",
                }}
              />

              {/* Monitor Power Button Hotspot (1420..1558 x 868..1012) */}
              <button
                type="button"
                aria-label={isPoweredOn ? "Turn CRT monitor off" : "Turn CRT monitor on"}
                aria-pressed={isPoweredOn}
                onClick={triggerPowerToggle}
                className="absolute z-10 cursor-pointer rounded-md focus:outline-none"
                style={{
                  left: "73.96%",
                  top: "80.37%",
                  width: "7.19%",
                  height: "13.33%",
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setPowerPressed(false);
                setBrightnessPressed(false);
                setViewMode("full");
              }}
              className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 cursor-pointer rounded-full bg-black/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Back to Desk
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Layer 2: Power Button Close-Up Camera (edge-to-edge cover, zero sidebars) */}
      <AnimatePresence>
        {viewMode === "power" ? (
          <motion.div
            key="power-closeup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: transitionDuration, ease: CAMERA_EASE }}
            className="pointer-events-auto absolute aspect-video w-[max(100vw,calc(100dvh*16/9))] shrink-0 overflow-hidden"
          >
            <img
              src={powerSrc}
              alt="Close-up of CRT monitor power button and LED indicator"
              draggable={false}
              className="h-full w-full object-cover"
            />

            {/* Pixel-exact curved CRT Screen Corner OS Preview (Power Close-Up) */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: isPoweredOn ? 1 : 0 }}
              transition={{ duration: screenTransitionDuration, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0"
              style={{
                maskImage: "url(/crt/screen-power.png)",
                WebkitMaskImage: "url(/crt/screen-power.png)",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <div
                className="absolute overflow-hidden"
                style={{
                  right: "29.4%",
                  bottom: "76.2%",
                  width: "59.0%",
                  height: "68.2%",
                  transform: "scale(2.304)",
                  transformOrigin: "bottom right",
                  filter: barrelMapUrl && !reducedMotion ? "url(#crt-barrel)" : undefined,
                }}
              >
                <RetroOsDesktop manager={osManager} interactive={false} isBooting={isBooting} theme={osTheme} />
              </div>
              <img
                src="/crt/power-off-normal.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(to bottom, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px)",
                }}
              />
            </motion.div>

            {/* Pointer-leave boundary around power button + LED */}
            <div
              onPointerLeave={(e) => {
                if (e.pointerType !== "touch") {
                  setPowerPressed(false);
                  setViewMode("full");
                }
              }}
              className="absolute"
              style={{
                left: "34%",
                top: "26%",
                width: "48%",
                height: "48%",
              }}
            >
              <button
                type="button"
                aria-label={isPoweredOn ? "Turn CRT monitor off" : "Turn CRT monitor on"}
                aria-pressed={isPoweredOn}
                onClick={triggerPowerToggle}
                className="absolute cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                style={{
                  left: "44.8%",
                  top: "30.2%",
                  width: "37.9%",
                  height: "47.9%",
                }}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Layer 3: Brightness Button Close-Up Camera (edge-to-edge cover, zero sidebars) */}
      <AnimatePresence>
        {viewMode === "brightness" ? (
          <motion.div
            key="brightness-closeup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: transitionDuration, ease: CAMERA_EASE }}
            className="pointer-events-auto absolute aspect-video w-[max(100vw,calc(100dvh*16/9))] shrink-0 overflow-hidden"
          >
            <img
              src={brightnessSrc}
              alt="Close-up of CRT monitor brightness button"
              draggable={false}
              className="h-full w-full object-cover"
            />

            {/* Pixel-exact curved CRT Screen Corner OS Preview (Brightness Close-Up) */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: isPoweredOn ? 1 : 0 }}
              transition={{ duration: screenTransitionDuration, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0"
              style={{
                maskImage: "url(/crt/screen-brightness.png)",
                WebkitMaskImage: "url(/crt/screen-brightness.png)",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <div
                className="absolute overflow-hidden"
                style={{
                  left: "30.4%",
                  bottom: "76.1%",
                  width: "59.6%",
                  height: "68.2%",
                  transform: "scale(2.304)",
                  transformOrigin: "bottom left",
                  filter: barrelMapUrl && !reducedMotion ? "url(#crt-barrel)" : undefined,
                }}
              >
                <RetroOsDesktop manager={osManager} interactive={false} isBooting={isBooting} theme={osTheme} />
              </div>
              <img
                src="/crt/brightness-normal.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(to bottom, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px)",
                }}
              />
            </motion.div>

            {/* Pointer-leave boundary around brightness button */}
            <div
              onPointerLeave={(e) => {
                if (e.pointerType !== "touch") {
                  setBrightnessPressed(false);
                  setViewMode("full");
                }
              }}
              className="absolute"
              style={{
                left: "18%",
                top: "26%",
                width: "38%",
                height: "48%",
              }}
            >
              <button
                type="button"
                aria-label="Press CRT monitor brightness button"
                onPointerDown={(e) => {
                  if (e.pointerType !== "touch") {
                    setBrightnessPressed(true);
                  }
                }}
                onPointerUp={(e) => {
                  if (e.pointerType !== "touch") {
                    setBrightnessPressed(false);
                    toggleOsTheme();
                  }
                }}
                onPointerCancel={() => setBrightnessPressed(false)}
                onPointerLeave={() => setBrightnessPressed(false)}
                onClick={(e) => {
                  if (isTouchDevice || e.detail === 0) {
                    triggerBrightnessTap();
                  }
                }}
                className="absolute cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                style={{
                  left: "29.5%",
                  top: "31.2%",
                  width: "39.5%",
                  height: "52.1%",
                }}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Touch-friendly Back to Desk control when zoomed into close-up */}
      {(viewMode === "power" || viewMode === "brightness") && isTouchDevice ? (
        <button
          type="button"
          onClick={() => {
            setPowerPressed(false);
            setBrightnessPressed(false);
            setViewMode("full");
          }}
          className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Back to Full Desk
        </button>
      ) : null}

      {/* Mobile Portrait return-to-OS pill when viewing CRT desk */}
      {isMobilePortrait && forceCrtOnMobile && viewMode === "full" ? (
        <button
          type="button"
          onClick={() => setForceCrtOnMobile(false)}
          className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/85 px-4 py-2 font-[family-name:var(--font-ibm-plex-mono)] text-xs font-medium text-white shadow-lg backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Open Mobile OS
        </button>
      ) : null}
    </main>
  );
}
