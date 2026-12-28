export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-[140px] animate-pulse rounded-lg bg-zinc-900" />
      ))}
    </div>
  );
}
