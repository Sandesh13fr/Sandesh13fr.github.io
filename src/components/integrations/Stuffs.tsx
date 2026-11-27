"use client";

import { MalData, TraktStats } from "@/app/api/stuffs/api";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import Return from "@/components/ui/Return";
import { BOOKS, SPOTIFY_PLAYLIST, YOUTUBE_PLAYLISTS } from "@/lib/stuffs";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Clock,
  ExternalLink,
  Film,
  LibraryBig,
  Play,
  PlayCircle,
  Tv,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiMyanimelist, SiYoutubemusic, SiYoutube } from "react-icons/si";

interface StuffsGridProps {
  trakt: TraktStats | null;
  mal: MalData | null;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export function StuffsGrid({ trakt, mal }: StuffsGridProps) {
  const formatDaysInt = (mins: number) => {
    if (!mins) return "0 days";
    return `${Math.floor(mins / 60 / 24)} days`;
  };

  const totalTraktDays = trakt
    ? Math.floor((trakt.movies.minutes + trakt.episodes.minutes) / 60 / 24)
    : 0;

  return (
    <Container>
      <div className="mb-10">
        <Return className="mb-6" />
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <h1 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight mb-2">
            stuffs
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-[60ch] text-pretty">
            What I&apos;m watching, reading, and keeping on repeat outside of
            code.
          </p>
        </motion.div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-min"
      >
        {trakt && (
          <motion.div
            variants={item}
            className="md:col-span-2 p-6 md:p-8 rounded-xl bg-card/40 border border-border/60 relative overflow-hidden group"
          >
            <div className="relative z-10 w-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Clapperboard className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-medium leading-none text-foreground">
                    Trakt.tv
                  </h2>
                  <div className="flex items-center gap-2 mt-1.5 font-mono">
                    <Clock
                      className="w-3 h-3 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-primary tabular-nums">
                      {totalTraktDays} days total watched
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 md:gap-12">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Film className="w-4 h-4" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-wider">
                      Movies
                    </span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground tracking-tight tabular-nums">
                    {trakt.movies.watched.toLocaleString()}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground/75 mt-1 tabular-nums">
                    {formatDaysInt(trakt.movies.minutes)}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Tv className="w-4 h-4" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-wider">
                      Shows
                    </span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground tracking-tight tabular-nums">
                    {trakt.shows.watched.toLocaleString()}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground/75 mt-1 tabular-nums">
                    {formatDaysInt(trakt.episodes.minutes)}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute right-[-10%] top-[-10%] h-[120%] w-[40%] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-300 pointer-events-none rotate-12">
              <PlayCircle className="w-full h-full" aria-hidden="true" />
            </div>
          </motion.div>
        )}

        <motion.div variants={item} className="h-full">
          <Link
            href={SPOTIFY_PLAYLIST.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full group"
          >
            <div className="relative h-full overflow-hidden rounded-xl border border-border/60 bg-card/40 p-6 flex flex-col justify-center min-h-[200px]">
              <div className="absolute inset-0 z-0">
                <Image
                  src={SPOTIFY_PLAYLIST.cover}
                  alt=""
                  fill
                  className="object-cover opacity-20 blur-2xl scale-125 transition-transform duration-500 group-hover:scale-150"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center gap-5">
                <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden shadow-xl img-outline group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={SPOTIFY_PLAYLIST.cover}
                    alt={SPOTIFY_PLAYLIST.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <SiYoutubemusic
                      className="w-8 h-8 text-[#FF0000]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="flex-1 min-w-0 py-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] font-semibold text-[#FF0000] uppercase tracking-wider">
                      On repeat
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-xl font-bold text-foreground leading-tight group-hover:text-[#FF0000] transition-colors line-clamp-2">
                    {SPOTIFY_PLAYLIST.name}
                  </h2>

                  <div
                    className="flex items-end gap-1 h-4 mt-3"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          height: ["20%", "100%", "50%", "80%", "20%"],
                        }}
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: i * 0.1,
                          ease: "linear",
                        }}
                        className="w-1.5 bg-foreground/30 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {mal && (
          <motion.div
            variants={item}
            className="p-6 rounded-xl bg-[#2e51a2]/5 border border-[#2e51a2]/20 flex flex-col justify-center h-full min-h-[200px] hover:bg-[#2e51a2]/10 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-[#2e51a2]/10 rounded-lg text-[#2e51a2]">
                <SiMyanimelist className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-medium leading-none text-foreground">
                  MyAnimeList
                </h2>
                <p className="text-xs font-mono text-muted-foreground mt-1">
                  Anime log
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Entries
                </span>
                <span className="text-xl font-bold text-foreground font-mono tabular-nums">
                  {mal.stats.anime.total_entries}
                </span>
              </div>
              <div className="w-full h-px bg-[#2e51a2]/10" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Watch time
                </span>
                <span className="text-xl font-bold text-foreground font-mono tabular-nums">
                  {mal.stats.anime.days_watched.toFixed(0)} days
                </span>
              </div>
              <div className="w-full h-px bg-[#2e51a2]/10" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Mean score
                </span>
                <span className="text-2xl font-bold text-[#2e51a2] font-mono tabular-nums">
                  {mal.stats.anime.mean_score}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div variants={item} className="md:col-span-2 pt-6">
          <div className="flex items-center gap-3 mb-5">
            <LibraryBig className="w-5 h-5 text-primary" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                Bookshelf
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Worth reading at least once
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BOOKS.map((book) => (
              <div
                key={book.name}
                className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-card/30 hover:bg-card/50 transition-colors"
              >
                <book.icon
                  className="w-5 h-5 text-muted-foreground shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-foreground">
                  {book.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={item} className="md:col-span-2 pt-6">
          <div className="flex items-center gap-2.5 mb-6">
            <SiYoutube className="w-5 h-5 text-[#FF0000]" aria-hidden="true" />
            <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Playlists
            </h2>
          </div>

          <div className="space-y-5">
            {YOUTUBE_PLAYLISTS.map((list) => (
              <Link
                key={list.url}
                href={list.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row gap-5 items-start sm:items-center p-2 -ms-2 rounded-xl hover:bg-card/30 transition-colors"
              >
                <div className="relative w-full sm:w-48 aspect-video shrink-0 rounded-lg overflow-hidden bg-muted shadow-sm img-outline">
                  <Image
                    src={list.cover}
                    alt={list.title}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 sm:bg-black/40 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <Play
                        className="w-4 h-4 text-white fill-white ms-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h3 className="text-base md:text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                    {list.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                    {list.description}
                  </p>
                </div>

                <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full border border-transparent group-hover:border-border/60 group-hover:bg-card transition-[background-color,border-color] duration-150 ease-out">
                  <ArrowUpRight
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <Footer />
    </Container>
  );
}
