import type { ReactNode } from 'react';
import { Button } from '@/components/Button';

interface HeroProps {
  title: string;
  description: string;
  cta: { label: string; href: string };
  /** The visual on the right: an image or illustration. */
  visual: ReactNode;
}

// Sits inside the layout's Container, so it adds no horizontal padding of its own.
export const Hero = ({ title, description, cta, visual }: HeroProps) => {
  return (
    <section className="grid items-center gap-10 pb-8 sm:pb-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-6">
        <h1 className="text-[2.75rem] font-semibold leading-none tracking-[-0.02em] text-tertiary text-balance sm:text-6xl lg:text-[4.25rem]">
          {title}
        </h1>
        <p className="mt-6 max-w-[60ch] text-xl leading-8 text-pretty">{description}</p>
        <div className="mt-10">
          <Button href={cta.href} size="lg" withArrow>
            {cta.label}
          </Button>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">{visual}</div>
    </section>
  );
};
