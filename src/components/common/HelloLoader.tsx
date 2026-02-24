"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Loader2 } from "lucide-react";

export function HelloLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background cursor-wait"
      aria-hidden="true"
    >
      <div className="flex items-center gap-4 md:gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-16 h-16 md:w-20 md:h-20 shrink-0"
        >
          <Image
            src="/avatar/avatar.png"
            alt="Loading avatar icon"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        <div className="inline-flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm font-medium">Loading</span>
        </div>
      </div>
    </div>
  );
}
