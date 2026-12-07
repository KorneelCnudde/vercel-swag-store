const bar = 'rounded bg-muted motion-safe:animate-pulse';

export const CartSkeleton = () => (
  <div className="grid gap-10 lg:grid-cols-12" aria-busy="true">
    <p className="sr-only">Loading cart…</p>
    <div className={`h-44 lg:col-span-8 ${bar}`} />
    <div className={`h-32 lg:col-span-4 ${bar}`} />
  </div>
);
