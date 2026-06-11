import {
  Braces,
  Cloud,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Rocket,
  ShieldCheck,
  Smartphone,
  Workflow
} from "lucide-react";

export const profile = {
  name: "CodeSheriff",
  role: "Software Developer",
  headline: "I build clean, scalable web experiences for ambitious products.",
  summary:
    "A product-minded developer focused on responsive interfaces, reliable backend workflows, and polished user experiences. This refreshed portfolio keeps the CodeSheriff brand while giving the site a sharper, more professional presentation.",
  location: "Available for remote work",
  email: "hello@codesheriff.dev",
  currentPortfolio: "https://codesheriff.vercel.app",
  availability: "Open to freelance projects and product teams"
};

export const navItems = ["Work", "Services", "Stack", "Contact"];

export const metrics = [
  { value: "3+", label: "Years building" },
  { value: "20+", label: "Projects shipped" },
  { value: "100%", label: "Client-focused delivery" }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/codesheriff", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/codesheriff", icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail }
];

export const services = [
  {
    title: "Frontend Engineering",
    description:
      "Accessible, responsive interfaces with strong component structure, motion, and performance-aware implementation.",
    icon: Code2
  },
  {
    title: "Full-Stack Products",
    description:
      "Practical product builds with APIs, dashboards, authentication, data flows, and deployable architecture.",
    icon: Workflow
  },
  {
    title: "Web Optimization",
    description:
      "Portfolio, landing page, and app improvements that make products feel faster, clearer, and more trustworthy.",
    icon: Rocket
  }
];

export const projects = [
  {
    title: "Professional Portfolio Refresh",
    type: "Brand and Web Experience",
    description:
      "A high-end rebuild of the CodeSheriff portfolio with animated storytelling, crisp case-study cards, and a direct contact path.",
    stack: ["Next.js", "Framer Motion", "Responsive UI"],
    accent: "teal"
  },
  {
    title: "Product Dashboard Systems",
    type: "SaaS Interface",
    description:
      "Reusable admin and analytics screens designed for dense data, clear workflows, and everyday operational use.",
    stack: ["React", "TypeScript", "APIs"],
    accent: "amber"
  },
  {
    title: "Business Web Platforms",
    type: "Client Websites",
    description:
      "Fast, polished websites for founders and teams that need clear positioning, conversion paths, and maintainable code.",
    stack: ["Next.js", "CMS-ready", "SEO"],
    accent: "rose"
  }
];

export const stack = [
  { name: "React / Next.js", icon: Braces },
  { name: "TypeScript", icon: ShieldCheck },
  { name: "Node.js APIs", icon: Cloud },
  { name: "Databases", icon: Database },
  { name: "Responsive UI", icon: Smartphone }
];
