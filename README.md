# Ark Technologies - Aether Platform

A high-performance, visually stunning landing page for Ark Technologies, showcasing the Aether Platform. This project features a space-themed, cosmic design language with interactive 3D elements, scroll-based animations, and rich UI components.

## 🚀 Tech Stack

The project is built on a modern, bleeding-edge web stack to ensure maximum performance and incredible developer experience:

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction), [@react-three/drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)
- **UI Primitives**: [Radix UI](https://www.radix-ui.com/) (Avatar, Slot, Toggle Group)

## 📁 Project Structure

```text
a:\ark-site
├── public/                 # Static assets (images, fonts, planets, SVGs)
├── src/
│   ├── app/                # Next.js 16 App router pages and layouts
│   │   ├── globals.css     # Global styles and Tailwind configs
│   │   ├── layout.tsx      # Root application layout
│   │   └── page.tsx        # Main landing page component
│   ├── components/         # Global React components
│   │   ├── StarBackground.tsx # Interactive 3D Canvas with rotating stars and planet
│   │   └── ui/             # Reusable UI component library
│   └── lib/                # Shared utilities and helpers
├── package.json            # Dependencies and scripts
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## ✨ Core Features & Sections

- **Cosmic Hero Section**: Parallax scroll with 3D stars background and a dynamic, glowing visual presentation.
- **Interactive About Timeline**: An orb-based chronological timeline showing Ark's foundational story (`RadialOrbitalTimeline`).
- **Feature Stack**: Interactive feature showcases containing auto-advancing cards (`CardStack`, `FeaturesCards`).
- **Clients & Testimonials**: Statistics counter with high-fidelity user testimonials.
- **Sovereign Tech Stack**: Interactive Radar display showcasing tools (Python, Next.js, Docker, PyTorch, etc.) with rich hovering context menus.
- **Dynamic Pricing**: Monthly/Annually toggle controls over beautiful, glassmorphism pricing cards.

## 🧩 UI Components

This project contains several custom-built UI primitives and composite components found in `src/components/ui`:

- `tubelight-navbar.tsx` - Floating navigation bar with a subtle animated neon glow active-state indicator.
- `feature-shader-cards.tsx` - Complex WebGL shader-based animated cards.
- `card-stack.tsx` - Tinder-like auto-playing rotatable card stack for showcasing features.
- `testimonial-card.tsx` - High-conversion testimonial display module.
- `radar-effect.tsx` - Animated scanning radar overlay.
- `pricing-card.tsx` - Configurable SaaS-tier pricing displays.
- `radial-orbital-timeline.tsx` - Orbital step-by-step chronological visualizer.

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 20.x
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository and navigate into the project root.
2. Install dependencies:

```bash
npm install
# or yarn install / pnpm install / bun install
```

### Running the Development Server

Start the local development server:

```bash
npm run dev
# or yarn dev / pnpm dev / bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The application will auto-reload when you save files.

### Building for Production

Compile the application for a production environment:

```bash
npm run build
npm run start
```

## 🤝 Contributing

Contributions to the codebase, custom hooks, shaders, and animations are welcome. Make sure your local setup corresponds to `eslint.config.mjs` rules to maintain code quality.
