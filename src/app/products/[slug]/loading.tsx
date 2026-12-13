export default function SingleProductLoading() {
  return (
    <div className="mx-auto max-w-[1320px] space-y-12 px-3 py-6 sm:px-6 sm:py-10 md:py-14">
      {/* Back Link Skeleton */}
      <div className="h-9 w-32 animate-pulse rounded-[8px] bg-muted" />

      {/* Main Product Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="aspect-square w-full animate-pulse rounded-[10px] bg-muted lg:col-span-6" />

        <div className="space-y-4 lg:col-span-6">
          <div className="h-8 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-14 w-full animate-pulse rounded-[10px] bg-muted" />
          <div className="h-11 w-full animate-pulse rounded-[8px] bg-muted" />
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="h-11 w-full animate-pulse rounded-[8px] bg-muted" />
            <div className="h-11 w-full animate-pulse rounded-[8px] bg-muted" />
          </div>
        </div>
      </div>

      {/* Related Products Skeleton */}
      <div className="space-y-6 border-t border-border pt-10">
        <div className="h-7 w-56 animate-pulse rounded bg-muted" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="aspect-square w-full animate-pulse bg-muted" />
              <div className="space-y-2.5 p-2.5 sm:p-4">
                <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <div className="h-8 w-full animate-pulse rounded-[8px] bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
