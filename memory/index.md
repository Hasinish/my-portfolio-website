# Workspace Index

## Directory Structure & Detailed File Context

### Root Configuration
- `package.json`: Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 + Three.js + `@react-three/fiber` + `@react-three/drei` + `framer-motion` + `lucide-react` project manifest.
- `tsconfig.json`: Strict TypeScript configuration with `@/*` alias pointing to `src/*`.
- `next.config.ts`: Next.js App Router configuration (`images.unoptimized = true` for static-friendly delivery).
- `postcss.config.mjs`: Tailwind CSS v4 PostCSS plugin configuration.
- `eslint.config.mjs`: Next.js Core Web Vitals + TypeScript ESLint flat config.
- `.gitignore`: Protects `memory/personal_info.md`, `.env*`, `node_modules/`, `.next/`, and `.vercel/`.

### `src/app/` — App Router Pages & SEO
- `src/app/globals.css`: Design tokens (`#0B0E12` graphite, `#121820` charcoal, `#19222C` slate, `#F2F0E9` warm white, `#A0A8B2` cool grey, `#FF765E` coral, `#8DD8D0` cyan), themed browser selection/scrollbar/focus surfaces, and tabular numeral helpers.
- `src/app/layout.tsx`: Root layout loading `Space_Grotesk` and `IBM_Plex_Mono` via `next/font/google`, OpenGraph/Twitter metadata, `Person` JSON-LD, skip link, `Navbar`, and `Footer`.
- `src/app/page.tsx`: Main engineering atlas landing page composing `Hero`, `AchievementStrip`, `SelectedWork`, `Research`, `About`, `Skills`, `Experience`, and `Contact`.
- `src/app/work/[slug]/page.tsx`: Static-generated case study route (`generateStaticParams` + `generateMetadata`) for all six projects.
- `src/app/not-found.tsx`: Custom technical 404 route.
- `src/app/sitemap.ts` & `src/app/robots.ts`: Dynamic sitemap and robots rules.
- `src/app/icon.tsx` & `src/app/opengraph-image.tsx`: Generated site icon and social OpenGraph card.

### `src/components/` — UI, 3D, Layout, Sections & Case Studies
- `src/components/three/HeroScene.tsx`: Client-only dynamic WebGL stage with ErrorBoundary, `SceneFallback` routing, and keyboard-accessible node HUD.
- `src/components/three/EngineeringMap.tsx`: Procedural central core, 6 curved `@react-three/drei` `<Line>` filaments, instanced ambient spatial points, pointer parallax, and reduced-motion handling.
- `src/components/three/ProjectNode.tsx`: Six distinct procedural 3D node geometries (progress rings, peer mesh, multi-task branches, bilingual matrices, architectural frames, robotic gimbal).
- `src/components/three/SceneFallback.tsx`: Interactive 2D SVG engineering atlas fallback for WebGL-unavailable contexts.
- `src/components/layout/Navbar.tsx` & `Footer.tsx`: Sticky intersection-aware navigation with mobile drawer and dynamic-year footer.
- `src/components/sections/`: `Hero.tsx`, `AchievementStrip.tsx`, `SelectedWork.tsx`, `Research.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Contact.tsx`.
- `src/components/projects/`: `ProjectGrid.tsx`, `ProjectFilters.tsx`, `ProjectCard.tsx`, `ProjectVisual.tsx`, `CaseStudyLayout.tsx`.
- `src/components/ui/`: `Container.tsx`, `SectionHeading.tsx`, `ButtonLink.tsx`, `Reveal.tsx`.

### `src/data/` & `src/hooks/` & `src/lib/`
- `src/data/profile.ts`, `projects.ts`, `skills.ts`, `experience.ts`: Centralized, verified portfolio content layer.
- `src/hooks/useReducedMotion.ts` & `useDeviceProfile.ts`: Media query, mobile breakpoint, and WebGL capability hooks.
- `src/lib/utils.ts`: Tailwind class-merge utility (`cn`).

### `public/projects/aether-goals/`
- `home.png`, `goals.png`, `habits.png`, `deadlines.png`: Genuine UI screenshots pulled from `Hasinish/Aether-Goals`.

### `memory/`
- `personality.md`, `personal_info.md` (gitignored), `purpose.md`, `state.md`, `history.md`, `index.md`.
