"use client";

import ThemeToggle from "@/components/common/ThemeToggle";
import DiscordPresenceDot from "@/components/integrations/DiscordPresenceDot";
import NowPlaying from "@/components/integrations/NowPlaying";
import TimeDisplay from "@/components/ui/TimeDisplay";
import { useDiscordPresence } from "@/hooks/useDiscordPresence";
import { BANNER_IMAGE, SOCIALS } from "@/lib/config";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, FileText, Leaf, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const discordStatus = useDiscordPresence();

  return (
    <section className="relative mb-14 md:mb-16">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-2 mb-6 font-mono text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <TimeDisplay />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
            <Link
              href="/projects"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              /projects
            </Link>
            <Link
              href="/stuffs"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              /stuffs
            </Link>
            <Link
              href="/what"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              /what
            </Link>
            <Link
              href="/bookmarks"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              /bookmarks
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary transition-colors underline decoration-wavy underline-offset-4 lowercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              /contact
            </Link>
          </nav>

          <ThemeToggle className="bg-transparent hover:bg-primary/10 text-muted-foreground hover:text-primary w-8 h-8 rounded-md" />
        </div>
      </header>

      <div className="h-40 md:h-52 w-full relative mb-12 overflow-hidden rounded-xl img-outline select-none pointer-events-none">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-background/15 to-background/90" />
        <Image
          src={BANNER_IMAGE}
          alt="Gurren Lagann banner artwork on Sandesh Dawkhar's portfolio"
          fill
          sizes="(max-width: 768px) 100vw, 704px"
          className="object-cover opacity-90 grayscale-[0.08]"
          priority
        />
      </div>

      <div>
        <div className="relative -mt-24 mb-5 w-max">
          <div
            className="relative h-20 w-20 md:h-24 md:w-24 overflow-hidden shadow-xl ring-4 ring-background bg-background z-10 img-outline"
            style={{ borderRadius: "var(--radius-lg)" }}
          >
            <Image
              src="/avatar/avatar-full.png"
              alt="Portrait of Sandesh Dawkhar"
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2.5 mb-2">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
              Sandesh Dawkhar
            </h1>
            <Leaf
              className="w-5 h-5 text-success fill-success/10 -rotate-12 shrink-0"
              aria-hidden="true"
            />
          </div>

          <div className="text-base md:text-lg text-muted-foreground mb-2.5 flex flex-wrap items-center gap-2">
            <span>building reliable products</span>
            <a
              href="https://github.com/Sandesh13fr"
              target="_blank"
              rel="noopener noreferrer"
              className="wavy-underline font-mono text-sm md:text-base font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              @Sandesh13fr
            </a>
          </div>

          <p className="font-mono text-xs md:text-sm text-muted-foreground mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Mumbai, India</span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <a
              href="mailto:sandeshdawkhar13@gmail.com"
              className="hover:text-foreground underline decoration-border underline-offset-4 transition-colors"
            >
              sandeshdawkhar13@gmail.com
            </a>
          </p>

          <div className="mb-6">
            <NowPlaying />
          </div>

          <p className="text-sm md:text-base text-muted-foreground max-w-[65ch] leading-relaxed mb-7 text-pretty">
            I&apos;m a full-stack and AI engineer based in Mumbai. Most of my
            work sits across developer tools, animal welfare, digital safety,
            responsible AI, Web3, and research, built with TypeScript, Next.js,
            Python, FastAPI, PostgreSQL, asynchronous workers, and LLM
            pipelines.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs md:text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-[background-color,transform,box-shadow] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              <span>Get in touch</span>
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/40 px-3.5 py-2 text-xs md:text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-[border-color,color,background-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <div className="hidden sm:block w-px h-5 bg-border/60 mx-1" aria-hidden="true" />

            {SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <social.icon className="size-4" aria-hidden="true" />
                <span>{social.label}</span>
                <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
