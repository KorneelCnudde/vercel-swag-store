import type { HTMLProps } from 'react';
import { twMerge } from 'tailwind-merge';

export const Container = ({ className, children, ...props }: HTMLProps<HTMLDivElement>) => {
  return (
    <div className={twMerge('mx-auto w-full max-w-7xl px-5 sm:px-8', className)} {...props}>
      {children}
    </div>
  );
};
