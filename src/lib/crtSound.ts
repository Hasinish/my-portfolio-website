"use client";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!sharedCtx) {
      sharedCtx = new AC();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function playFilteredImpulse(
  durationSec: number,
  freqHz: number,
  q: number,
  volume: number,
  decayPower: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      const env = Math.pow(1 - i / sampleCount, decayPower);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freqHz;
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);

    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(now);
  } catch {
    // Ignore audio playback errors
  }
}

/** Crisp tactile UI micro-switch click (icons, tabs, project rows, window controls) */
export function playUiClick() {
  playFilteredImpulse(0.011, 1950, 2.2, 0.085, 3.6);
}

/** Deeper 1990s mechanical keycap clack (keycaps, taskbar buttons) */
export function playKeyClick() {
  playFilteredImpulse(0.017, 1320, 1.7, 0.11, 2.8);
}

/** Tactile bezel hardware switch click (brightness / display mode / desk) */
export function playHardwareSwitch() {
  playFilteredImpulse(0.024, 920, 1.5, 0.145, 2.4);
}

/** Chunky CRT power rocker click + subtle low thump */
export function playPowerSwitch(turningOn: boolean) {
  playFilteredImpulse(0.028, 760, 1.3, 0.17, 2.1);

  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    if (turningOn) {
      osc.frequency.setValueAtTime(95, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.09);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else {
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.08);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }
  } catch {
    // Ignore
  }
}
