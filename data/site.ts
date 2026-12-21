import {
  Braces,
  Cloud,
  Code2,
  Database,
  Mail,
  Rocket,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiGreensock,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type {
  Award,
  Experience,
  Metric,
  ProcessStep,
  Profile,
  Project,
  Service,
  SocialLink,
  StackItem,
  Testimonial,
} from "@/types";

export const profile: Profile = {
  name: "CodeSheriff",
  role: "Software Developer",
  headline: "I build clean, scalable web experiences for ambitious products.",
  summary:
    "A product-minded developer focused on responsive interfaces, reliable backend workflows, and polished user experiences. This refreshed portfolio keeps the CodeSheriff brand while giving the site a sharper, more professional presentation.",
  location: "Available for remote work",
  email: "hello@codesheriff.dev",
  currentPortfolio: "https://codesheriff.vercel.app",
  availability: "Currently available for freelance / remote work",
  timezone: "GMT+1 · WAT",
};

export const navItems: string[] = ["Work", "Services", "Process", "Contact"];

export const metrics: Metric[] = [
  { value: "3+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "98%", label: "Client satisfaction" },
  { value: "24h", label: "Avg. response time" },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/codesheriff", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/codesheriff",
    icon: FaLinkedin,
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export const services: Service[] = [
  {
    title: "Frontend Engineering",
    description:
      "Accessible, responsive interfaces with strong component structure, motion, and performance-aware implementation.",
    icon: Code2,
    highlights: [
      "Design system & component architecture",
      "Motion and interaction detailing",
      "Performance and Core Web Vitals",
      "Cross-browser and device QA",
    ],
  },
  {
    title: "Full-Stack Products",
    description:
      "Practical product builds with APIs, dashboards, authentication, data flows, and deployable architecture.",
    icon: Workflow,
    highlights: [
      "API and database design",
      "Authentication and authorization",
      "Admin dashboards and internal tools",
      "CI/CD and deployment setup",
    ],
  },
  {
    title: "Web Optimization",
    description:
      "Portfolio, landing page, and app improvements that make products feel faster, clearer, and more trustworthy.",
    icon: Rocket,
    highlights: [
      "Speed and load-time audits",
      "SEO and metadata cleanup",
      "Conversion-focused layout fixes",
      "Accessibility improvements",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Hospital Management System",
    type: "Healthcare Platform",
    year: "2026",
    description:
      "A full hospital platform covering patient registration, appointment scheduling, staff management, and billing. JWT + bcrypt authentication with role-based access control for Admin, Doctor, Nurse, and Patient roles, deployed as a decoupled Next.js frontend with an Express REST API backend.",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
    thumbnail: "from-sky-400 via-blue-500 to-indigo-600",
    githubUrl: "https://github.com/Codesheriff-p/Vitals.git",
    previewUrl: "https://vitalshms.vercel.app/",
  },
  {
    title: "VoteWave",
    type: "Voting Platform",
    year: "2025",
    description:
      "A secure online voting platform with candidate management and real-time results. Fixed a JWT/Edge Runtime incompatibility by migrating from jsonwebtoken to jose, with media uploads via UploadThing and zero-downtime deploy migrations on Vercel.",
    stack: [
      "Next.js 16",
      "PostgreSQL (Neon)",
      "Prisma",
      "UploadThing",
      "jose (JWT)",
    ],
    thumbnail: "from-emerald-400 via-teal-500 to-cyan-600",
    githubUrl: "https://github.com/codesheriff",
    previewUrl: "https://votewave-one.vercel.app",
  },
  {
    title: "Infinity Business Center website",
    type: "Business Website",
    year: "2026",
    description: "Redesign of infinitybiz.ro . Static site built with Astro.",
    stack: [
      "Astro",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP",
      "React Router",
      "EmailJS",
    ],
    thumbnail: "from-orange-400 via-rose-500 to-red-600",
    githubUrl: "https://github.com/Codesheriff-p/infinity-business-center.git",
    previewUrl: "https://infinity-business-center.vercel.app",
  },
  {
    title: "Detailing Maniacs — website redesign",
    type: "Business Website",
    year: "2026",
    description:
      "Redesign of detailingmaniacs.ro prepared built with Astro as a fast static site.",
    stack: [
      "Astro",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP",
      "React Router",
      "EmailJS",
    ],
    thumbnail: "from-orange-400 via-rose-500 to-red-600",
    githubUrl: "https://github.com/Codesheriff-p/Detailing-maniacs.git",
    previewUrl: "https://detaiilingmaniacs.vercel.app",
  },
  {
    title: "747 Detailing Club — website",
    type: "Business Website",
    year: "2026",
    description: "Single-page, animated site for 747 Detailing Club",
    stack: ["Html", "Tailwind CSS v4", "GSAP + ScrollTrigger"],
    thumbnail: "from-orange-400 via-rose-500 to-red-600",
    githubUrl: "https://github.com/Codesheriff-p/747-detailing-club.git",
    previewUrl: "https://747-detailing-club.vercel.app/",
  },
];

export const stack: StackItem[] = [
  { name: "React / Next.js", icon: Braces },
  { name: "TypeScript", icon: ShieldCheck },
  { name: "Node.js APIs", icon: Cloud },
  { name: "Databases", icon: Database },
  { name: "Responsive UI", icon: Smartphone },
];

export const stacks: StackItem[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "GSAP", icon: SiGreensock },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Docker", icon: SiDocker },
  { name: "Figma", icon: SiFigma },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Book a call",
    description:
      "A short intro call to understand the goal, timeline, and constraints.",
  },
  {
    step: "02",
    title: "Project brief",
    description:
      "A clear scope, timeline, and cost estimate before any work begins.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Iterative development with regular check-ins and visible progress.",
  },
  {
    step: "04",
    title: "Launch & handoff",
    description:
      "Deployment, documentation, and a clean handoff or ongoing support.",
  },
];

export const experience: Experience[] = [
  {
    role: "Frontend Developer Intern",
    company: "Silicon Delta",
    period: "2024 — Present",
    description:
      "Building and maintaining responsive web components and landing pages with HTML5, CSS3, Tailwind CSS, JavaScript, and React.js.",
    highlights: [
      "Built interactive React components with effective state management, improving UI responsiveness and user experience",
      "Collaborated with senior developers via Git/GitHub, managing branches, pull requests, and code reviews",
      "Strengthened debugging and problem-solving skills through self-testing, documentation, and iterative improvement",
      "Contributed to accessibility improvements, increasing layout consistency and cross-browser compatibility",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with CodeSheriff felt like adding a senior engineer to the team overnight. The build was fast, clean, and easy to hand off to.",
    name: "Cheren Mitu",
    role: "Founder, Early-Stage Startup",
    rating: 5,
  },
  {
    quote:
      "Clear communication from day one. The site shipped ahead of schedule and the code was easy for our team to pick up afterward.",
    name: "Davis Bernedy",
    role: "Product Lead, SaaS Company",
    rating: 5,
  },
];

export const clients: string[] = [
  "Nova Labs",
  "Fieldstack",
  "Brightline",
  "Ledger & Co",
  "Northwind",
];

// export const awards: Award[] = [
//   {
//     title: "Featured Developer Portfolio",
//     description: "Recognized for clean UI and strong project presentation.",
//     year: "2026",
//   },
//   {
//     title: "Client Choice — Web Development",
//     description:
//       "Awarded based on repeat client feedback and delivery quality.",
//     year: "2025",
//   },
//   {
//     title: "Fast Turnaround Recognition",
//     description:
//       "Noted for consistent on-time delivery across freelance projects.",
//     year: "2025",
//   },
// ];
