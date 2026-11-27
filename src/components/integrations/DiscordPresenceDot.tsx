"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { IoMdMoon } from "react-icons/io";

export type DiscordPresence = "online" | "idle" | "dnd" | "offline";

interface StatusConfig {
  color: string;
  label: string;
}

const STATUS_MAP: Record<string, StatusConfig> = {
  online: {
    color: "bg-emerald-500",
    label: "Online",
  },
  idle: {
    color: "text-amber-400",
    label: "Idle",
  },
  dnd: {
    color: "bg-red-500",
    label: "In focus mode",
  },
  offline: {
    color: "bg-zinc-400 dark:bg-zinc-600",
    label: "Offline",
  },
};

interface DiscordPresenceDotProps {
  status: string | null;
  className?: string;
}

export default function DiscordPresenceDot({
  status,
  className,
}: DiscordPresenceDotProps) {
  const [isHovered, setIsHovered] = useState(false);

  const safeStatus = (status || "offline") as DiscordPresence;
  const config = STATUS_MAP[safeStatus] || STATUS_MAP.offline;
  const isIdle = safeStatus === "idle";

  return (
    <div
      className="relative flex items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute -top-9 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap origin-bottom"
          >
            <div className="bg-popover text-popover-foreground border border-border text-[11px] font-mono font-medium px-2.5 py-1 rounded-md shadow-md">
              {config.label}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isIdle ? (
        <motion.div
          key="idle"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          className={cn(
            "relative z-20 flex items-center justify-center -rotate-[15deg] bg-background rounded-full",
            config.color,
            className
          )}
          aria-label={`Discord status: ${config.label}`}
        >
          <IoMdMoon className="w-[85%] h-[85%]" aria-hidden="true" />
        </motion.div>
      ) : (
        <motion.div
          key={safeStatus}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          className={cn(
            "rounded-full border-background shadow-sm",
            config.color,
            className
          )}
          aria-label={`Discord status: ${config.label}`}
        />
      )}
    </div>
  );
}
