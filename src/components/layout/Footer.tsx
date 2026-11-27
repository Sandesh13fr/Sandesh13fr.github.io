"use client";

import { CAL_LINK } from "@/lib/config";
import { getCalApi } from "@calcom/embed-react";
import { motion } from "framer-motion";
import { Mail, Paperclip, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { SiGithub } from "react-icons/si";

export function Footer() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <footer className="mt-12 pb-8 pt-8 border-t border-border/50 text-sm text-muted-foreground">
      <div className="flex flex-col gap-6">
        <div className="space-y-2">
          <h2 className="text-foreground font-mono text-sm uppercase tracking-wider">
            Contact
          </h2>
          <p className="text-muted-foreground max-w-[60ch] leading-relaxed text-pretty">
            If you&apos;re hiring, need a hand shipping a product, or want to
            talk through an idea, send me a note or grab a slot on my calendar.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              data-cal-namespace="30min"
              data-cal-link={CAL_LINK}
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              whileTap={{ scale: 0.96 }}
              className="
                group relative flex items-center overflow-hidden
                h-11 ps-1.5 pe-4 w-fit
                bg-card hover:bg-primary/5
                border border-border hover:border-primary/50
                rounded-xl
                transition-[background-color,border-color,box-shadow] duration-150 ease-out
                cursor-pointer
                shadow-sm
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
              "
            >
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg me-2.5 img-outline">
                <Image
                  src="/avatar/avatar.png"
                  alt="Sandesh Dawkhar"
                  width={60}
                  height={60}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ease-out group-hover:opacity-0"
                />
                <Image
                  src="/avatar/avatar-fill.png"
                  alt="Sandesh Dawkhar"
                  width={60}
                  height={60}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
                />
              </div>

              <div className="flex items-center">
                <div className="me-2 flex items-center gap-1.5 whitespace-nowrap">
                  <Plus className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <div className="h-5 px-1.5 rounded-sm bg-background border border-border flex items-center justify-center">
                    <span className="font-mono text-[10px] font-medium text-foreground">
                      You
                    </span>
                  </div>
                </div>
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  Schedule a chat
                </span>
              </div>
            </motion.button>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-xl border border-border/70 bg-card/30 px-4 text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-[border-color,color,background-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Send a message
            </Link>
          </div>

          <Link
            href="https://github.com/Sandesh13fr/Sandesh13fr.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-primary transition-colors duration-150"
          >
            <span>Source on GitHub</span>
            <SiGithub
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-105"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1 font-mono text-xs">
          <a
            href="mailto:sandeshdawkhar13@gmail.com"
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>sandeshdawkhar13@gmail.com</span>
          </a>
          <Link
            href="/resume"
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Paperclip
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>resume</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
