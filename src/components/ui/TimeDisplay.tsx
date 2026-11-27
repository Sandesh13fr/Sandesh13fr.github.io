"use client";

import { useEffect, useState } from "react";

const indiaTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function TimeDisplay() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(indiaTimeFormatter.format(new Date()));
    };

    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return <span className="opacity-0">00:00:00 AM</span>;

  return (
    <span className="inline-flex items-center gap-2">
      <span className="tracking-[0.25em] font-semibold tabular-nums">
        {time}
      </span>
      <span className="text-[12px] text-muted-foreground tracking-normal">
        // IST
      </span>
    </span>
  );
}
