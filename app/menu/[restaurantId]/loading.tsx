export default function MenuLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      {/* Restaurant Header Skeleton */}
      <div className="flex items-center gap-4 mb-6">
        <div className="h-14 w-14 rounded-2xl bg-border-light animate-shimmer" />
        <div className="flex-1">
          <div className="h-5 w-40 rounded-lg bg-border-light animate-shimmer" />
          <div className="h-3 w-56 rounded-lg bg-border-light animate-shimmer mt-2" />
        </div>
      </div>

      {/* Category Tabs Skeleton */}
      <div className="flex gap-2 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-9 w-24 rounded-full bg-border-light animate-shimmer shrink-0"
          />
        ))}
      </div>

      {/* Search Skeleton */}
      <div className="h-10 w-full rounded-xl bg-border-light animate-shimmer mb-6" />

      {/* Food Grid Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-light overflow-hidden"
          >
            <div className="aspect-[4/3] bg-border-light animate-shimmer" />
            <div className="p-3.5">
              <div className="h-4 w-3/4 rounded bg-border-light animate-shimmer" />
              <div className="h-3 w-full rounded bg-border-light animate-shimmer mt-2" />
              <div className="h-3 w-1/2 rounded bg-border-light animate-shimmer mt-1" />
              <div className="flex items-center justify-between mt-3">
                <div className="h-5 w-14 rounded bg-border-light animate-shimmer" />
                <div className="h-8 w-8 rounded-xl bg-border-light animate-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
