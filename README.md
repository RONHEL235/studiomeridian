# Studio Meridian

A premium editorial portfolio website inspired by the minimalist, cinematic design philosophy of immersive artist portals — built entirely with original content, assets, and implementation.

## Stack

- **React 19** + **TypeScript**
- **Vite** — build tooling
- **Tailwind CSS v4** — styling
- **Framer Motion** — page transitions & micro-interactions
- **GSAP + ScrollTrigger** — scroll-triggered reveals & parallax
- **Lenis** — smooth scrolling
- **React Router** — client-side routing
- **shadcn/ui** — Button, Separator primitives
- **Lucide React** — icons

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the URL shown in your terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```
src/
├── animations/     # GSAP config & Framer Motion variants
├── components/     # Reusable UI (Navigation, Footer, LoadingScreen, etc.)
│   └── ui/         # shadcn/ui primitives
├── hooks/          # useLenis, useReveal, useScrollProgress
├── layouts/        # MainLayout with page transitions
├── lib/            # Utility functions (cn)
├── pages/          # Route pages (Home, Work, About, Contact)
├── sections/       # Page sections (Hero, Gallery, Editorial, etc.)
├── styles/         # Global styles (index.css)
└── utils/          # Constants & site config
```

## Features

- Cinematic loading screen with progress indicator
- Lenis smooth scrolling integrated with GSAP ScrollTrigger
- Scroll progress bar
- Custom cursor (desktop)
- Grain texture overlay
- Editorial typography (Cormorant Garamond + Instrument Sans)
- Parallax image sections
- Staggered gallery grid
- Fade & line-reveal text animations
- Responsive navigation with mobile menu
- Accessible markup & reduced-motion support

## License

Original work for demonstration purposes. All content, copy, and design implementation are fictional and created for this project.
