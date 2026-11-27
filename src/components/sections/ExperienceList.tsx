"use client";

import { EXPERIENCE } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";

export function ExperienceList() {
  return (
    <section className="mb-14 md:mb-16" aria-labelledby="experience-heading">
      <div className="mb-6 flex items-baseline justify-between gap-3">
        <h2
          id="experience-heading"
          className="text-sm font-mono text-muted-foreground uppercase tracking-wider"
        >
          Experience
        </h2>
        <Link
          href="/contact"
          className="text-xs font-mono text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          hire / collaborate -&gt;
        </Link>
      </div>
      <div className="flex flex-col gap-6">
        {EXPERIENCE.map((job, i) => (
          <div
            key={i}
            className="group grid grid-cols-1 md:grid-cols-[120px_minmax(0,1fr)] gap-y-1.5 gap-x-4 items-start"
          >
            <div className="text-xs font-mono text-muted-foreground pt-1 tabular-nums opacity-75 group-hover:opacity-100 transition-opacity duration-150">
              {job.date}
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="font-medium text-foreground text-sm md:text-base flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{job.role}</span>
                <span className="text-muted-foreground text-xs">at</span>

                <span className="inline-flex items-center gap-2 text-foreground font-semibold">
                  {job.logo ? (
                    <span
                      className={`relative inline-block size-5 overflow-hidden img-outline ${
                        job.company === "Stealth startup"
                          ? "rounded-full bg-black"
                          : "rounded-sm bg-white"
                      }`}
                    >
                      <Image
                        src={job.logo}
                        alt=""
                        fill
                        sizes="20px"
                        className={
                          job.company === "Stealth startup"
                            ? "object-cover"
                            : "object-contain"
                        }
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-border/60 bg-card text-[9px] font-mono font-medium text-primary"
                    >
                      {job.company
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </span>
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
                {job.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
