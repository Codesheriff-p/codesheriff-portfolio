import type { ComponentType } from "react";

export type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

export interface Profile {
  name: string;
  role: string;
  summary: string;
  email: string;
  siteUrl: string;
  availability: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
  color?: string;
}

export interface Service {
  title: string;
  description: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  icon: IconComponent;
  color: string;
  iconColor?: string;
  title: string;
  year: string;
  description: string;
  stack: string[];
  previewUrl: string;
  githubUrl?: string;
}

export interface StackItem {
  name: string;
  icon: IconComponent;
  color?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface Award {
  title: string;
  description: string;
  year: string;
}
