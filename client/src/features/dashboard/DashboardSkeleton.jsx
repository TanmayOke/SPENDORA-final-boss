export default function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-pulse" aria-busy="true" aria-label="Loading dashboard">
      {/* Row 1: 4 Stat Card Skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-surface-container border border-white/[0.06] p-6 h-40 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-24 rounded bg-surface-container-high" />
              <div className="h-5 w-14 rounded-full bg-surface-container-high" />
            </div>
            <div className="h-8 w-36 rounded bg-surface-container-highest" />
            <div className="h-4 w-full rounded bg-surface-container-high" />
          </div>
        ))}
      </div>

      {/* Row 2: Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-xl bg-surface-container border border-white/[0.06] p-6 h-80 flex flex-col justify-between">
          <div className="h-6 w-48 rounded bg-surface-container-high" />
          <div className="h-48 w-full rounded-lg bg-surface-container-low" />
          <div className="h-4 w-56 rounded bg-surface-container-high" />
        </div>
        <div className="lg:col-span-4 rounded-xl bg-surface-container border border-white/[0.06] p-6 h-80 flex flex-col justify-between">
          <div className="h-6 w-36 rounded bg-surface-container-high" />
          <div className="w-36 h-36 rounded-full border-[14px] border-surface-container-high mx-auto" />
          <div className="h-4 w-full rounded bg-surface-container-high" />
        </div>
      </div>

      {/* Row 3: Ledger + Thresholds Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-surface-container border border-white/[0.06] p-6 h-80 flex flex-col gap-4">
          <div className="h-6 w-44 rounded bg-surface-container-high" />
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-12 w-full rounded-xl bg-surface-container-low" />
          ))}
        </div>
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-xl bg-surface-container border border-white/[0.06] p-6 h-48" />
          <div className="rounded-xl bg-surface-container border border-white/[0.06] p-6 h-36" />
        </div>
      </div>
    </div>
  );
}
