export default function InsightsSkeleton() {
  return (
    <div className="flex flex-col gap-4 animate-pulse" aria-busy="true" aria-label="Generating insights">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl bg-surface-container border border-white/[0.06] p-6 flex flex-col gap-3"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high" />
              <div className="flex flex-col gap-2">
                <div className="h-3 w-36 rounded bg-surface-container-high" />
                <div className="h-5 w-72 max-w-full rounded bg-surface-container-highest" />
              </div>
            </div>
            <div className="h-6 w-28 rounded-full bg-surface-container-high" />
          </div>
          <div className="h-4 w-full rounded bg-surface-container-low ml-12" />
          <div className="h-4 w-4/5 rounded bg-surface-container-low ml-12" />
          <div className="flex gap-2 ml-12 pt-1">
            <div className="h-9 w-48 rounded-xl bg-surface-container-high" />
            <div className="h-9 w-36 rounded-xl bg-surface-container-low" />
          </div>
        </div>
      ))}
    </div>
  );
}
