import { twMerge } from 'tailwind-merge';

/** One placeholder block for the loading skeletons. Size, spacing and an other radius come via `className`. */
export const Skeleton = ({ className }: { className?: string }) => (
  <div className={twMerge('rounded bg-muted motion-safe:animate-pulse', className)} />
);
