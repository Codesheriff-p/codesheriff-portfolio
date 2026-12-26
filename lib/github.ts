export interface ContributionDay {
  date: string;
  level: number;
}

export interface Contributions {
  total: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  weeks: ContributionDay[][];
}

const DAY_PATTERN = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g;

export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;

    const html = await response.text();
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
    const days = Array.from(html.matchAll(DAY_PATTERN), ([, date, level]) => ({
      date,
      level: Number(level),
    })).sort((a, b) => a.date.localeCompare(b.date));
    if (!total || !days.length) return null;

    let run = 0;
    let longestStreak = 0;
    for (const day of days) {
      run = day.level > 0 ? run + 1 : 0;
      longestStreak = Math.max(longestStreak, run);
    }

    const settled = days[days.length - 1].level > 0 ? days : days.slice(0, -1);
    let currentStreak = 0;
    while (settled[settled.length - 1 - currentStreak]?.level > 0) currentStreak++;

    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

    return {
      total: Number(total[1].replace(/,/g, "")),
      activeDays: days.filter((day) => day.level > 0).length,
      currentStreak,
      longestStreak,
      weeks,
    };
  } catch {
    return null;
  }
}
