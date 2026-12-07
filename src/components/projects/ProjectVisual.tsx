import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectVisualProps {
  project: Project;
  variant?: "card" | "hero";
}

export function ProjectVisual({ project, variant = "card" }: ProjectVisualProps) {
  const heightClass = variant === "hero" ? "h-72 sm:h-96" : "h-56 sm:h-64";

  if (project.slug === "aether-goals" && project.screenshots && project.screenshots.length > 0) {
    const primaryShots =
      variant === "hero" ? project.screenshots : project.screenshots.slice(0, 3);
    return (
      <div
        className={`relative flex ${heightClass} w-full items-center justify-center gap-3 overflow-hidden border-b border-[var(--border)] bg-[#0E1319] px-4 pt-6 atlas-grid`}
      >
        {primaryShots.map((shot, idx) => (
          <div
            key={shot.src}
            className={`relative h-full overflow-hidden rounded-t-xl border border-b-0 border-[var(--border-strong)] bg-[var(--bg)] shadow-lg ${
              idx === 1 ? "w-44 sm:w-52 -translate-y-2" : "w-36 sm:w-44 opacity-90"
            } ${idx > 1 ? "hidden sm:block" : ""}`}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(max-width: 768px) 180px, 220px"
              className="object-cover object-top"
            />
          </div>
        ))}
        <span className="absolute bottom-2.5 right-3 rounded bg-[var(--bg)]/90 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] border border-[var(--border)]">
          Captured App UI
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[#0E1319] p-4 atlas-grid`}
    >
      {project.diagramType === "fusionboard" && (
        <svg
          viewBox="0 0 560 280"
          className="h-full w-full max-w-[520px]"
          role="img"
          aria-label="Conceptual system schematic for FusionBoard real-time collaboration and Docker sandbox"
        >
          <rect
            x="24"
            y="24"
            width="160"
            height="100"
            rx="8"
            fill="#121820"
            stroke="#8DD8D0"
            strokeWidth="1.2"
          />
          <text x="40" y="52" fill="#F2F0E9" fontSize="12" fontFamily="monospace">
            CANVAS + NOTES
          </text>
          <text x="40" y="74" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            React · Shared Strokes
          </text>
          <circle cx="152" cy="96" r="10" fill="none" stroke="#FF765E" strokeWidth="1.2" />
          <path d="M52 96 L112 96" stroke="#8DD8D0" strokeWidth="1.2" strokeDasharray="4 3" />

          <rect
            x="24"
            y="156"
            width="160"
            height="100"
            rx="8"
            fill="#121820"
            stroke="rgba(242,240,233,0.22)"
            strokeWidth="1.2"
          />
          <text x="40" y="184" fill="#F2F0E9" fontSize="12" fontFamily="monospace">
            WEBRTC VOICE
          </text>
          <text x="40" y="206" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Multi-Peer P2P Mesh
          </text>
          <circle cx="54" cy="230" r="6" fill="#8DD8D0" />
          <circle cx="104" cy="230" r="6" fill="#FF765E" />
          <circle cx="154" cy="230" r="6" fill="#8DD8D0" />
          <line x1="60" y1="230" x2="98" y2="230" stroke="#A0A8B2" />
          <line x1="110" y1="230" x2="148" y2="230" stroke="#A0A8B2" />

          <rect
            x="220"
            y="84"
            width="124"
            height="112"
            rx="8"
            fill="#19222C"
            stroke="#FF765E"
            strokeWidth="1.4"
          />
          <text x="238" y="120" fill="#F2F0E9" fontSize="12" fontFamily="monospace">
            SOCKET.IO
          </text>
          <text x="238" y="142" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Express + MongoDB
          </text>
          <text x="238" y="162" fill="#8DD8D0" fontSize="10" fontFamily="monospace">
            State + Signaling
          </text>

          <rect
            x="380"
            y="44"
            width="156"
            height="192"
            rx="8"
            fill="#121820"
            stroke="#8DD8D0"
            strokeWidth="1.2"
          />
          <text x="396" y="74" fill="#F2F0E9" fontSize="12" fontFamily="monospace">
            DOCKER SANDBOX
          </text>
          <text x="396" y="96" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Isolated Containers
          </text>
          {["Java", "C++", "Python", "Rust"].map((lang, idx) => (
            <g key={lang} transform={`translate(396, ${114 + idx * 28})`}>
              <rect
                width="124"
                height="20"
                rx="4"
                fill="#0B0E12"
                stroke="rgba(242,240,233,0.16)"
              />
              <text x="10" y="14" fill="#F2F0E9" fontSize="10" fontFamily="monospace">
                {lang}
              </text>
            </g>
          ))}

          <line x1="184" y1="74" x2="220" y2="120" stroke="#8DD8D0" strokeWidth="1.4" />
          <line x1="184" y1="206" x2="220" y2="160" stroke="#A0A8B2" strokeWidth="1.2" />
          <line x1="344" y1="140" x2="380" y2="140" stroke="#FF765E" strokeWidth="1.5" />
        </svg>
      )}

      {project.diagramType === "cattle-mtl" && (
        <svg
          viewBox="0 0 560 280"
          className="h-full w-full max-w-[520px]"
          role="img"
          aria-label="Conceptual methodology diagram for Multi-Task Cattle Health Monitoring"
        >
          <rect
            x="20"
            y="88"
            width="124"
            height="104"
            rx="8"
            fill="#121820"
            stroke="rgba(242,240,233,0.22)"
          />
          <text x="34" y="122" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            INPUT STREAM
          </text>
          <text x="34" y="144" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            50,000+ Images
          </text>
          <text x="34" y="164" fill="#8DD8D0" fontSize="10" fontFamily="monospace">
            RT-DETR + SAM
          </text>

          <rect
            x="176"
            y="72"
            width="148"
            height="136"
            rx="8"
            fill="#19222C"
            stroke="#FF765E"
            strokeWidth="1.4"
          />
          <text x="192" y="106" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            SHARED BACKBONE
          </text>
          <text x="192" y="128" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            ResNet-18 + Task
          </text>
          <text x="192" y="144" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Private Adapters
          </text>
          <rect
            x="192"
            y="162"
            width="116"
            height="28"
            rx="4"
            fill="#0B0E12"
            stroke="#8DD8D0"
          />
          <text x="202" y="180" fill="#8DD8D0" fontSize="10" fontFamily="monospace">
            PCGrad (44K+)
          </text>

          {[
            { y: 28, title: "BODY CONDITION", sub: "BCS Scoring", color: "#FF765E" },
            { y: 112, title: "BEHAVIOR", sub: "Activity Class.", color: "#8DD8D0" },
            { y: 196, title: "COW RE-ID", sub: "Identity Match", color: "#F2F0E9" },
          ].map((head) => (
            <g key={head.title}>
              <line
                x1="324"
                y1="140"
                x2="372"
                y2={head.y + 28}
                stroke={head.color}
                strokeWidth="1.4"
              />
              <rect
                x="372"
                y={head.y}
                width="164"
                height="56"
                rx="8"
                fill="#121820"
                stroke={head.color}
                strokeWidth="1.2"
              />
              <text x="388" y={head.y + 24} fill="#F2F0E9" fontSize="11" fontFamily="monospace">
                {head.title}
              </text>
              <text x="388" y={head.y + 42} fill="#A0A8B2" fontSize="10" fontFamily="monospace">
                {head.sub}
              </text>
            </g>
          ))}

          <line x1="144" y1="140" x2="176" y2="140" stroke="#8DD8D0" strokeWidth="1.5" />
        </svg>
      )}

      {project.diagramType === "bdbbq" && (
        <svg
          viewBox="0 0 560 280"
          className="h-full w-full max-w-[520px]"
          role="img"
          aria-label="Conceptual dataset architecture diagram for BDBBQ bilingual benchmark"
        >
          <rect
            x="24"
            y="34"
            width="232"
            height="92"
            rx="8"
            fill="#121820"
            stroke="#8DD8D0"
            strokeWidth="1.2"
          />
          <text x="42" y="64" fill="#8DD8D0" fontSize="11" fontFamily="monospace">
            ENGLISH SPLIT
          </text>
          <text x="42" y="92" fill="#F2F0E9" fontSize="22" fontWeight="600">
            30,656 QA
          </text>
          <text x="42" y="112" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            12 Categories · JSONL
          </text>

          <rect
            x="304"
            y="34"
            width="232"
            height="92"
            rx="8"
            fill="#121820"
            stroke="#FF765E"
            strokeWidth="1.2"
          />
          <text x="322" y="64" fill="#FF765E" fontSize="11" fontFamily="monospace">
            BENGALI SPLIT
          </text>
          <text x="322" y="92" fill="#F2F0E9" fontSize="22" fontWeight="600">
            30,656 QA
          </text>
          <text x="322" y="112" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Parallel Aligned · 214 Themes
          </text>

          <line
            x1="256"
            y1="80"
            x2="304"
            y2="80"
            stroke="#F2F0E9"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />

          <rect
            x="24"
            y="156"
            width="512"
            height="92"
            rx="8"
            fill="#19222C"
            stroke="rgba(242,240,233,0.18)"
          />
          <text x="42" y="186" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            CONTROLLED EVALUATION MATRIX · 61,312 TOTAL RECORDS
          </text>
          {[
            { x: 42, label: "AMB vs DIS Context" },
            { x: 186, label: "+ / - Polarity" },
            { x: 312, label: "Counterfactuals" },
            { x: 432, label: "Unknown Option" },
          ].map((pill) => (
            <g key={pill.label} transform={`translate(${pill.x}, 204)`}>
              <rect
                width="106"
                height="26"
                rx="4"
                fill="#0B0E12"
                stroke="rgba(141,216,208,0.35)"
              />
              <text x="8" y="17" fill="#A0A8B2" fontSize="9.5" fontFamily="monospace">
                {pill.label}
              </text>
            </g>
          ))}
        </svg>
      )}

      {project.diagramType === "arcade" && (
        <svg
          viewBox="0 0 560 280"
          className="h-full w-full max-w-[520px]"
          role="img"
          aria-label="Conceptual architectural grid composition representing Arcade Architects"
        >
          <rect
            x="36"
            y="28"
            width="310"
            height="224"
            rx="6"
            fill="#121820"
            stroke="rgba(242,240,233,0.22)"
          />
          <rect
            x="54"
            y="48"
            width="160"
            height="120"
            fill="none"
            stroke="#FF765E"
            strokeWidth="1.3"
          />
          <line x1="54" y1="168" x2="214" y2="48" stroke="rgba(242,240,233,0.18)" />
          <line x1="214" y1="168" x2="54" y2="48" stroke="rgba(242,240,233,0.18)" />
          <text x="54" y="196" fill="#F2F0E9" fontSize="13" fontFamily="monospace">
            ARCADE ARCHITECTS
          </text>
          <text x="54" y="218" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Exterior · Interior · Exhibition · 3D Viz
          </text>

          <rect
            x="368"
            y="44"
            width="156"
            height="88"
            rx="6"
            fill="#19222C"
            stroke="#8DD8D0"
            strokeWidth="1.2"
          />
          <text x="384" y="76" fill="#8DD8D0" fontSize="10" fontFamily="monospace">
            SPEC LIGHTBOX
          </text>
          <text x="384" y="98" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Sticky Previews
          </text>

          <rect
            x="368"
            y="148"
            width="156"
            height="88"
            rx="6"
            fill="#121820"
            stroke="rgba(242,240,233,0.18)"
          />
          <text x="384" y="180" fill="#F2F0E9" fontSize="10" fontFamily="monospace">
            REACT 19 + MOTION
          </text>
          <text x="384" y="202" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Inquiry &amp; Booking
          </text>
        </svg>
      )}

      {project.diagramType === "robot-car" && (
        <svg
          viewBox="0 0 560 280"
          className="h-full w-full max-w-[520px]"
          role="img"
          aria-label="Conceptual hardware schematic for dual-Arduino gesture-controlled robot car"
        >
          <rect
            x="22"
            y="42"
            width="174"
            height="196"
            rx="8"
            fill="#121820"
            stroke="#8DD8D0"
            strokeWidth="1.3"
          />
          <text x="38" y="70" fill="#8DD8D0" fontSize="11" fontFamily="monospace">
            GLOVE TRANSMITTER
          </text>
          <text x="38" y="96" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            MPU-6050 IMU (I2C)
          </text>
          <text x="38" y="116" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Pitch &amp; Roll Telemetry
          </text>
          <text x="38" y="148" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            Arduino Uno / Nano
          </text>
          <text x="38" y="176" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Safety Lock + Claw Ctrl
          </text>
          <text x="38" y="212" fill="#FF765E" fontSize="10" fontFamily="monospace">
            HC-05 TX (Bluetooth)
          </text>

          <line
            x1="196"
            y1="140"
            x2="346"
            y2="140"
            stroke="#FF765E"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <text x="224" y="128" fill="#FF765E" fontSize="10" fontFamily="monospace">
            2.4 GHz RF SERIAL
          </text>
          <text x="222" y="160" fill="#A0A8B2" fontSize="9.5" fontFamily="monospace">
            Timeout Auto-Stop
          </text>

          <rect
            x="346"
            y="42"
            width="192"
            height="196"
            rx="8"
            fill="#19222C"
            stroke="#FF765E"
            strokeWidth="1.3"
          />
          <text x="362" y="70" fill="#FF765E" fontSize="11" fontFamily="monospace">
            RECEIVER CHASSIS
          </text>
          <text x="362" y="96" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            HC-05 RX -&gt; Arduino
          </text>
          <text x="362" y="128" fill="#8DD8D0" fontSize="11" fontFamily="monospace">
            L298N H-Bridge PWM
          </text>
          <text x="362" y="156" fill="#F2F0E9" fontSize="11" fontFamily="monospace">
            Servo Robotic Claw
          </text>
          <text x="362" y="186" fill="#A0A8B2" fontSize="10.5" fontFamily="monospace">
            HC-SR04 Ultrasonic
          </text>
          <text x="362" y="212" fill="#A0A8B2" fontSize="10" fontFamily="monospace">
            Obstacle Failsafe
          </text>
        </svg>
      )}

      <span className="absolute bottom-2.5 right-3 rounded border border-[var(--border)] bg-[var(--bg)]/90 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
        {project.filterGroup === "Research"
          ? "Conceptual Architecture"
          : "System Schematic"}
      </span>
    </div>
  );
}
