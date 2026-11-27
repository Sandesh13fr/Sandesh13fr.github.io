"use client";

import { CustomScrollArea } from "@/components/common/CustomScrollArea";
import { ArrowUpRight, Loader2 } from "lucide-react";
import useSWR from "swr";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok || data?.error) {
    throw new Error(data?.error || "Failed to fetch");
  }
  return data;
};

interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}
interface Week {
  contributionDays: ContributionDay[];
}
interface Calendar {
  totalContributions: number;
  weeks: Week[];
}

interface ActivityData {
  isActive: boolean;
  activityType?: "PLAYING";
  data?: {
    name: string;
    details: string;
    state: string;
    startTimestamp: number | null;
    workspace?: string | null;
  };
}

const formatElapsedTime = (start: number): string => {
  const totalSeconds = Math.floor((Date.now() - start) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const mm = String(minutes).padStart(2, "0");
  if (hours > 0) return `${hours}h ${mm}m`;
  return `${minutes}m`;
};

export function GithubActivityCard() {
  const {
    data: calendar,
    error,
    isLoading,
  } = useSWR<Calendar>("/api/github/contributions", fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });
  const { data: activity } = useSWR<ActivityData>(
    "/api/discord/current-activity",
    async (url: string) => {
      const r = await fetch(url);
      if (!r.ok) return { isActive: false };
      return r.json();
    },
    { refreshInterval: 30000 }
  );

  const hasActivity = Boolean(activity?.isActive && activity?.data);
  const elapsed =
    hasActivity && activity?.data?.startTimestamp
      ? formatElapsedTime(activity.data.startTimestamp)
      : null;

  if (isLoading) {
    return (
      <section
        className="mb-14 md:mb-16 w-full"
        aria-labelledby="github-activity-heading"
      >
        <h2
          id="github-activity-heading"
          className="text-sm font-mono text-muted-foreground mb-3 uppercase tracking-wider"
        >
          GitHub activity
        </h2>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2
            className="w-3.5 h-3.5 animate-spin text-muted-foreground/60"
            aria-hidden="true"
          />
          <span aria-live="polite">Loading contribution graph...</span>
        </div>
      </section>
    );
  }

  if (error || !calendar || !calendar.weeks) {
    return (
      <section
        className="mb-14 md:mb-16 w-full"
        aria-labelledby="github-activity-heading"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2
            id="github-activity-heading"
            className="text-sm font-mono text-muted-foreground uppercase tracking-wider"
          >
            GitHub activity
          </h2>
          <a
            href="https://github.com/Sandesh13fr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <span>@Sandesh13fr on GitHub</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Contribution calendar is temporarily unavailable here. You can check
          my recent commits and repositories directly on{" "}
          <a
            href="https://github.com/Sandesh13fr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 hover:text-primary transition-colors"
          >
            github.com/Sandesh13fr
          </a>
          .
        </p>
      </section>
    );
  }

  const days: ContributionDay[] = calendar.weeks.flatMap(
    (w) => w.contributionDays
  );
  const max = Math.max(1, ...days.map((d) => d.contributionCount || 0));

  const getIntensityClass = (count: number) => {
    if (count === 0) return "bg-muted/35 dark:bg-muted/30";
    const ratio = count / max;
    if (ratio < 0.25) return "bg-emerald-800/80 dark:bg-emerald-900";
    if (ratio < 0.5) return "bg-emerald-600/85 dark:bg-emerald-700";
    if (ratio < 0.75) return "bg-emerald-500";
    return "bg-emerald-400";
  };

  return (
    <section
      className="mb-14 md:mb-16 w-full"
      aria-labelledby="github-activity-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2
          id="github-activity-heading"
          className="text-sm font-mono text-muted-foreground uppercase tracking-wider"
        >
          GitHub activity
        </h2>
        <a
          href="https://github.com/Sandesh13fr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <span>@Sandesh13fr</span>
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2 mb-3 text-xs md:text-sm">
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground tabular-nums">
            {calendar.totalContributions.toLocaleString()}
          </span>{" "}
          contributions in the last year
        </p>

        <div className="text-muted-foreground sm:text-end">
          {hasActivity && activity?.data ? (
            <p>
              Coding in{" "}
              <span className="font-semibold text-foreground">
                {activity.data.name}
              </span>
              {elapsed && (
                <span className="tabular-nums"> · {elapsed}</span>
              )}
            </p>
          ) : (
            <p className="opacity-70">Currently away from the editor</p>
          )}
        </div>
      </div>

      <div className="space-y-2.5 text-xs">
        <CustomScrollArea showFadeEdges>
          <div className="flex gap-[3px] pb-1">
            {calendar.weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.contributionDays.map((day) => (
                  <div
                    key={day.date}
                    className={`h-2.5 w-2.5 md:h-3 md:w-3 rounded-[2px] transition-opacity duration-150 ${getIntensityClass(
                      day.contributionCount
                    )}`}
                    title={`${day.date}: ${day.contributionCount} ${
                      day.contributionCount === 1
                        ? "contribution"
                        : "contributions"
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </CustomScrollArea>

        <div className="flex items-center justify-end gap-2 text-[11px] font-mono text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2.5 w-2.5 rounded-[2px] ${
                  i === 0
                    ? "bg-muted/35 dark:bg-muted/30"
                    : i === 1
                    ? "bg-emerald-800/80 dark:bg-emerald-900"
                    : i === 2
                    ? "bg-emerald-600/85 dark:bg-emerald-700"
                    : "bg-emerald-500"
                }`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
