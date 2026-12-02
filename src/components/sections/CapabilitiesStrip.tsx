import { useLanguage } from '@/i18n/context';

export function CapabilitiesStrip() {
  const { t } = useLanguage();

  return (
    <section
      id="capabilities"
      aria-label={t.capabilities.label}
      className="border-y border-[rgba(148,163,184,0.16)] bg-[#090E17]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#67E8F9] uppercase shrink-0">
          {t.capabilities.label}
        </span>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          {t.capabilities.items.map((item, idx) => (
            <li
              key={item}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]/90"
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-[#3B82F6] sm:inline-block"
                />
              )}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
