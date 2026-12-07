# state.md — Current Workspace State

## Active Goals & Todo
- [x] Create project folder `my-portfolio-website`
- [x] Initialize Git repository, set `main` branch, add remote `origin`, and push initial commit
- [x] Build and deploy clean placeholder portfolio (`index.html`) to Vercel for urgent job application
- [x] Decide tech stack and design direction for the full v2 portfolio website (`Systems in Motion` Engineering Atlas)
- [x] Implement Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 + Three.js (`@react-three/fiber` + `@react-three/drei`) + Framer Motion v2 portfolio
- [x] Build interactive 3D Engineering System Map with dynamic import, reduced-motion support, mobile tuning, and 2D SVG fallback
- [x] Build all 8 main sections and all 6 `/work/[slug]` case study routes
- [ ] Run live browser & responsive QA verification across breakpoints before user authorizes commit/deploy

## Last Session (Convo 8b34eff0-4195-4a55-b6dd-eefce0eb270f)
- Chose Next.js 15 App Router + TypeScript + Tailwind CSS v4 + Three.js (`@react-three/fiber` v9 + `@react-three/drei` v10) + Framer Motion + Lucide React
- Established the `Systems in Motion` dark graphite/slate palette (`#0B0E12`, `#121820`, `#19222C`, `#F2F0E9`, `#A0A8B2`, `#FF765E`, `#8DD8D0`) with `Space Grotesk` + `IBM Plex Mono`
- Downloaded verified Aether Goals screenshots from `Hasinish/Aether-Goals` and built clearly labeled SVG technical schematics for the other 5 projects
- Built the procedural 3D `EngineeringMap` with 6 discipline-specific nodes, instanced spatial points, curved filaments, pointer parallax, and keyboard-accessible node HUD
- Implemented all sections (`Hero`, `AchievementStrip`, `SelectedWork`, `Research`, `About`, `Skills`, `Experience`, `Contact`) and all 6 `/work/[slug]` static case-study routes

## Current Blockers & Notes
- Do not commit `memory/personal_info.md`, push to GitHub, or deploy to Vercel without explicit user authorization.
- `hasinishrak.vercel.app` currently serves the earlier static placeholder until user authorizes deploying v2.
