import {
  CarFront,
  HeartPulse,
  Infinity as InfinityIcon,
  Mail,
  SprayCan,
  Vote,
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
  NavItem,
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
  summary:
    "CodeSheriff is a software developer building responsive interfaces and fast, reliable websites for businesses and product teams.",
  email: "princeamaeze04@gmail.com",
  siteUrl: "https://codesheriff.vercel.app",
  availability: "Available for freelance and remote work",
};

export const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

export const metrics: Metric[] = [
  { value: "3+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "98%", label: "Client satisfaction" },
  { value: "24h", label: "Avg. response time" },
];

export const githubUsername = "Codesheriff-p";

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: `https://github.com/${githubUsername}`,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/codesheriff",
    icon: FaLinkedin,
    color: "#0a77d5",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    color: "#ea4335",
  },
];

export const services: Service[] = [
  {
    title: "Frontend Engineering",
    description:
      "Accessible, responsive interfaces with strong component structure, motion, and performance-aware implementation.",
    highlights: [
      "Design system & component architecture",
      "Motion and interaction detailing",
      "Performance and Core Web Vitals",
      "Cross-browser and device QA",
    ],
  },
  {
    title: "Web Optimization",
    description:
      "Portfolio, landing page, and app improvements that make products feel faster, clearer, and more trustworthy.",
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
    slug: "vitals",
    icon: HeartPulse,
    color: "#0e9f6e",
    title: "Vitals",
    year: "2026",
    description:
      "Patients, appointments, pharmacy, lab and billing on one shared record. Every account is scoped to its role, so each person opens only the screens their job needs.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
    ],
    previewUrl: "https://vitalshms.vercel.app/",
    githubUrl: "https://github.com/Codesheriff-p/Vitals",
  },
  {
    slug: "infinity-business-center",
    icon: InfinityIcon,
    color: "#d3104a",
    title: "Infinity Business Center",
    year: "2026",
    description:
      "A redesign of infinitybiz.ro, a project and risk management consultancy. Built as a fast static site in Romanian and English.",
    stack: ["Astro", "TypeScript"],
    previewUrl: "https://infinity-business-center.vercel.app",
  },
  {
    slug: "747-detailing-club",
    icon: CarFront,
    color: "#ffb000",
    iconColor: "#000000",
    title: "747 Detailing Club",
    year: "2026",
    description:
      "A single-page animated site for a premium car detailing studio in Bucharest, with scroll-driven motion throughout.",
    stack: ["HTML", "CSS", "GSAP", "ScrollTrigger"],
    previewUrl: "https://747-detailing-club.vercel.app/",
  },
  {
    slug: "detailing-maniacs",
    icon: SprayCan,
    color: "#e30613",
    title: "Detailing Maniacs",
    year: "2026",
    description:
      "A redesign of detailingmaniacs.ro covering services, prices and packages, with every page address kept the same as the original site.",
    stack: ["Astro", "TypeScript"],
    previewUrl: "https://detaiilingmaniacs.vercel.app",
    githubUrl: "https://github.com/Codesheriff-p/Detailing-maniacs",
  },
  {
    slug: "votewave",
    icon: Vote,
    color: "#2563eb",
    title: "VoteWave",
    year: "2025",
    description:
      "Online school elections with candidate management, one vote per student and live results.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "UploadThing", "jose"],
    previewUrl: "https://votewave-one.vercel.app",
    githubUrl: "https://github.com/Codesheriff-p/votewave",
  },
];

export const stacks: StackItem[] = [
  { name: "React", icon: SiReact, color: "#149eca" },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", icon: SiJavascript, color: "#e5c700" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "GSAP", icon: SiGreensock, color: "#0bb53d" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Git", icon: SiGit, color: "#f03c2e" },
  { name: "GitHub", icon: SiGithub },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Figma", icon: SiFigma, color: "#f24e1e" },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Book a call",
    description:
      "A short intro call to understand the goal, timeline, and constraints.",
  },
  {
    title: "Project brief",
    description:
      "A clear scope, timeline, and cost estimate before any work begins.",
  },
  {
    title: "Build",
    description:
      "Iterative development with regular check-ins and visible progress.",
  },
  {
    title: "Launch & handoff",
    description:
      "Deployment, documentation, and a clean handoff or ongoing support.",
  },
];

export const experience: Experience[] = [
  {
    role: "Frontend Developer Intern",
    company: "Silicon Delta",
    period: "2024 to present",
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
    role: "Founder of Cheren's Interior Design",
  },
  {
    quote:
      "Clear communication from day one. The site shipped ahead of schedule and the code was easy for our team to pick up afterward.",
    name: "Davis Bernedy",
    role: "Product Lead, SaaS Company",
  },
];

export const awards: Award[] = [
  {
    title: "Featured Developer Portfolio",
    description: "Recognized for clean UI and strong project presentation.",
    year: "2026",
  },
  {
    title: "Client Choice, Web Development",
    description:
      "Awarded based on repeat client feedback and delivery quality.",
    year: "2025",
  },
  {
    title: "Fast Turnaround Recognition",
    description:
      "Noted for consistent on-time delivery across freelance projects.",
    year: "2025",
  },
];
