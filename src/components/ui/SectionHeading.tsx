import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <div
        className={cn(
          'mb-4 inline-flex items-center gap-3 rounded-full border border-[rgba(148,163,184,0.16)] bg-[#090E17]/80 px-3.5 py-1.5',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="font-mono text-xs font-medium text-[#67E8F9]">{index}</span>
        <span className="h-3 w-px bg-[rgba(148,163,184,0.25)]" aria-hidden="true" />
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#94A3B8] uppercase">
          {label}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl lg:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
