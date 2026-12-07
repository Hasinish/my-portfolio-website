import { ImageResponse } from "next/og";

export const alt = "Hasin Ishrak — Systems in Motion Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0E12",
          color: "#F2F0E9",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(242,240,233,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#8DD8D0",
          }}
        >
          <span>HASIN ISHRAK · SYSTEMS IN MOTION</span>
          <span>BRAC UNIVERSITY · 3.99 CGPA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
            I build things that think, connect, and move.
          </div>
          <div style={{ fontSize: 28, color: "#A0A8B2", maxWidth: "960px" }}>
            Full-Stack Products · Real-Time Systems · Applied AI &amp; NLP Research · Embedded Robotics
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: 20,
            color: "#FF765E",
          }}
        >
          <span>Aether Goals</span>
          <span>·</span>
          <span>FusionBoard</span>
          <span>·</span>
          <span>Cattle Health MTL</span>
          <span>·</span>
          <span>BDBBQ</span>
          <span>·</span>
          <span>Arcade Architects</span>
          <span>·</span>
          <span>Gesture Robot Car</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
