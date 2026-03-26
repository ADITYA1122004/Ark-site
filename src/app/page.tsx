"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView, useAnimation } from "framer-motion";
import {
  Lightbulb,
  LayoutDashboard,
  BookOpen,
  Building2,
  Rocket,
  Globe,
  AtSign,
  Share2,
  ExternalLink,
  Zap,
  Star,
  TrendingUp,
} from "lucide-react";

import { NavBar } from "@/components/ui/tubelight-navbar";
// [DECISION STRATEGY]
// FLAG: NavBar CANNOT be dynamically imported with `ssr: false`.
// REASON: It is visible immediately 'above the fold'. Dynamically loading this 
// would cause layout shifts (CLS) and delay critical navigation rendering.

import type { CardStackItem } from "@/components/ui/card-stack";
import type { Stat, Testimonial } from "@/components/ui/testimonial-card";
import type { BillingCycle, PriceTier } from "@/components/ui/pricing-card";

import dynamic from "next/dynamic";

// [DECISION STRATEGY]
// WebGL/Three.js environments are huge and exclusively use window/canvas APIs.
// We disable SSR and provide a skeleton to prevent hydration errors and reduce initial load.
const FeaturesCards = dynamic(() => import("@/components/ui/feature-shader-cards"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full flex items-center justify-center animate-pulse bg-white/5 rounded-3xl border border-purple-500/20">
      <span className="text-purple-400 text-sm tracking-wider uppercase">Loading Shader Engine...</span>
    </div>
  )
});

// [DECISION STRATEGY]
// Complex scroll interactions and canvas/heavy SVG rendering. 
// Below the fold, so completely safe to defer.
const RadialOrbitalTimeline = dynamic(() => import("@/components/ui/radial-orbital-timeline"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full flex items-center justify-center animate-pulse bg-white/5 rounded-full border border-purple-500/20 mt-12">
      <span className="text-purple-400 text-sm tracking-wider uppercase">Booting Timeline...</span>
    </div>
  )
});

// [DECISION STRATEGY]
// Radar effect employs browser APIs (requestAnimationFrame).
// Since we only need the named export, we use .then(mod => mod.Radar)
const Radar = dynamic(() => import("@/components/ui/radar-effect").then(mod => mod.Radar), {
  ssr: false,
  loading: () => (
    <div className="absolute -bottom-12 h-96 w-96 rounded-full border border-purple-500/10 bg-purple-500/5 animate-pulse pointer-events-none" />
  )
});

// [DECISION STRATEGY]
// Framer Motion heavy physics + drag handling. Defer to interactive hydration phase.
const CardStack = dynamic(() => import("@/components/ui/card-stack").then(mod => mod.CardStack), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] w-full max-w-md mx-auto flex items-center justify-center animate-pulse bg-white/5 rounded-3xl border border-white/10">
      <span className="text-gray-400 text-sm tracking-wider uppercase">Loading Stack...</span>
    </div>
  )
});

// [DECISION STRATEGY]
// Standard below-the-fold component optimization.
const ClientsSection = dynamic(() => import("@/components/ui/testimonial-card").then(mod => mod.ClientsSection), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full flex items-center justify-center animate-pulse bg-white/5 rounded-3xl border border-white/10 mx-auto max-w-7xl">
      <span className="text-gray-400 text-sm tracking-wider uppercase">Loading Testimonials...</span>
    </div>
  )
});

const PricingComponent = dynamic(() => import("@/components/ui/pricing-card"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full flex items-center justify-center animate-pulse bg-white/5 rounded-3xl border border-white/10 mx-auto max-w-5xl">
      <span className="text-purple-400 text-sm tracking-wider uppercase">Loading Plans...</span>
    </div>
  )
});

// ===================== DATA =====================

const navItems = [
  { name: "Solutions", url: "#features", icon: Lightbulb },
  { name: "Platform", url: "#frameworks", icon: LayoutDashboard },
  { name: "Insights", url: "#clients", icon: BookOpen },
  { name: "Company", url: "#about", icon: Building2 },
];

const cardStackItems: CardStackItem[] = [
  {
    id: 1,
    title: "Real-time Analytics",
    description: "Instant data visualization that turns complex streams into actionable intelligence",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Cloud Security",
    description: "Military-grade encryption protocols that stay one step ahead of threats",
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "AI Integration",
    description: "Seamlessly weave advanced machine learning models into your workflows",
    imageSrc: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Quantum Processing",
    description: "Harness quantum-inspired algorithms for exponential computational breakthroughs",
    imageSrc: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Neural Networks",
    description: "Self-evolving neural architectures that learn and adapt to your environment",
    imageSrc: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
  },
];

const statsData: Stat[] = [
  { value: "10M+", label: "Data Points Processed" },
  { value: "4.8", label: "Average Rating" },
  { value: "99.9%", label: "Uptime SLA" },
];

const testimonialsData: Testimonial[] = [
  {
    name: "James Miller",
    title: "VP Engineering, ARCA",
    quote: "We've seen a 40% reduction in operational overhead since migrating to the Aether platform. The ROI was visible within the first quarter.",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    rating: 5.0,
  },
  {
    name: "Sarah Chen",
    title: "CTO, NovaStar Labs",
    quote: "ARK's celestial computing model has transformed how we process data. The performance gains are nothing short of extraordinary.",
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
    rating: 5.0,
  },
  {
    name: "Marcus Rodriguez",
    title: "Director of Innovation, Quantum Corp",
    quote: "The AI integration capabilities are years ahead of the competition. We've deployed models 3x faster since switching to ARK.",
    avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
    rating: 4.9,
  },
  {
    name: "Elena Vasquez",
    title: "Head of Security, Fortress Digital",
    quote: "Military-grade security with the ease of cloud deployment. ARK has set a new standard in enterprise data protection.",
    avatarSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80",
    rating: 4.8,
  },
];

// ===================== FRAMEWORK LOGOS (SVG) =====================

const PythonLogo = () => (
  <svg viewBox="0 0 256 255" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="pyA" x1="12.96%" y1="12.07%" x2="79.64%" y2="78.57%"><stop offset="0%" stopColor="#387EB8"/><stop offset="100%" stopColor="#366994"/></linearGradient><linearGradient id="pyB" x1="19.13%" y1="20.58%" x2="90.43%" y2="88.29%"><stop offset="0%" stopColor="#FFC836"/><stop offset="100%" stopColor="#FFD43B"/></linearGradient></defs>
    <path d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z" fill="url(#pyA)"/>
    <path d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z" fill="url(#pyB)"/>
  </svg>
);

const PyTorchLogo = () => (
  <svg viewBox="0 0 488 512" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EE4C2C" d="M410.5 165.4L302.1 57l-36.2 36.2 72.4 72.4c-48.8 13.7-84.6 58.7-84.6 112.2 0 64.1 51.9 116 116 116s116-51.9 116-116c0-53.5-35.8-98.5-84.6-112.2l.4-.2zM369.7 389.4c-30.7 0-55.6-24.9-55.6-55.6 0-30.7 24.9-55.6 55.6-55.6 30.7 0 55.6 24.9 55.6 55.6 0 30.7-24.9 55.6-55.6 55.6zM197.8 0L0 197.8l49.3 49.3L197.8 98.6V0z"/>
  </svg>
);

const NextJsLogo = () => (
  <svg viewBox="0 0 180 180" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <circle cx="90" cy="90" r="90" fill="white"/>
    <path d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 95.461a90.304 90.304 0 009.509-7.325z" fill="black"/>
    <rect x="115" y="54" width="12" height="72" fill="black"/>
  </svg>
);

const ReactLogo = () => (
  <svg viewBox="0 0 256 228" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621 6.238-30.281 2.16-54.676-11.769-62.708-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848 155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233 50.33 10.957 46.379 33.89 51.986 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165 167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266 13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923 168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586 13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.994 4.767-1.542 29.09-10.228 48.466-25.85 48.466-42.466 0-15.543-17.876-30.456-45.546-40.644zM128.164 177.44a24.337 24.337 0 1 1 0-48.674 24.337 24.337 0 0 1 0 48.674z" fill="#61DAFB"/>
  </svg>
);

const TensorFlowLogo = () => (
  <svg viewBox="0 0 256 274" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path d="M145.726 42.065v42.07l72.862 42.072v-42.07l-72.862-42.072zM0 168.252l72.862 42.07V126.18L0 84.109v84.143zm109.088 63.108l36.638 21.032V168.25l-36.638-21.034v84.144zm0-126.216l36.638 21.032V42.034L109.088 21 36.226 63.072l72.862 42.072z" fill="#E55B2D"/>
    <path d="M145.726 42.065v42.07l72.862 42.072v-42.07l-72.862-42.072zm-36.638 189.327l36.638 21.032v-84.143l-36.638-21.034" fill="#ED8E24"/>
    <path d="M109.088 105.144l36.638 21.032V42.034L109.088 21" fill="#F8BF3C"/>
  </svg>
);

const DockerLogo = () => (
  <svg viewBox="0 0 256 185" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path d="M250.716 70.497c-5.034-3.418-16.582-4.697-25.476-2.953-1.139-8.387-5.834-15.713-14.339-22.296l-4.916-3.266-3.278 4.898c-4.157 6.282-6.416 14.994-5.709 23.571.333 3.178 1.388 8.852 4.738 13.834-3.322 1.826-9.89 4.334-18.559 4.168H.356l-.396 1.904c-1.791 10.607-1.753 43.69 19.943 69.102 16.559 19.4 41.354 29.214 73.746 29.214 70.253 0 122.27-32.232 146.596-90.809 9.577.203 30.186.128 40.765-20.078l2.129-4.102-4.423-3.187zM141.969 44.012h-24.028v24.03h24.028v-24.03zm0-31.29h-24.028v24.028h24.028V12.722zm-31.1 31.29H86.84v24.03h24.028v-24.03zm-31.1 0H55.742v24.03H79.77v-24.03zm-31.1 0H24.642v24.03H48.67v-24.03zm31.1-31.29H55.742v24.028H79.77V12.722zm31.1 0H86.84v24.028h24.028V12.722zm31.1 31.29h-24.028v24.03h24.028v-24.03zm31.1 0h-24.028v24.03h24.028v-24.03z" fill="#2496ED"/>
  </svg>
);

const TypeScriptLogo = () => (
  <svg viewBox="0 0 256 256" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <rect width="256" height="256" rx="20" fill="#3178C6"/>
    <path d="M150.518 200.475v27.62c4.492 2.302 9.805 4.028 15.938 5.179 6.133 1.151 12.597 1.726 19.393 1.726 6.622 0 12.914-.633 18.874-1.899 5.96-1.266 11.187-3.352 15.678-6.257 4.492-2.906 8.048-6.796 10.669-11.672 2.62-4.876 3.931-10.94 3.931-18.191 0-5.237-.923-9.754-2.769-13.553-1.846-3.799-4.369-7.176-7.57-10.131-3.2-2.955-6.97-5.629-11.31-8.022-4.34-2.393-9.01-4.729-14.01-7.008-3.705-1.669-7.053-3.283-10.043-4.843-2.99-1.56-5.543-3.164-7.66-4.813-2.118-1.65-3.733-3.446-4.847-5.389-1.114-1.943-1.67-4.168-1.67-6.676 0-2.335.497-4.413 1.491-6.234.994-1.82 2.406-3.37 4.236-4.648 1.83-1.278 4.027-2.255 6.592-2.931 2.564-.675 5.424-1.013 8.579-1.013 2.229 0 4.557.183 6.984.549 2.427.366 4.854.941 7.28 1.726 2.427.784 4.743 1.77 6.95 2.955 2.206 1.185 4.167 2.564 5.882 4.138V108.24c-3.92-1.613-8.24-2.847-12.956-3.703-4.717-.856-10.143-1.284-16.278-1.284-6.536 0-12.712.695-18.53 2.087-5.818 1.391-10.95 3.59-15.394 6.594-4.444 3.004-7.952 6.876-10.524 11.616-2.571 4.74-3.857 10.392-3.857 16.956 0 8.665 2.469 15.98 7.406 21.946 4.938 5.966 12.403 11.012 22.397 15.138 3.879 1.612 7.503 3.192 10.875 4.743 3.371 1.55 6.306 3.193 8.804 4.93 2.499 1.737 4.47 3.641 5.916 5.712 1.446 2.072 2.169 4.45 2.169 7.135 0 2.163-.472 4.081-1.416 5.753-.943 1.672-2.31 3.099-4.1 4.28-1.79 1.183-3.97 2.083-6.54 2.7-2.57.618-5.479.926-8.723.926-5.932 0-11.744-1.063-17.436-3.19-5.692-2.126-10.89-5.303-15.593-9.53zm-46.452-74.47H130.6v-22.67H66.858v22.67h26.256v99.69h11.452v-99.69z" fill="white"/>
  </svg>
);

const PostgreSQLLogo = () => (
  <svg viewBox="0 0 256 256" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path fill="#336791" d="M128 253c70.69 0 128-57.31 128-128S198.69-3 128-3 0 54.31 0 125s57.31 128 128 128z"/>
    <path fill="#fff" d="M128 42.66c48.43 0 85.34 33.27 85.34 74.67 0 35.61-34.62 65.34-80 73.34-3.5 13.92-23.75 24.32-47.34 24.32-24.87 0-46-11.55-47.34-26.66-48.47-5.5-85.33-35.34-85.33-71 0-41.4 36.91-74.67 85.33-74.67zm0 18.67c-38.35 0-66.67 25.13-66.67 56 0 27.6 24 50.16 57.34 55.43v-29.34c-11.83-1.63-20.67-10.37-20.67-21.6 0-12.33 11-23.33 24.67-23.33 13.88 0 24.67 11 24.67 23.33 0 11.23-8.84 20-20.67 21.6v29.34c33.34-5.27 57.33-27.83 57.33-55.43 0-30.87-28.32-56-66.67-56z"/>
  </svg>
);

const SupabaseLogo = () => (
  <svg viewBox="0 0 256 256" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
    <path fill="#3ECF8E" d="M136.214 2.1c-4.47-2.674-10.156-2.73-14.735-.12A143.6 143.6 0 0 0 54.676 60.183c-1.161.942-1.928 2.222-2.126 3.738-1.552 11.751 3.23 23.518 12.185 30.147 6.452 4.773 14.372 6.556 22.38 5.092l25.845-4.737c3.21-.589 5.862 2.052 5.022 5.23L106.845 141.69c-2.316 8.766-.18 18.257 5.757 25.195 5.922 6.941 15.047 10.161 24.164 8.526 21.432-3.841 81.332-15.352 81.653-15.412a7.619 7.619 0 0 0 5.48-4.529 7.683 7.683 0 0 0-1.763-8.086C185.3 111.905 149.336 67.502 144.3 60.035c-2.882-4.24-5.111-6.6-9.15-5.914l-23.774 4.041c-3.15.535-5.856-2.032-5.132-5.127l12.722-54.437a35.839 35.839 0 0 0 2.228-10.957A34.34 34.34 0 0 0 136.214 2.1Z"/>
  </svg>
);

// ===================== FRAMEWORK DATA WITH RICH DETAILS =====================

interface FrameworkItem {
  name: string;
  logo: React.ReactNode;
  delay: number;
  category: string;
  version: string;
  description: string;
  useCases: string[];
  performance: number;
  adoption: string;
}

const frameworkItems: FrameworkItem[] = [
  {
    name: "Python",
    logo: <PythonLogo />,
    delay: 0.2,
    category: "Language",
    version: "3.12",
    description: "Our primary language for AI/ML pipelines, data processing, and backend microservices. Powers the core inference engine.",
    useCases: ["AI Model Training", "Data ETL Pipelines", "API Microservices"],
    performance: 95,
    adoption: "Core",
  },
  {
    name: "PyTorch",
    logo: <PyTorchLogo />,
    delay: 0.4,
    category: "ML Framework",
    version: "2.2",
    description: "Deep learning framework for training and deploying neural networks at scale. Enables real-time model inference with CUDA acceleration.",
    useCases: ["Neural Network Training", "Computer Vision", "NLP Models"],
    performance: 92,
    adoption: "Primary",
  },
  {
    name: "Next.js",
    logo: <NextJsLogo />,
    delay: 0.3,
    category: "Web Framework",
    version: "14.2",
    description: "React meta-framework powering our customer-facing dashboards, admin portals, and real-time analytics interfaces with SSR and edge rendering.",
    useCases: ["Client Dashboards", "Admin Portals", "Marketing Sites"],
    performance: 98,
    adoption: "Primary",
  },
  {
    name: "React",
    logo: <ReactLogo />,
    delay: 0.5,
    category: "UI Library",
    version: "18.3",
    description: "Component-based UI library forming the foundation of all interactive interfaces. Server Components enable zero-JS rendering for critical paths.",
    useCases: ["Interactive UIs", "Component Library", "Design System"],
    performance: 97,
    adoption: "Core",
  },
  {
    name: "TensorFlow",
    logo: <TensorFlowLogo />,
    delay: 0.8,
    category: "ML Framework",
    version: "2.16",
    description: "Production ML framework used for edge deployment and TFLite models. Powers on-device inference for IoT and mobile applications.",
    useCases: ["Edge Deployment", "Mobile ML", "Production Serving"],
    performance: 90,
    adoption: "Secondary",
  },
  {
    name: "Docker",
    logo: <DockerLogo />,
    delay: 0.6,
    category: "DevOps",
    version: "25.0",
    description: "Containerization platform ensuring consistent environments from development to production. All services run in orchestrated container clusters.",
    useCases: ["Service Isolation", "CI/CD Pipelines", "Multi-cloud Deploy"],
    performance: 96,
    adoption: "Core",
  },
  {
    name: "TypeScript",
    logo: <TypeScriptLogo />,
    delay: 0.7,
    category: "Language",
    version: "5.4",
    description: "Type-safe superset of JavaScript used across all frontend and Node.js backend services. Ensures code reliability and developer productivity.",
    useCases: ["Type Safety", "API Contracts", "Shared Types"],
    performance: 94,
    adoption: "Core",
  },
  {
    name: "PostgreSQL",
    logo: <PostgreSQLLogo />,
    delay: 0.9,
    category: "Database",
    version: "16.0",
    description: "Robust open-source relational database system. Used for mission-critical transactional data with absolute ACID compliance.",
    useCases: ["Relational Data", "ACID Transactions", "JSON Storage"],
    performance: 98,
    adoption: "Core",
  },
  {
    name: "Supabase",
    logo: <SupabaseLogo />,
    delay: 1.0,
    category: "Backend",
    version: "2.0",
    description: "Open source Firebase alternative built on PostgreSQL. Provides instant APIs, real-time subscriptions, and scalable authentication.",
    useCases: ["Backend as a Service", "Realtime Data", "Auth"],
    performance: 96,
    adoption: "Primary",
  },
];

// ===================== INTERACTIVE RADAR NODE =====================

function RadarNode({ item }: { item: FrameworkItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: item.delay }}
      className={`relative flex flex-col items-center justify-center space-y-2 group ${hovered ? "z-[999]" : "z-50"}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
    >
      {/* Logo icon */}
      <div className={`flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border shadow-inner transition-all duration-300 cursor-pointer ${
        hovered
          ? "border-purple-400/60 bg-purple-900/80 shadow-purple-500/30 scale-125 shadow-lg"
          : "border-slate-700/50 bg-slate-800/80"
      }`}>
        {item.logo}
      </div>
      {/* Name label */}
      <div className="rounded-md px-2 py-1">
        <div className={`text-center text-[10px] sm:text-xs font-bold transition-colors duration-300 ${
          hovered ? "text-purple-300" : "text-slate-500"
        }`}>
          {item.name}
        </div>
      </div>

      {/* Rich hover detail card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute -bottom-[280px] sm:-bottom-[280px] left-1/2 -translate-x-1/2 z-[200] w-56 sm:w-72 rounded-xl bg-black/95 backdrop-blur-xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 pt-4 pb-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/20 border border-purple-500/30">
                  {item.logo}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-[10px] text-purple-400 font-medium">{item.category} · v{item.version}</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                item.adoption === "Core" ? "bg-green-500/20 text-green-400" :
                item.adoption === "Primary" ? "bg-blue-500/20 text-blue-400" :
                "bg-yellow-500/20 text-yellow-400"
              }`}>{item.adoption}</span>
            </div>

            {/* Description */}
            <div className="px-5 py-3">
              <p className="text-xs text-gray-300 leading-relaxed">{item.description}</p>
            </div>

            {/* Use Cases */}
            <div className="px-5 pb-3">
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Use Cases</p>
              <div className="flex flex-wrap gap-1.5">
                {item.useCases.map((uc) => (
                  <span key={uc} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 font-medium">{uc}</span>
                ))}
              </div>
            </div>

            {/* Performance bar */}
            <div className="px-5 pb-4">
              <div className="flex justify-between items-center text-[10px] mb-1.5">
                <span className="flex items-center gap-1 text-gray-400"><Zap className="w-3 h-3" />Performance Score</span>
                <span className="font-mono font-bold text-purple-300">{item.performance}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: item.performance / 100 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  layout={false} // Prevents expensive layout thrashing
                  style={{ 
                    originX: 0, // Left-aligned transform
                    willChange: "transform"
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                />
              </div>
            </div>

            {/* Arrow pointer */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-black/95 border-l border-t border-purple-500/30 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ===================== PRICING DATA =====================

const pricingPlans: [PriceTier, PriceTier, PriceTier] = [
  {
    id: "starter",
    name: "Starter",
    description: "Ethereal Computing Essentials for small teams.",
    priceMonthly: 149,
    priceAnnually: 1430,
    isPopular: false,
    buttonLabel: "Select Plan",
    features: [
      { name: "Ethereal Computing Essentials", isIncluded: true },
      { name: "Standard Security Protocol", isIncluded: true },
      { name: "5 AI Workflow Automations", isIncluded: true },
      { name: "Community Support", isIncluded: true },
      { name: "Custom API Integrations", isIncluded: false },
      { name: "Dedicated Physical Nodes", isIncluded: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Priority Ethereal Computing for growing businesses.",
    priceMonthly: 499,
    priceAnnually: 4790,
    isPopular: true,
    buttonLabel: "Select Plan",
    features: [
      { name: "Priority Ethereal Computing", isIncluded: true },
      { name: "Military-grade Security", isIncluded: true },
      { name: "Unlimited AI Workflows", isIncluded: true },
      { name: "24/7 Concierge Support", isIncluded: true },
      { name: "Custom API Integrations", isIncluded: true },
      { name: "Dedicated Physical Nodes", isIncluded: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Hybrid-Cloud Architecture for large organizations.",
    priceMonthly: 0,
    priceAnnually: 0,
    isPopular: false,
    buttonLabel: "Contact Sales",
    features: [
      { name: "Hybrid-Cloud Architecture", isIncluded: true },
      { name: "Dedicated Physical Nodes", isIncluded: true },
      { name: "On-Premise AI Training", isIncluded: true },
      { name: "White-Glove Implementation", isIncluded: true },
      { name: "Custom API Integrations", isIncluded: true },
      { name: "24/7 Concierge Support", isIncluded: true },
    ],
  },
];

// ===================== TIMELINE DATA =====================

const historyTimelineData: any[] = [
  {
    id: 1,
    title: "Started the base",
    date: "Jan 2026",
    content: "Initiated the foundational architecture and started the base of our operations.",
    category: "Foundation",
    icon: Building2,
    relatedIds: [2],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Entering Industry Projects",
    date: "March 2026",
    content: "Transitioning into real-world applications and officially entering industry projects.",
    category: "Expansion",
    icon: Rocket,
    relatedIds: [1],
    status: "in-progress",
    energy: 85,
  }
];

// ===================== SCROLL REVEAL OPTIMIZATION =====================
// Custom component replacing `whileInView` to prevent the JS thread from 
// repeatedly calculating intersections natively and to trigger hardware-accel will-change.
function ScrollReveal({
  children,
  className = "",
  initialX = 0,
  initialY = 30,
  delay = 0,
  duration = 0.6,
}: {
  children: React.ReactNode;
  className?: string;
  initialX?: number;
  initialY?: number;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, x: initialX, y: initialY },
        visible: { opacity: 1, x: 0, y: 0 },
      }}
      transition={{ duration, delay }}
      className={className}
      // will-change: transform hints the GPU only while the animation is waiting
      style={{ willChange: inView ? "auto" : "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

// ===================== PAGE =====================

export default function HomePage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  // Parallax refs and transforms for the About Us planet
  const aboutRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: aboutScrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const planetY = useTransform(aboutScrollYProgress, [0, 1], [120, -120]);
  const planetScale = useTransform(aboutScrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);
  const planetOpacity = useTransform(aboutScrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.5]);

  return (
    <main className="relative bg-[#0a0118]">
      {/* Navigation */}
      <NavBar items={navItems} />

      {/* ========= 1. HERO SECTION with planet.png background ========= */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 sm:pt-24 overflow-hidden">
        {/* Planet image as hero background — auto-fits viewport landscape */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-[30%] sm:translate-y-[35%] pointer-events-none">
          <img
            src="/planet.png"
            alt="Cosmic planet"
            className="w-full min-w-full object-cover opacity-70"
            draggable={false}
          />
          {/* Glow overlay on top of planet */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0118] via-transparent to-transparent" />
        </div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm text-purple-300 mb-8 backdrop-blur-sm z-10"
        >
          <span className="text-purple-400">✦</span>
          THE NEXT GENERATION OF ENTERPRISE
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-5xl z-10"
        >
          Powering{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-purple-300 text-glow">
            What&apos;s Next !
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 sm:mt-8 text-sm sm:text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed z-10 px-2"
        >
          Elevate your digital infrastructure with Aether&apos;s ethereal computing model.
          Seamless, secure, and infinitely scalable for the modern global enterprise.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 z-10 w-full sm:w-auto px-8 sm:px-0"
        >
          <button className="px-8 py-3.5 bg-purple-600/80 hover:bg-purple-600 text-white font-semibold rounded-full transition-all duration-300 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/25">
            Start Free
          </button>
          <button className="px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/30">
            Book a Demo
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 flex flex-col items-center gap-2 text-gray-500 text-sm z-10"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border-2 border-gray-500/50 rounded-full flex justify-center pt-1"
          >
            <div className="w-1 h-2 bg-gray-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ========= 2. ABOUT US SECTION with PARALLAX PLANET ========= */}
      <section id="about" className="relative py-16 sm:py-32 px-4 overflow-hidden" ref={aboutRef}>
        {/* Parallax planet image */}
        <motion.div
          style={{ y: planetY, scale: planetScale, opacity: planetOpacity }}
          className="absolute inset-x-0 top-0 flex justify-center pointer-events-none z-0"
        >
          <img
            src="/planet.png"
            alt="Cosmic Planet"
            className="w-full sm:w-[900px] max-w-none opacity-40 sm:opacity-60"
            draggable={false}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text content */}
            <ScrollReveal
              initialX={-50}
              initialY={0}
              duration={0.8}
            >
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Born in the Cloud,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  Evolved in the Stars.
                </span>
              </h2>
              <p className="mt-4 sm:mt-8 text-gray-400 text-sm sm:text-lg leading-relaxed">
                Founded at the intersection of quantum computing and neural linguistics,
                ARK was created to solve the most complex data architecture challenges of the decade.
              </p>
              <p className="mt-3 sm:mt-4 text-gray-400 text-sm sm:text-lg leading-relaxed">
                We don&apos;t just build software; we engineer environments where intelligence can flourish.
                Our mission is to democratize high-performance celestial computing for every enterprise on Earth.
              </p>

              {/* Stats */}
              <div className="mt-8 sm:mt-12 flex gap-8 sm:gap-12">
                <div>
                  <p className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">2014</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Genesis Year</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">500+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">System Architects</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Info cards */}
            <ScrollReveal
              initialX={50}
              initialY={0}
              duration={0.8}
              delay={0.2}
              className="relative"
            >
              <div className="p-5 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-sm">
                <Rocket className="w-10 h-10 text-purple-400 mb-3" />
                <h3 className="text-xl font-bold text-white">Continuous Innovation</h3>
                <p className="text-gray-400 mt-2">
                  Deploying over 14,000 algorithmic updates daily to maintain the cosmic edge.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 p-5 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-sm">
                <Globe className="w-10 h-10 text-blue-400 mb-3" />
                <h3 className="text-xl font-bold text-white">Global Infrastructure</h3>
                <p className="text-gray-400 mt-2">
                  Operating across 42 data centers spanning every continent for true global reach.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========= TIMELINE / HISTORY SECTION ========= */}
      <section id="history" className="relative py-16 sm:py-32 mt-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 z-10 relative">
          <ScrollReveal
            initialY={30}
            duration={0.6}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white uppercase tracking-wider">Our Journey</h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-lg">
              Tracing the evolution of ARK Technologies from its inception to the cutting-edge Aether platform. Click nodes to explore.
            </p>
          </ScrollReveal>
          <RadialOrbitalTimeline timelineData={historyTimelineData} />
        </div>
      </section>

      {/* ========= 3. FEATURES SECTION ========= */}
      <section id="features" className="relative py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">Our Exclusive Features</h2>
          </motion.div>

          <CardStack
            items={cardStackItems}
            initialIndex={1}
            autoAdvance
            intervalMs={3000}
            pauseOnHover
            showDots
            cardWidth={480}
            cardHeight={300}
          />
        </div>
      </section>

      {/* ========= 4. FEATURES SHADER CARDS ========= */}
      <FeaturesCards />

      {/* ========= 5. CLIENTS SECTION ========= */}
      <section id="clients" className="relative">
        <ClientsSection
          tagLabel="Happy Clients"
          title="CLIENTS LOVE US ❤️"
          description="We've seen a 40% reduction in operational overhead since migrating to the Aether platform. The ROI was visible within the first quarter."
          stats={statsData}
          testimonials={testimonialsData}
          primaryActionLabel="Book Now"
          secondaryActionLabel="See Our Projects"
        />
      </section>

      {/* ========= 6. FRAMEWORKS SECTION (Radar with framework logos + rich hover) ========= */}
      <section id="frameworks" className="relative py-16 sm:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white uppercase tracking-wider">Sovereign Tech Stack</h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-lg">
              Hover or tap any framework to explore our technology ecosystem in detail.
            </p>
          </motion.div>

          {/* Radar with real framework logos */}
          <div className="flex min-h-[400px] sm:min-h-[600px] w-full items-center justify-center">
            <div className="relative flex h-[340px] sm:h-[460px] w-full max-w-3xl flex-col items-center justify-center space-y-4 sm:space-y-6 overflow-visible px-2 sm:px-4">
              {/* Row 1 — 3 items */}
              <div className="mx-auto w-full max-w-4xl">
                <div className="flex w-full items-center justify-center space-x-4 sm:space-x-10 md:justify-between md:space-x-0">
                  <RadarNode item={frameworkItems[0]} />
                  <RadarNode item={frameworkItems[1]} />
                  <RadarNode item={frameworkItems[2]} />
                </div>
              </div>
              {/* Row 2 — 3 items */}
              <div className="mx-auto w-full max-w-2xl">
                <div className="flex w-full items-center justify-center space-x-4 sm:space-x-10 md:justify-between md:space-x-0">
                  <RadarNode item={frameworkItems[3]} />
                  <RadarNode item={frameworkItems[4]} />
                  <RadarNode item={frameworkItems[7]} />
                </div>
              </div>
              {/* Row 3 — 3 items */}
              <div className="mx-auto w-full max-w-4xl">
                <div className="flex w-full items-center justify-center space-x-4 sm:space-x-10 md:justify-between md:space-x-0">
                  <RadarNode item={frameworkItems[5]} />
                  <RadarNode item={frameworkItems[6]} />
                  <RadarNode item={frameworkItems[8]} />
                </div>
              </div>

              <Radar className="absolute -bottom-12" />
              <div className="absolute bottom-0 z-[41] h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ========= 7. PRICING SECTION ========= */}
      <section id="pricing" className="relative py-12 sm:py-20">
        <PricingComponent
          plans={pricingPlans}
          billingCycle={billingCycle}
          onCycleChange={setBillingCycle}
          onPlanSelect={(planId, cycle) => {
            console.log(`Selected plan: ${planId}, cycle: ${cycle}`);
          }}
        />
      </section>

      {/* ========= 8. FOOTER CTA ========= */}
      <section className="relative py-16 sm:py-32 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 glow-purple">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white">
              Ready to join the constellation?
            </h2>
            <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
              We&apos;re looking for the boldest minds in the galaxy to help us build the next
              dimension of enterprise intelligence.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3.5 bg-purple-600/80 hover:bg-purple-600 text-white font-semibold rounded-full transition-all duration-300 border border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/25">
                View Openings
              </button>
              <button className="px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full transition-all duration-300 border border-white/20 hover:border-white/30">
                Contact Partnerships
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========= FOOTER ========= */}
      <footer className="border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
            <div className="md:col-span-1">
              <h3 className="text-xl font-bold text-purple-400">ARK Technologies</h3>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Celestial Architecture for the Modern Enterprise.
                Building the digital infrastructure of tomorrow, today.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Product</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Solutions</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Platform</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Resources</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Insights</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Company</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Connect</h4>
              <div className="mt-4 flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><AtSign className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Share2 className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2024 ARK Technologies. Celestial Architecture for the Modern Enterprise.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
