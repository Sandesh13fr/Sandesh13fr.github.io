"use client";

import { EXPERIENCE } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";

export function ExperienceList() {
  return (
    <section className="mb-16" aria-labelledby="experience-heading">
      <div className="mb-8 flex items-center justify-between gap-3">
        <h2
          id="experience-heading"
          className="text-sm font-mono text-muted-foreground uppercase tracking-wider pl-1 md:pl-0"
        >
          Experience
        </h2>
        <Link
          href="/contact"
          className="text-xs font-mono text-primary hover:underline underline-offset-4"
        >
          hire / collaborate -&gt; /contact
        </Link>
      </div>
      <p className="text-xs text-muted-foreground mb-6 pl-1 md:pl-0">
        Related builds:{" "}
        <Link href="/projects/blockfiles" className="text-primary hover:underline">
          BlockFiles
        </Link>
        ,{" "}
        <Link href="/projects/offramp" className="text-primary hover:underline">
          OffRamp
        </Link>
        ,{" "}
        <Link href="/projects/findxvision" className="text-primary hover:underline">
          FindXVision
        </Link>
        .
      </p>

      <div className="flex flex-col gap-6">
        {EXPERIENCE.map((job, i) => (
          <div
            key={i}
            className="group grid grid-cols-1 md:grid-cols-[100px_1fr] gap-y-2 gap-x-4 items-start"
          >
            <div className="text-xs font-mono text-muted-foreground pt-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
              {job.date}
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-medium text-foreground text-sm md:text-base flex flex-wrap items-center gap-x-2">
                <span>{job.role}</span>
                <span className="text-muted-foreground text-xs">at</span>

                <span className="inline-flex items-center gap-2 text-foreground font-semibold">
                  <span className="relative inline-block h-5 w-5 overflow-hidden rounded-sm">
                    <Image
                      src={job.logo}
                      alt={job.company}
                      fill
                      sizes="20px"
                      className="object-contain"
                    />
                  </span>
                  {job.company}
                </span>
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                {job.description}
              </p>
              {job.caseStudyPath && (
                <p className="text-xs">
                  <Link
                    href={job.caseStudyPath}
                    className="text-primary hover:underline underline-offset-4"
                  >
                    {job.caseStudyLabel ?? "See case study"}
                  </Link>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
