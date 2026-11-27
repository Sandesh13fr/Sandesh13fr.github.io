import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import Return from "@/components/ui/Return";
import bookmarks from "@/lib/bookmarks.json";
import { constructMetadata } from "@/lib/site-config";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Bookmarks | Developer Resources Curated by Sandesh",
  description:
    "Developer tools, articles, and reference pages saved by Sandesh Dawkhar across engineering, design, and learning.",
  pathname: "/bookmarks",
});

export default function BookmarksPage() {
  return (
    <Container>
      <Return className="mb-8" />
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          bookmarks
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
          Tools, articles, and reference docs I keep coming back to (
          <span className="font-mono tabular-nums">{bookmarks.length}</span>{" "}
          saved links).
        </p>
      </header>

      {bookmarks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No bookmarks found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {bookmarks.map((bookmark) => (
            <Link
              key={`${bookmark.url}-${bookmark.title}`}
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-border/60 bg-card/30 px-4 py-3.5 hover:bg-card/60 hover:border-primary/40 transition-[background-color,border-color] duration-150 ease-out"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground leading-relaxed break-words">
                  {bookmark.title}
                </p>
                <ArrowUpRight
                  className="size-3.5 shrink-0 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:text-primary transition-opacity mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono text-xs text-muted-foreground mt-2 break-all group-hover:text-primary transition-colors">
                {bookmark.url}
              </p>
            </Link>
          ))}
        </div>
      )}

      <Footer />
    </Container>
  );
}
