"use client";

import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface SlideToVibeButtonProps {
  onUnlock: () => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function SlideToVibeButton({
  onUnlock,
  disabled = false,
  label = "slide to vibe",
  className,
}: SlideToVibeButtonProps) {
  const [isDragging, setIsDragging] = useState(false);
  const x = useMotionValue(0);

  const trackHeight = 64;
  const padding = 4;
  const handleSize = trackHeight - padding * 2;
  const trackWidth = 260;

  const maxDrag = trackWidth - handleSize - padding * 2;

  const textOpacity = useTransform(x, [0, maxDrag * 0.5], [1, 0]);
  const textX = useTransform(x, [0, maxDrag], [0, 20]);
  const arrowOpacity = useTransform(x, [0, 20], [1, 0]);

  function handleDragEnd() {
    setIsDragging(false);
    if (x.get() >= maxDrag - 10) {
      onUnlock();
    } else {
      animate(x, 0, { type: "spring", bounce: 0, duration: 0.35 });
    }
  }

  return (
    <div
      className={cn(
        "relative select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      style={{ width: trackWidth, height: trackHeight }}
    >
      <div className="absolute inset-0 rounded-full bg-card/50 border border-primary/20 shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)] backdrop-blur-md" />

      <motion.div
        style={{ opacity: textOpacity, x: textX }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        <div className="flex items-center gap-1 ps-10 mt-0.5">
          <span className="font-mono text-xs font-medium text-primary/90 tracking-widest uppercase">
            {label}
          </span>
          <motion.div style={{ opacity: arrowOpacity }}>
            <ChevronRight
              className="w-4 h-4 text-primary animate-pulse"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        drag={disabled ? false : "x"}
        dragConstraints={{ left: 0, right: maxDrag }}
        dragElastic={0.05}
        dragMomentum={false}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        onKeyDown={(e) => {
          if (!disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onUnlock();
          }
        }}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        style={{
          x,
          width: handleSize,
          height: handleSize,
          top: padding,
          left: padding,
        }}
        whileTap={{ scale: 0.96 }}
        className="absolute z-10 flex items-center justify-center cursor-grab active:cursor-grabbing rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative w-full h-full drop-shadow-[0_2px_10px_rgba(59,130,246,0.35)] filter hover:brightness-110 transition-[filter] duration-150 ease-out">
          <Image
            src="/avatar/avatar.png"
            alt=""
            fill
            className="object-contain p-0.5"
            draggable={false}
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}
