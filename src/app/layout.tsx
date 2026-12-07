import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROFILE } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0E12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: "Hasin Ishrak — Software Engineer & AI/ML Researcher",
    template: "%s · Hasin Ishrak",
  },
  description:
    "Personal engineering atlas of Hasin Ishrak — Computer Science graduate (BRAC University, CGPA 3.99/4.00) building full-stack products, real-time systems, applied AI research, and embedded robotics.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: "Hasin Ishrak",
    title: "Hasin Ishrak — Software Engineer & AI/ML Researcher",
    description:
      "Full-stack software products, real-time collaborative systems, applied AI & responsible NLP research, and embedded engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasin Ishrak — Software Engineer & AI/ML Researcher",
    description:
      "Full-stack software products, real-time collaborative systems, applied AI research, and embedded engineering.",
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: PROFILE.siteUrl,
  email: `mailto:${PROFILE.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "BRAC University",
  },
  sameAs: [
    "https://github.com/Hasinish",
    "https://www.linkedin.com/in/hasin-ishrak-396148167",
    "https://codeforces.com/profile/Hasinish",
    "https://leetcode.com/u/hasinishrak2015/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg)]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />

        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
