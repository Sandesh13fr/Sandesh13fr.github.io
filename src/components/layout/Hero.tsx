"use client";

import ThemeToggle from "@/components/common/ThemeToggle";
import DiscordPresenceDot from "@/components/integrations/DiscordPresenceDot";
import NowPlaying from "@/components/integrations/NowPlaying";
import TimeDisplay from "@/components/ui/TimeDisplay";
import { useDiscordPresence } from "@/hooks/useDiscordPresence";
import { BANNER_IMAGE, DISCORD_LINK, SOCIALS } from "@/lib/config";
import { motion } from "framer-motion";
import { Clock, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiLinkedin } from "react-icons/si";

export function Hero() {
  const discordStatus = useDiscordPresence();

  return (
    <section className="relative mb-10 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 py-2 mb-6 text-xs text-muted-foreground uppercase tracking-wider border-b border-border/40 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <TimeDisplay />
        </div>

        <div className="flex items-center justify-start sm:justify-end gap-4">
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/stuffs"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase"
            >
              /stuffs
            </Link>
            <Link
              href="/what"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase"
            >
              /what
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase"
            >
              /contact
            </Link>
            <Link
              href="/bookmarks"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase"
            >
              /bookmarks
            </Link>
          </nav>

          <ThemeToggle className="bg-transparent hover:bg-primary/10 text-muted-foreground hover:text-primary w-8 h-8 rounded-md transition-colors" />
        </div>
      </div>

      <div className="h-40 md:h-56 w-full relative mb-12 select-none pointer-events-none">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-background/20 to-background" />
        <Image
          src={BANNER_IMAGE}
          alt="Abstract banner artwork on Sandesh Dawkhars portfolio"
          fill
          sizes="(max-width: 768px) 100vw, 704px"
          className="object-fit transition-transform duration-700 hover:scale-105 opacity-90 grayscale-[0.1]"
          priority
        />
      </div>

      <div className="px-1">
        <div className="relative -mt-24 mb-6 w-max">
          <div
            className="relative h-20 w-20 md:h-24 md:w-24 overflow-hidden shadow-2xl ring-4 ring-background bg-background z-10"
            style={{ borderRadius: "var(--radius-lg)" }}
          >
            <Image
              src="/avatar/avatar-full.png"
              alt="Portrait of Sandesh Dawkhar, software engineer"
              fill
              sizes="(max-width: 768px) 80px, 96px"
              className="object-cover"
              priority
            />
          </div>

          <div className="absolute -bottom-1 -right-1 z-20">
            <DiscordPresenceDot
              status={discordStatus}
              className="w-5 h-5 md:w-6 md:h-6 border-[3px] border-background"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Sandesh Dawkhar
            </h1>
            <Leaf className="w-5 h-5 text-success fill-success/10 -rotate-12" />
          </div>

          <div className="text-base md:text-lg text-muted-foreground mb-3 flex flex-wrap items-center gap-2">
            <span>building reliable products</span>
            <a
              href="https://sandesh13fr.me"
              target="_blank"
              rel="noopener noreferrer"
              className="wavy-underline font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              @Sandesh13fr
            </a>
          </div>

          <p className="text-sm text-muted-foreground mb-3">
            Mumbai, India | sandeshdawkhar13@gmail.com
          </p>

          <div className="mb-6 mt-2">
            <NowPlaying />
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mb-8">
            Full-stack engineer with experience building end-to-end web
            applications using <span className="highlight-text">MERN</span> and{" "}
            <span className="highlight-text">FARM</span> stacks. I focus on{" "}
            <span className="highlight-text">scalable backend services</span>,{" "}
            <span className="highlight-text">modern frontend interfaces</span>,{" "}
            <span className="highlight-text">automation workflows</span>, and{" "}
            <span className="highlight-text">practical ML-enabled features</span>.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                className="text-muted-foreground transition-all duration-200 hover:-translate-y-1"
                onMouseEnter={(e) => {
                  const el = e.currentTarget.firstElementChild as HTMLElement;
                  if (el && (social as any).color) {
                    el.style.color = (social as any).color;
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget.firstElementChild as HTMLElement;
                  if (el) el.style.color = "";
                }}
              >
                <social.icon className="w-5 h-5 md:w-6 md:h-6" />
              </a>
            ))}

            <div className="hidden sm:block w-px h-6 bg-border" />

            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors text-xs md:text-sm"
            >
              <SiLinkedin className="w-5 h-5 text-primary/80 group-hover:text-primary transition-colors" />
              <span>View LinkedIn</span>
              <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary">
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
