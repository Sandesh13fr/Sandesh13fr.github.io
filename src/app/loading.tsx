export default function Loading() {
  return (
    <div className="mx-auto max-w-[44rem] px-6 py-10 md:py-16" aria-live="polite">
      <p className="sr-only">Loading page content</p>
      <div className="h-8 w-2/3 rounded-md bg-card/40 animate-pulse" />
      <div className="mt-4 h-4 w-full rounded-md bg-card/30 animate-pulse" />
      <div className="mt-2 h-4 w-5/6 rounded-md bg-card/30 animate-pulse" />
      <div className="mt-8 grid grid-cols-1 gap-3">
        <div className="h-20 rounded-lg bg-card/30 animate-pulse" />
        <div className="h-20 rounded-lg bg-card/30 animate-pulse" />
      </div>
    </div>
  );
}
