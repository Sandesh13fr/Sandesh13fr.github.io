"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaGamepad } from "react-icons/fa";

export interface Activity {
  isActive: boolean;
  activityType?: "PLAYING";
  data?: {
    name: string;
    details: string;
    state: string;
    largeImage: string | null;
    smallImage: string | null;
    startTimestamp: number | null;
    workspace?: string | null;
  };
}

interface ActivitySectionProps {
  initialActivity?: Activity;
}

const formatElapsedTime = (start: number): string => {
  const totalSeconds = Math.floor((Date.now() - start) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${minutes}:${ss}`;
};

export function ActivitySection({ initialActivity }: ActivitySectionProps) {
  const [activity, setActivity] = useState<Activity | null>(
    initialActivity ?? null
  );
  const [elapsedTime, setElapsedTime] = useState("0:00");

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await fetch("/api/discord/current-activity", {
          cache: "no-store",
        });
        if (res.ok) {
          const json = await res.json();
          setActivity(json);
        }
      } catch (error) {
        console.error("failed to update activity:", error);
      }
    };

    fetchActivity();
    const interval = setInterval(fetchActivity, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!activity?.data?.startTimestamp) return;

    const start = activity.data.startTimestamp;
    const update = () => setElapsedTime(formatElapsedTime(start));
    update();

    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [activity?.data?.startTimestamp]);

  if (!activity || !activity.isActive || !activity.data) {
    return (
      <section className="mb-14 md:mb-16" aria-labelledby="activity-heading">
        <h2
          id="activity-heading"
          className="text-sm font-mono text-muted-foreground mb-2 uppercase tracking-wider"
        >
          Activity
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground">
          No live editor or game session right now.
        </p>
      </section>
    );
  }

  const data = activity.data;

  return (
    <section className="mb-14 md:mb-16" aria-labelledby="activity-heading">
      <h2
        id="activity-heading"
        className="text-sm font-mono text-muted-foreground mb-3 uppercase tracking-wider"
      >
        Activity
      </h2>

      <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-muted-foreground">
        {data.largeImage && (
          <div className="relative h-9 w-9 md:h-10 md:w-10 overflow-hidden rounded-lg img-outline shrink-0">
            <Image
              src={data.largeImage}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
              unoptimized
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono uppercase tracking-wider text-[10px] text-muted-foreground">
              {activity.activityType === "PLAYING" ? "playing" : "active"}
            </span>
            {data.startTimestamp && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-emerald-500">
                <FaGamepad className="h-3 w-3" aria-hidden="true" />
                {elapsedTime}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
            <span className="font-semibold text-foreground truncate max-w-[160px] md:max-w-xs">
              {data.name}
            </span>
            {data.details && (
              <span className="text-muted-foreground truncate max-w-[220px] md:max-w-sm">
                · {data.details}
              </span>
            )}
            {data.state && !data.details && (
              <span className="text-muted-foreground truncate max-w-[220px] md:max-w-sm">
                · {data.state}
              </span>
            )}
          </div>

          {data.workspace && (
            <div className="mt-1">
              <span className="font-mono text-[11px] text-muted-foreground/80">
                workspace: {data.workspace}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
