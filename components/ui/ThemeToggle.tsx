"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" className={className}>
      <Moon className="h-1/2 w-1/2 [[data-theme=dark]_&]:hidden" />
      <Sun className="hidden h-1/2 w-1/2 [[data-theme=dark]_&]:block" />
    </button>
  );
}
