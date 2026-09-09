"use client";

import { PROJECTS } from "@/lib/config";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ProjectList() {
  return (
    <section className="mb-16" aria-labelledby="projects-heading">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2
          id="projects-heading"
          className="text-sm font-mono text-muted-foreground uppercase tracking-wider pl-1 md:pl-0"
        >
          Projects
        </h2>
        <Link
          href="/contact"
          className="text-xs font-mono text-primary hover:underline underline-offset-4"
        >
          discuss a project -&gt; /contact
        </Link>
      </div>

      <div className="flex flex-col gap-1">
        {PROJECTS.map((project, index) => {
          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="
                group relative flex items-start md:items-center gap-4 py-4 px-3 -mx-3
                rounded-lg
                transition-all duration-300 ease-out
                hover:bg-primary/5 border border-transparent hover:border-primary/10
              "
            >
              {project.detailPath && (
                <Link
                  href={project.detailPath}
                  className="absolute inset-0 z-0 rounded-lg"
                  aria-label={`Read the ${project.name} case study`}
                />
              )}

              <div className="relative shrink-0 w-10 h-10 md:w-11 md:h-11 mt-1 md:mt-0 pointer-events-none">
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? `${project.name} project cover`}
                  fill
                  sizes="44px"
                  className="object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-out drop-shadow-sm"
                />
              </div>

              <div className="flex flex-col grow min-w-0 pr-1">
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-1">
                  {project.detailPath ? (
                    <>
                      <Link
                        href={project.detailPath}
                        className="relative z-10 font-medium text-[17px] text-foreground tracking-tight hover:text-primary transition-colors"
                      >
                        <h3>{project.name}</h3>
                      </Link>
                      <Link
                        href={project.detailPath}
                        className="relative z-10 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                      >
                        details
                      </Link>
                    </>
                  ) : (
                    <h3 className="font-medium text-[17px] text-foreground tracking-tight">
                      {project.name}
                    </h3>
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed md:line-clamp-1 group-hover:text-foreground/80 transition-colors pointer-events-none">
                  {project.tagline}
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2">
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center justify-center 
                    w-6 h-6 rounded-full 
                    bg-background text-muted-foreground
                    border border-border/60
                    hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:border-primary
                    transition-all duration-300 ease-out
                    shadow-sm
                  "
                  title="View live project"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                {project.repo && (
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center justify-center 
                      w-6 h-6 rounded-full 
                      bg-background text-muted-foreground
                      border border-border/60
                      hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:border-primary
                      transition-all duration-300 ease-out
                      shadow-sm
                    "
                    title="View source code"
                  >
                    <Github className="w-3.5 h-3.5 fill-current" />
                  </Link>
                )}
              </div>

              <div className="shrink-0 mt-2 md:mt-0 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ease-out pointer-events-none">
                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
