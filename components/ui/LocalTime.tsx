"use client";

import { useLocalClock } from "@/hooks/useLocalClock";
import { profile } from "@/data/site";

export function LocalTime() {
  const time = useLocalClock(profile.timezone);
  return time ? <span> It&rsquo;s {time} where I am.</span> : null;
}
