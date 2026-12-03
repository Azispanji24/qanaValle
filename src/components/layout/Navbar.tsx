import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { BrandMark } from '@/components/ui/BrandMark';
import { POSTER_EASE } from '@/utils/motion';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { href: '#home', label: t.nav.home },
      { href: '#works', label: t.nav.works },
      { href: '#services', label: t.nav.services },
      { href: '#studio', label: t.nav.studio },
      { href: '#process', label: t.nav.process },
      { href: '#pricing', label: t.nav.pricing },
      { href: '#contact', label: t.nav.contact },
    ],
    [t]
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offset = 140;
      let current = '#home';
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navItems]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(undefined, lang);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: POSTER_EASE }}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled || mobileOpen
          ? 'border-b-2 border-[#F4F0E8]/15 bg-[#111111]/95 shadow-[0_10px_30px_rgba(0,0,0,0.38)] backdrop-blur-md'
          : 'border-b border-[#F4F0E8]/15 bg-[#9E1022]/40 backdrop-blur-sm'
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8',
          scrolled ? 'h-14' : 'h-16'
        )}
      >
        <a
          href="#home"
          aria-label="Qanavalle Home"
          className="transition-transform duration-200 hover:scale-[1.03]"
        >
          <BrandMark />
        </a>

        {/* Desktop Exhibition Navigation with active sliding pill */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'relative py-1 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200',
                  isActive ? 'text-[#F5E900]' : 'text-[#F4F0E8]/85 hover:text-[#F5E900]'
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F5E900]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Language Switcher + CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex border border-[#F4F0E8]/30 bg-[#111111] p-0.5 font-mono text-[11px] font-bold"
          >
            {(['id', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={cn(
                    'relative px-2.5 py-1 uppercase transition-colors duration-200',
                    active ? 'text-[#111111]' : 'text-[#F4F0E8]/80 hover:text-[#F4F0E8]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="langSwitchBg"
                      transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                      className="absolute inset-0 bg-[#F5E900]"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CHAT"
            className="group inline-flex items-center gap-1.5 border border-[#111111] bg-[#F5E900] px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-[#111111] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F4F0E8] hover:shadow-[3px_3px_0_#111111]"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            aria-label={t.a11y.switchLanguage}
            className="border border-[#F4F0E8]/35 bg-[#111111] px-2.5 py-1.5 font-mono text-xs font-bold text-[#F5E900] transition-transform active:scale-95"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F0E8]/35 bg-[#111111] text-[#F4F0E8] transition-colors active:scale-95"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: POSTER_EASE }}
            className="overflow-hidden border-t-2 border-[#F5E900] bg-[#111111] px-4 pb-6 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#F4F0E8]/10">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.035 }}
                  className={cn(
                    'flex items-center justify-between py-3.5 font-poster text-2xl tracking-wide uppercase transition-colors',
                    activeHref === item.href
                      ? 'text-[#F5E900]'
                      : 'text-[#F4F0E8] hover:text-[#F5E900]'
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#858585]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="mt-5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#F5E900] px-5 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#111111] uppercase"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
