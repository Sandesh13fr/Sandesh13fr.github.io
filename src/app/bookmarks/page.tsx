import Return from "@/components/ui/Return";
import { constructMetadata } from "@/lib/site-config";
import bookmarks from "@/lib/bookmarks.json";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Bookmarks | Developer Resources Curated by Sandesh",
  description:
    "A curated library of developer tools and references\u2014organized bookmarks for engineering, design, and learning.",
  pathname: "/bookmarks",
});

export default function BookmarksPage() {
  return (
    <div className="layout-container py-8">
      <Return className="mb-6" />
      <div className="mb-8">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          bookmarks
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Static snapshot sorted by domain and title. {bookmarks.length} links.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No bookmarks found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {bookmarks.map((bookmark) => (
            <Link
              key={`${bookmark.url}-${bookmark.title}`}
              href={bookmark.url}
              className="group rounded-lg border border-border/50 bg-card/30 px-4 py-3 hover:bg-card/60 transition-colors"
            >
              <p className="text-sm text-foreground leading-relaxed break-words">
                {bookmark.title}
              </p>
              <p className="text-xs text-muted-foreground mt-2 break-all group-hover:text-primary transition-colors">
                {bookmark.url}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
