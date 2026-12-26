import { Mail } from "lucide-react";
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
  headline: "I build clean, scalable web experiences for ambitious products.",
  summary:
    "CodeSheriff is a software developer building responsive interfaces, reliable backends and fast websites for businesses and product teams.",
  email: "princeamaeze04@gmail.com",
  siteUrl: "https://codesheriff.vercel.app",
  availability: "Available for freelance and remote work",
  timezone: "Africa/Lagos",
};

export const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export const metrics: Metric[] = [
  { value: "3+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "98%", label: "Client satisfaction" },
  { value: "24h", label: "Avg. response time" },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Codesheriff-p", icon: FaGithub },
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
    title: "Vitals",
    type: "Hospital management system",
    year: "2026",
    description:
      "Patients, appointments, pharmacy, lab and billing on one shared record. Every account is scoped to its role, so each person opens only the screens their job needs.",
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS"],
    color: "#1c6b50",
    previewUrl: "https://vitalshms.vercel.app/",
    githubUrl: "https://github.com/Codesheriff-p/Vitals",
  },
  {
    slug: "infinity-business-center",
    title: "Infinity Business Center",
    type: "Business website redesign",
    year: "2026",
    description:
      "A redesign of infinitybiz.ro, a project and risk management consultancy. Built as a fast static site in Romanian and English.",
    stack: ["Astro", "TypeScript"],
    color: "#a80f3a",
    previewUrl: "https://infinity-business-center.vercel.app",
  },
  {
    slug: "747-detailing-club",
    title: "747 Detailing Club",
    type: "Business website",
    year: "2026",
    description:
      "A single-page animated site for a premium car detailing studio in Bucharest, with scroll-driven motion throughout.",
    stack: ["HTML", "CSS", "GSAP", "ScrollTrigger"],
    color: "#f0a90c",
    previewUrl: "https://747-detailing-club.vercel.app/",
  },
  {
    slug: "detailing-maniacs",
    title: "Detailing Maniacs",
    type: "Business website redesign",
    year: "2026",
    description:
      "A redesign of detailingmaniacs.ro covering services, prices and packages, with every page address kept the same as the original site.",
    stack: ["Astro", "TypeScript"],
    color: "#c5141b",
    previewUrl: "https://detaiilingmaniacs.vercel.app",
    githubUrl: "https://github.com/Codesheriff-p/Detailing-maniacs",
  },
  {
    slug: "votewave",
    title: "VoteWave",
    type: "Student voting platform",
    year: "2025",
    description:
      "Online school elections with candidate management, one vote per student and live results.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "UploadThing", "jose"],
    color: "#0b7f6b",
    previewUrl: "https://votewave-one.vercel.app",
    githubUrl: "https://github.com/Codesheriff-p/votewave",
  },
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
