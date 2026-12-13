export default function ProductsLoading() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16">
      {/* Heading Skeleton */}
      <div className="mb-8 max-w-xl space-y-2.5">
        <div className="h-4 w-28 animate-pulse rounded bg-muted" />
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-muted" />
      </div>

      {/* Category Filter Skeleton */}
      <div className="mb-6 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="h-9 w-24 animate-pulse rounded-[8px] bg-muted"
          />
        ))}
      </div>

      {/* 2-col Mobile -> 3-col sm -> 4-col lg Card Skeleton Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-lg border border-border bg-card"
          >
            <div className="aspect-square w-full animate-pulse bg-muted" />
            <div className="space-y-3 p-2.5 sm:p-4">
              <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
              <div className="h-8 w-full animate-pulse rounded-[8px] bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
