import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  activeSection: string;
  onOpenBooking: () => void;
}

export default function Navbar({ activeSection, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[var(--border-subtle)] bg-[var(--header-bg)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 transition-[height] duration-300 sm:px-8 ${
          scrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-[72px]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark with subtle scroll shrink */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className={`shrink-0 origin-right whitespace-nowrap text-lg font-bold tracking-tight text-[var(--text-primary)] transition-all duration-300 hover:text-[var(--accent-primary)] ${
            scrolled ? 'scale-[0.94]' : 'scale-100'
          }`}
        >
          {SITE_CONFIG.owner.nameAr}
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--accent-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-right rounded-full bg-[var(--accent-primary)] transition-all duration-300 ease-out ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)] sm:inline-flex"
          >
            <span>احجز مشروعك</span>
            <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <div
        className={`overflow-y-auto border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen ? 'max-h-[80vh] opacity-100' : 'pointer-events-none max-h-0 overflow-hidden border-transparent opacity-0'
        }`}
      >
        <nav aria-label="قائمة الجوال" className="mx-auto flex max-w-6xl flex-col px-5 pb-6 pt-3 sm:px-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[46px] items-center justify-between border-b border-[var(--border-subtle)] text-base font-medium transition-colors ${
                  isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)] hover:text-[var(--accent-primary)]'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpLeft className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.75} />
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
            className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            <span>احجز مشروعك عبر WhatsApp</span>
            <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
          </button>
        </nav>
      </div>
    </header>
  );
}
