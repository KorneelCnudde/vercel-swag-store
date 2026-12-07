import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import { ArrowRight } from './ArrowRight';

const variantClasses = {
  default:
    'bg-primary text-primary-foreground border-[1.5px] border-primary hover:bg-primary-hover hover:border-primary-hover',
  // Secondary choice of the same weight: an outline that turns sage on hover.
  secondary: 'bg-transparent text-tertiary border-[1.5px] border-input hover:border-primary hover:text-primary',
};

// Minimum heights, so a long label can wrap on narrow screens instead of overflowing.
const sizeClasses = {
  default: 'min-h-11 px-6 py-2',
  lg: 'min-h-13 px-6 py-3 text-[1.0625rem] sm:px-8',
};

interface ButtonVariants {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
}

export const buttonVariants = ({ variant = 'default', size = 'default' }: ButtonVariants = {}) =>
  twMerge(
    'group inline-flex items-center justify-center gap-3 rounded-lg text-center text-base font-semibold transition-colors duration-200 sm:whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    sizeClasses[size],
    variantClasses[variant],
  );

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariants {
  /** Renders a link instead of a button. */
  href?: string;
  /** Shows an arrow after the label that nudges right on hover. */
  withArrow?: boolean;
  children: ReactNode;
}

export const Button = ({
  href,
  variant,
  size,
  withArrow = false,
  children,
  className,
  ...buttonProps
}: ButtonProps) => {
  const classes = twMerge(buttonVariants({ variant, size }), className);
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span className="transition-transform duration-200 motion-safe:group-hover:translate-x-[3px]">
          <ArrowRight />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
};
