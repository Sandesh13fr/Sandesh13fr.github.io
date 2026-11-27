"use client";

import { EDUCATION } from "@/lib/config";
import Image from "next/image";

export function EducationList() {
  return (
    <section className="mb-14 md:mb-16" aria-labelledby="education-heading">
      <h2
        id="education-heading"
        className="text-sm font-mono text-muted-foreground mb-5 uppercase tracking-wider"
      >
        Education
      </h2>

      <div className="flex flex-col gap-4">
        {EDUCATION.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3.5">
            <div className="relative h-10 w-10 shrink-0 bg-white rounded-md overflow-hidden img-outline">
              <Image
                src={item.logo}
                alt={item.institution}
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            </div>

            <div>
              <h3 className="font-medium text-foreground text-sm md:text-base">
                {item.institution}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                {item.degree}
              </p>
              <p className="font-mono text-xs text-muted-foreground/80 mt-1 tabular-nums">
                {item.period}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
