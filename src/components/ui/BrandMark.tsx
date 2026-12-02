import { cn } from '@/utils/cn';

interface BrandMarkProps {
  className?: string;
  showText?: boolean;
}

export function BrandMark({ className, showText = true }: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#090E17" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="12.5"
          stroke="#94A3B8"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <circle cx="30" cy="30" r="15.5" stroke="#F8FAFC" strokeWidth="4" />
        <path
          d="M35.5 35.5L48 48"
          stroke="#2563FF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="30" cy="30" r="4.2" fill="#67E8F9" />
      </svg>
      {showText && (
        <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase">
          Qanavalle
        </span>
      )}
    </span>
  );
}
