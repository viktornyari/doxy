# Call Control Bar

Styled call control bar matching the technical task design. Visuals only (no real media logic).

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Features

- **Camera & Mic** – Toggle on/off with animated icon switch (Motion)
- **Options** – Button opens a context menu (Settings, Participants, Report issue)
- **Hang up** – Red end-call button
- **Styles** – Bar and buttons use the spec CSS (blur, border-radius, tokens)
- **Accessibility** – `aria-*`, `role="toolbar"`, `title` tooltips, focus-visible outlines (WCAG 2.2 AA–friendly)
- **Motion** – Spring tap feedback and menu open/close; icon crossfade on toggle

## Tech

- React 19 + TypeScript + Vite
- Motion (Framer Motion) for animations
- Lucide React for icons
