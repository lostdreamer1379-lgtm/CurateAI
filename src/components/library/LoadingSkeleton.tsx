interface LoadingSkeletonProps {
  count?: number;
}

export default function LoadingSkeleton({ count = 6 }: LoadingSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading your vault">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="glass-panel h-36 rounded-3xl p-6" aria-hidden>
          <div className="skeleton-shimmer h-10 w-10 rounded-2xl" />
          <div className="skeleton-shimmer mt-5 h-4 w-2/3 rounded-full" />
          <div className="skeleton-shimmer mt-3 h-3 w-1/3 rounded-full" />
        </div>
      ))}
    </div>
  );
}
