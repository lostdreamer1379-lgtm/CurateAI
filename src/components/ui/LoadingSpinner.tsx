import { cn } from '@lib/cn';

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
}

export default function LoadingSpinner({ size = 18, className }: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn('inline-block animate-spin rounded-full border-2 border-white/25 border-t-white', className)}
      style={{ width: size, height: size }}
    />
  );
}
