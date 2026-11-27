import { PROJECT_STACK_ADDITIONS, STACK } from "@/lib/config";
import type { IconType } from "react-icons";

type TechItem = { name: string; icon?: IconType; color: string };

function TechBadges({ items }: { items: readonly TechItem[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tech) => {
        const Icon = tech.icon;
        const isMonochrome = tech.color === "currentColor";
        return (
          <li
            key={tech.name}
            className="inline-flex items-center gap-2 rounded-md border border-border/60 bg-card/50 px-3 py-1.5 text-xs text-foreground/85 md:text-sm whitespace-nowrap"
          >
            {Icon ? (
              <Icon
                aria-hidden="true"
                className={`size-4 shrink-0 ${
                  isMonochrome ? "text-foreground" : ""
                }`}
                style={isMonochrome ? undefined : { color: tech.color }}
              />
            ) : (
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full shrink-0"
                style={{
                  backgroundColor: isMonochrome
                    ? "currentColor"
                    : tech.color,
                }}
              />
            )}
            <span>{tech.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function StackList() {
  return (
    <section className="mb-14 md:mb-16 w-full" aria-labelledby="stack-heading">
      <h2
        id="stack-heading"
        className="mb-5 text-sm font-mono uppercase tracking-wider text-muted-foreground"
      >
        Tech stack
      </h2>

      <TechBadges items={STACK} />
      <details className="group mt-4">
        <summary className="w-fit cursor-pointer list-none rounded-md text-xs font-mono text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          More tools used across projects
          <span className="ms-1.5 tabular-nums group-open:hidden">
            (+{PROJECT_STACK_ADDITIONS.length})
          </span>
          <span className="ms-1.5 hidden group-open:inline">(hide)</span>
        </summary>
        <div className="pt-3.5">
          <TechBadges items={PROJECT_STACK_ADDITIONS} />
        </div>
      </details>
    </section>
  );
}
