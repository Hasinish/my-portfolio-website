"use client";

import { useEffect, useState } from "react";

export interface DeviceProfile {
  isMobile: boolean;
  webglSupported: boolean;
  ready: boolean;
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>({
    isMobile: false,
    webglSupported: true,
    ready: false,
  });

  useEffect(() => {
    const updateViewport = () => {
      setProfile((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };

    setProfile({
      isMobile: window.innerWidth < 768,
      webglSupported: checkWebGLSupport(),
      ready: true,
    });

    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  return profile;
}
