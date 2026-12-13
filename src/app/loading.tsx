export default function HomeLoading() {
  return (
    <div className="mx-auto max-w-[1320px] space-y-12 px-3 py-8 sm:px-6 md:py-12">
      {/* Hero Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-6">
          <div className="h-5 w-32 animate-pulse rounded bg-muted" />
          <div className="h-9 w-4/5 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
          <div className="flex gap-3 pt-2">
            <div className="h-10 w-32 animate-pulse rounded-[8px] bg-muted" />
            <div className="h-10 w-32 animate-pulse rounded-[8px] bg-muted" />
          </div>
        </div>
        <div className="aspect-[4/3] w-full animate-pulse rounded-[10px] bg-muted lg:col-span-6" />
      </div>

      {/* Product Section Skeleton */}
      <div className="space-y-6">
        <div className="h-7 w-64 animate-pulse rounded bg-muted" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="aspect-square w-full animate-pulse bg-muted" />
              <div className="space-y-2.5 p-3 sm:p-4">
                <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
                <div className="h-8 w-full animate-pulse rounded-[8px] bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
