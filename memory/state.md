# state.md — Current Workspace State

## Active Goals & Todo
- [x] Create project folder `my-portfolio-website`
- [x] Initialize Git repository, set `main` branch, add remote `origin`, and push initial commit
- [x] Inspect Photoshop retro CRT assets in `Resources/` (14 opaque `1920x1080` PNGs) and copy to `public/crt/`
- [x] Extract pixel-perfect curved CRT glass masks (`screen-full.png`, `screen-monitor.png`, `screen-power.png`, `screen-brightness.png`)
- [x] Implement interactive Retro CRT Computer (`RetroCrtScene.tsx`) with `full`, `monitor` focus view, `power` close-up, and `brightness` close-up
- [x] Implement minimal black-and-white Retro OS UI (`RetroOsDesktop.tsx`, `RetroWindow.tsx`, `PixelIcons.tsx`, `OsApps.tsx`) clipped inside the CRT screen masks
- [x] Add optical CRT barrel distortion (`#crt-barrel` SVG displacement filter), real Photoshop glass glare (`mix-blend-screen`), centered Windows-style boot screen (`3.2s`), bottom taskbar, and Windows 98 color theme toggle on the Brightness button
- [x] Push to GitHub and deploy live to `https://hasinishrak.vercel.app`

## Last Session (Convo 8b34eff0-4195-4a55-b6dd-eefce0eb270f)
- Wired all 14 CRT assets across 4 viewpoints (`full`, `monitor`, `power`, `brightness`) with `500ms` crossfade transitions and zero yellow sidebars on close-ups
- Built monochrome `HASIN.OS` desktop inside the CRT screen using `Silkscreen` + `IBM Plex Mono`:
  - Top inverted monochrome status bar with `[Desk]` exit, open/minimized window tabs, and live `HH:MM` clock
  - 6 pixel-icon desktop apps: `About`, `Projects`, `Skills`, `Resume` (with `.txt` download), `Contact`, and interactive `Terminal` (`help`, `about`, `projects`, `skills`, `resume`, `contact`, `open <app>`, `whoami`, `date`, `clear`)
  - Draggable, focusable, minimizable, closable monochrome windows bounded inside the CRT screen

## Current Blockers & Notes
- All 14 `Resources/*.png` assets are opaque `1920x1080` (`Format24bppRgb`); CRT masks are pixel-extracted transparent PNGs.
- Do not commit, push, or deploy without explicit user authorization.
