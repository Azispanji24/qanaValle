import { cn } from '@/utils/cn';

interface BrandMarkProps {
  className?: string;
  showText?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className,
  showText = true,
  inverted = false,
}: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex h-8 w-8 items-center justify-center border-2 font-poster text-lg leading-none',
          inverted
            ? 'border-[#111111] bg-[#F5E900] text-[#111111]'
            : 'border-[#F4F0E8] bg-[#D71935] text-[#F5E900]'
        )}
      >
        Q
      </span>
      {showText && (
        <span
          className={cn(
            'font-poster text-xl tracking-[0.06em] uppercase',
            inverted ? 'text-[#111111]' : 'text-[#F4F0E8]'
          )}
        >
          QANAVALLE
        </span>
      )}
    </span>
  );
}
