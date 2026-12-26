import type { ComponentType } from "react";

export type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  email: string;
  siteUrl: string;
  availability: string;
  timezone: string;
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
}

export interface Service {
  title: string;
  description: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  title: string;
  type: string;
  year: string;
  description: string;
  stack: string[];
  color: string;
  previewUrl: string;
  githubUrl?: string;
}

export interface StackItem {
  name: string;
  icon: IconComponent;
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
