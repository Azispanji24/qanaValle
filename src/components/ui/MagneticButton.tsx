import React from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type MagneticButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[#2563FF] text-[#F8FAFC] border border-[#3B82F6]/60 hover:bg-[#3B82F6] shadow-[0_0_28px_-6px_rgba(37,99,255,0.6)] hover:shadow-[0_0_36px_-4px_rgba(59,130,246,0.75)]',
  secondary:
    'bg-[#101827]/90 text-[#F8FAFC] border border-[rgba(148,163,184,0.22)] hover:border-[#3B82F6]/60 hover:bg-[#101827]',
  ghost:
    'bg-transparent text-[#94A3B8] border border-transparent hover:text-[#F8FAFC] hover:bg-[#101827]/60',
};

export function MagneticButton({
  variant = 'primary',
  className,
  children,
  ...rest
}: MagneticButtonProps) {
  const shared = cn(
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-lg px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67E8F9]',
    VARIANT_CLASSES[variant],
    className
  );

  const sheen = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={shared} {...anchorProps}>
        {sheen}
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  return (
    <button className={shared} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {sheen}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
