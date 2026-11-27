import Image from "next/image";

const VOLUNTEERING = [
  {
    name: "India Blockchain Week",
    role: "Team captain · Volunteer",
    detail: "Handled institutional forum operations.",
    logo: "/images/brands/india-blockchain-week.svg",
  },
  {
    name: "Grafana & Friends Mumbai",
    role: "Technical support",
    detail: "Providing technical support.",
    logo: "/images/brands/grafana-friends-mumbai.webp",
    current: true,
  },
];

export function VolunteerList() {
  return (
    <section className="mb-14 md:mb-16" aria-labelledby="volunteering-heading">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2
          id="volunteering-heading"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Volunteering
        </h2>
      </div>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {VOLUNTEERING.map((item) => (
          <article key={item.name} className="flex items-start gap-3.5">
            <span className="relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white img-outline">
              <Image
                src={item.logo}
                alt=""
                fill
                sizes="40px"
                className="object-contain p-1.5"
              />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm md:text-base font-medium text-foreground text-balance">
                  {item.name}
                </h3>
                {item.current && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-current"
                    />
                    Ongoing
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs font-mono text-muted-foreground">
                {item.role}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                {item.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
