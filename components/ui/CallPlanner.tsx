"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/site";

const durations = [15, 30, 45];

function nextWeekdays(count: number): Date[] {
  const days: Date[] = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() !== 0 && cursor.getDay() !== 6) days.push(new Date(cursor));
  }
  return days;
}

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", options);

export function CallPlanner() {
  const [days, setDays] = useState<Date[]>([]);
  const [selected, setSelected] = useState(0);
  const [duration, setDuration] = useState(durations[0]);

  useEffect(() => setDays(nextWeekdays(10)), []);

  const day = days[selected];
  const label = day ? format(day, { weekday: "short", month: "short", day: "numeric" }) : "";
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Intro call${label ? ` on ${label}` : ""}`
  )}&body=${encodeURIComponent(
    `Hi ${profile.name},\n\nI'd like a ${duration} minute call${
      label ? ` on ${label}` : ""
    }.\n\nTimes that suit me (with time zone):\nWhat I'm building:\n`
  )}`;

  return (
    <div className="card p-6 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-[1.6rem] tracking-[-0.04em]">Intro call</h3>
          <p className="text-muted">Pick a day and send me the request by email.</p>
        </div>
        <div role="group" aria-label="Call length" className="flex rounded-2xl bg-well p-1">
          {durations.map((minutes) => (
            <button
              key={minutes}
              type="button"
              aria-pressed={duration === minutes}
              onClick={() => setDuration(minutes)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-[0.95rem] font-bold ${
                duration === minutes ? "bg-fg text-on-fg" : ""
              }`}
            >
              {minutes} min
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Day" className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
        {Array.from({ length: 10 }, (_, index) => {
          const date = days[index];
          const isSelected = Boolean(date) && index === selected;
          return (
            <button
              key={index}
              type="button"
              disabled={!date}
              aria-pressed={isSelected}
              onClick={() => setSelected(index)}
              className={`flex h-[4.5rem] cursor-pointer flex-col items-center justify-center rounded-2xl transition-colors sm:h-20 ${
                isSelected ? "bg-fg text-on-fg" : "bg-well hover:bg-fg/15"
              }`}
            >
              {date && (
                <>
                  <span className="text-sm font-bold">{format(date, { weekday: "short" })}</span>
                  <span className="text-xl font-extrabold">{date.getDate()}</span>
                </>
              )}
            </button>
          );
        })}
      </div>

      <a href={href} className="button mt-6 w-full bg-fg py-4 text-on-fg">
        {label ? `Request a call on ${label}` : "Request a call"}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
