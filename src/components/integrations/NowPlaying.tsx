"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Disc3, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SiSpotify } from "react-icons/si";

interface SpotifyData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export default function NowPlaying() {
  const [data, setData] = useState<SpotifyData | null>(null);

  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch("/api/spotify/now-playing");
        if (!res.ok) throw new Error("API response not OK");
        const json = await res.json();
        setData(json);
      } catch {
        setData({ isPlaying: false });
      }
    };
    fetchNowPlaying();
    const interval = setInterval(fetchNowPlaying, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={data ? (data.isPlaying ? "playing" : "not-playing") : "loading"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="flex items-center gap-2.5 text-xs md:text-sm"
        >
          {!data ? (
            <div className="flex items-center gap-2 text-muted-foreground font-mono">
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              <span aria-live="polite">Checking Spotify...</span>
            </div>
          ) : data.isPlaying ? (
            <div className="flex items-center gap-2.5 text-muted-foreground">
              {data.albumImageUrl && (
                <Image
                  src={data.albumImageUrl}
                  alt={data.title || "Album art"}
                  width={26}
                  height={26}
                  className="w-6 h-6 rounded-md shadow-sm img-outline"
                  unoptimized
                />
              )}

              <SiSpotify
                className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-baseline gap-x-1.5 min-w-0">
                <span className="text-foreground font-medium">Listening to</span>
                <a
                  href={data.songUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wavy-underline group cursor-pointer"
                  title={`Play ${data.title} on Spotify`}
                >
                  <span className="text-foreground font-semibold truncate max-w-[180px] sm:max-w-xs group-hover:text-primary transition-colors">
                    {data.title}
                  </span>
                </a>
                <span className="text-muted-foreground">by</span>
                <span className="text-muted-foreground truncate max-w-[140px] sm:max-w-xs">
                  {data.artist}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs">
              <Disc3 className="w-3.5 h-3.5 text-muted-foreground/70 shrink-0" aria-hidden="true" />
              <span>Spotify is quiet right now</span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
