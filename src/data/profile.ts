export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
  note?: string;
}

export const PROFILE = {
  name: "Hasin Ishrak",
  brandMark: "HASIN ISHRAK",
  headline: "I build things that think, connect, and move.",
  subheadline:
    "Computer Science graduate working across full-stack products, real-time systems, applied AI research, and embedded engineering.",
  location: "Dhaka & Cumilla, Bangladesh",
  statusLabel: "BSc Computer Science & Technology · BRAC University (Fall 2026 Graduate)",
  email: "hasinishrak2015@gmail.com",
  siteUrl: "https://hasinishrak.vercel.app",
  aboutParagraphs: [
    "I graduated from BRAC University in Fall 2026 with a BSc in Computer Science and Technology (3.99/4.00 CGPA, Highest Distinction, 120 credits completed). Most of my work sits at the intersection of software architecture and systems that have to hold up under real constraints — live collaboration, strict database security, multi-task gradient conflicts, or noisy IMU sensor streams.",
    "On the product side, I enjoy shipping end-to-end tools from schema to interface: building Aether Goals as an installable PWA and Android APK with per-user PostgreSQL Row-Level Security, and architecting FusionBoard's WebRTC voice mesh alongside Dockerized remote code execution.",
    "In research, I completed my undergraduate thesis on multi-task deep learning for cattle health monitoring (Grade A+, 97/100) and co-authored BDBBQ, a 61,312-record bilingual benchmark studying social bias in LLMs across Bengali and English. Outside of software and AI, I spent a year mentoring 40+ Java students per semester as a CSE110 Student Tutor, built Telegram automation bots with LLM integrations as a freelancer, and wired dual-Arduino hardware prototypes to keep close to physical computing.",
  ],
  achievements: [
    {
      value: "3.99 / 4.00",
      label: "BSc CGPA · Highest Distinction",
      detail: "BRAC University (120 credits, Fall 2026)",
    },
    {
      value: "61,312",
      label: "Bilingual QA Benchmark Records",
      detail: "BDBBQ co-authored LLM bias study",
    },
    {
      value: "50,000+",
      label: "Vision Benchmark Images",
      detail: "Undergraduate thesis · Grade A+ (97/100)",
    },
    {
      value: "40+ / sem",
      label: "Students Mentored in Java",
      detail: "CSE110 Student Tutor, BRAC University",
    },
  ],
  links: [
    {
      label: "Email",
      handle: "hasinishrak2015@gmail.com",
      href: "mailto:hasinishrak2015@gmail.com",
      note: "Direct correspondence",
    },
    {
      label: "GitHub",
      handle: "github.com/Hasinish",
      href: "https://github.com/Hasinish",
      note: "Source repositories",
    },
    {
      label: "LinkedIn",
      handle: "in/hasin-ishrak-396148167",
      href: "https://www.linkedin.com/in/hasin-ishrak-396148167",
      note: "Professional profile",
    },
    {
      label: "Codeforces",
      handle: "codeforces.com/profile/Hasinish",
      href: "https://codeforces.com/profile/Hasinish",
      note: "Algorithmic practice",
    },
    {
      label: "LeetCode",
      handle: "leetcode.com/u/hasinishrak2015",
      href: "https://leetcode.com/u/hasinishrak2015/",
      note: "Problem solving",
    },
  ] satisfies ProfileLink[],
  beyondCode: {
    label: "Pencil Sketching & Visual Art",
    handle: "@the_47_gallery",
    href: "https://www.instagram.com/the_47_gallery",
    description:
      "Outside engineering, I practice graphite pencil sketching and visual composition — the same attention to contrast, proportion, and structure that shapes how I approach interfaces.",
  },
} as const;
