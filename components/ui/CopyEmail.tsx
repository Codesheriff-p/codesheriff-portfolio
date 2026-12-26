"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/site";

interface CopyEmailProps {
  label: string;
  className?: string;
}

export function CopyEmail({ label, className = "" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const Icon = copied ? Check : Copy;

  return (
    <button type="button" onClick={copy} className={`button ${className}`}>
      <Icon size={17} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
