import type { OsAppId } from "@/data/osData";

export function PixelIcon({ id }: { id: OsAppId }) {
  const props = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "about":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
          <rect x="9" y="6" width="6" height="6" fill="currentColor" />
          <path d="M6 19v-3c0-1.5 2.5-2.5 6-2.5s6 1 6 2.5v3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "projects":
      return (
        <svg {...props}>
          <path d="M3 6h7l2 2h9v11H3V6z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "skills":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="4" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="14" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="14" width="6" height="6" fill="currentColor" />
        </svg>
      );
    case "resume":
      return (
        <svg {...props}>
          <path d="M5 3h10l4 4v14H5V3z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 3v4h4M8 11h8M8 14h8M8 17h5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "contact":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 9l3 3-3 3M12 15h5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
