import { Skeleton } from '@/components/Skeleton';

export const CartSkeleton = () => (
  <div className="grid gap-10 lg:grid-cols-12" aria-busy="true">
    <p className="sr-only">Loading cart…</p>
    <Skeleton className="h-44 lg:col-span-8" />
    <Skeleton className="h-32 lg:col-span-4" />
  </div>
);
