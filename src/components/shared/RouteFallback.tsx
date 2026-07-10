import LoadingSpinner from '@components/ui/LoadingSpinner';

export default function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <LoadingSpinner size={28} />
    </div>
  );
}
