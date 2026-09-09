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
    <>
      <footer className="mt-12 pb-8 pt-8 border-t border-border/40 text-sm text-muted-foreground font-mono">
        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <h2 className="text-foreground font-medium text-base tracking-tight">
              Contact
            </h2>
            <p className="text-muted-foreground/80 max-w-md leading-relaxed">
              Have a project in mind? I&apos;m always open to discussing new
              opportunities, crazy ideas, or just chatting about tech.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
              >
                Contact me via form
              </Link>

              <motion.button
                type="button"
                data-cal-namespace="30min"
                data-cal-link={CAL_LINK}
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                whileTap={{ scale: 0.98 }}
                className="
                  group relative flex items-center overflow-hidden
                  h-12 pl-2 pr-5 w-fit
                  bg-card hover:bg-primary/5 
                  border border-border hover:border-primary/50
                  rounded-lg 
                  transition-all duration-300
                  cursor-pointer
                  shadow-sm
                "
              >
                <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md mr-3">
                  <Image
                    src="/avatar/avatar.png"
                    alt="Sandesh Dawkhar"
                    width={60}
                    height={60}
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-in-out group-hover:opacity-0"
                  />
                  <Image
                    src="/avatar/avatar-fill.png"
                    alt="Sandesh Dawkhar"
                    width={60}
                    height={60}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                  />
                </div>

                <div className="flex items-center">
                  <div className="mr-2 flex items-center gap-1.5 whitespace-nowrap">
                    <Plus className="w-3.5 h-3.5 text-primary" />
                    <div className="h-5 px-1.5 rounded-sm bg-background border border-border flex items-center justify-center">
                      <span className="text-[10px] font-medium text-foreground">
                        You
                      </span>
                    </div>
                  </div>
                  <span className="text-[15px] font-medium text-foreground group-hover:text-primary transition-colors">
                    Schedule a chat
                  </span>
                </div>
              </motion.button>
            </div>

            <Link
              href="https://github.com/Sandesh13fr/Sandesh13fr.github.io"
              target="_blank"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <span>View this portfolio on GitHub</span>
              <SiGithub className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
            </Link>
          </div>

          <div className="flex items-center gap-6 mt-2">
            <a
              href="mailto:sandeshdawkhar13@gmail.com"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>send email</span>
            </a>
            <Link
              href="/resume"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Paperclip className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>view resume</span>
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
