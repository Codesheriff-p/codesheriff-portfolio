import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { githubUsername } from "@/data/site";
import { getContributions, type ContributionDay } from "@/lib/github";

const levels = ["bg-fg/[0.08]", "bg-[#9be9a8]", "bg-[#40c463]", "bg-[#30a14e]", "bg-[#216e39]"];
const WEEKS_ON_MOBILE = 22;

const monthOf = (week: ContributionDay[]) =>
  new Date(`${week[0].date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`;

export async function GitHubActivity() {
  const data = await getContributions(githubUsername);
  if (!data) return null;

  const { weeks } = data;
  const months = weeks.map(monthOf);
  const stats = [
    data.currentStreak >= 3
      ? { value: days(data.currentStreak), label: "Current streak" }
      : { value: days(data.activeDays), label: "Active this year" },
    { value: days(data.longestStreak), label: "Longest streak" },
  ];

  return (
    <section id="github" data-spy className="shell pt-4">
      <div className="card p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <h2 className="flex items-center gap-3 text-2xl tracking-[-0.035em] sm:text-[2rem]">
              <FaGithub aria-hidden="true" />
              My GitHub activity
            </h2>
            <p className="mt-1.5 text-muted">
              {data.total.toLocaleString("en-US")} contributions in the last year
            </p>
          </div>
          <dl className="flex gap-2.5">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse rounded-2xl px-4 py-2.5 text-center ${
                  index === 0 ? "bg-[#1a7f37] text-white" : "bg-well"
                }`}
              >
                <dt className="text-[0.8rem] font-bold">{stat.label}</dt>
                <dd className="text-xl font-extrabold tracking-[-0.03em]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div aria-hidden="true" className="mt-7 flex gap-[3px] lg:gap-1">
          {weeks.map((week, index) => {
            const startsMonth = index > 0 && months[index] !== months[index - 1];
            return (
              <div
                key={week[0].date}
                className={`min-w-0 flex-1 ${
                  index < weeks.length - WEEKS_ON_MOBILE ? "max-sm:hidden" : ""
                }`}
              >
                <div className="relative h-6 text-[0.8rem] font-bold text-muted">
                  {startsMonth && index < weeks.length - 2 && (
                    <span className="absolute left-0 top-0">{months[index]}</span>
                  )}
                </div>
                <div className="grid gap-[3px] lg:gap-1">
                  {week.map((day) => (
                    <span
                      key={day.date}
                      className={`block aspect-square rounded-[28%] ${levels[day.level]}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 py-1 font-extrabold underline-offset-4 hover:underline"
        >
          See my GitHub
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
