import { useEffect, useRef, useState } from 'react';
import { Palette, Moon, Sun, Sparkles, Check, X } from 'lucide-react';
import { useTheme, type BaseTheme } from '../context/ThemeContext';

const BASE_THEMES: { id: BaseTheme; label: string; icon: typeof Sun; swatchBg: string; swatchAccent: string }[] = [
  {
    id: 'default',
    label: 'الافتراضي',
    icon: Sparkles,
    swatchBg: '#111311',
    swatchAccent: '#B8D96B',
  },
  {
    id: 'dark',
    label: 'الداكن',
    icon: Moon,
    swatchBg: '#090A09',
    swatchAccent: '#E8E9E4',
  },
  {
    id: 'light',
    label: 'الفاتح',
    icon: Sun,
    swatchBg: '#F5F5EF',
    swatchAccent: '#3B5920',
  },
];

export default function ThemeSwitcher() {
  const { theme, terracottaMode, setTheme, toggleTerracottaMode } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div ref={panelRef} className="fixed bottom-5 right-5 z-30 sm:bottom-6 sm:right-6">
      {/* Upward Theme Popover */}
      <div
        role="dialog"
        aria-label="إعدادات المظهر والألوان"
        className={`absolute bottom-[calc(100%+12px)] right-0 w-[268px] origin-bottom-right rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 shadow-2xl shadow-black/30 transition-all duration-200 ${
          open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <p className="text-xs font-bold text-[var(--text-primary)]">المظهر والألوان</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="إغلاق لوحة الألوان"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* 3 Base Themes */}
        <div className="grid grid-cols-3 gap-2">
          {BASE_THEMES.map((item) => {
            const Icon = item.icon;
            const isActive = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={isActive}
                className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition-colors ${
                  isActive
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex items-center gap-1">
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: item.swatchBg }}
                  />
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: item.swatchAccent }}
                  />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                  <Icon className="h-3 w-3" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Optional Dual Color Mode (#77230B & #E2EADB) */}
        <button
          type="button"
          onClick={toggleTerracottaMode}
          aria-pressed={terracottaMode}
          className={`mt-3 flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-right transition-colors ${
            terracottaMode
              ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-hover)]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-black/15">
              <span className="h-full w-1/2" style={{ backgroundColor: '#77230B' }} />
              <span className="h-full w-1/2" style={{ backgroundColor: '#E2EADB' }} />
            </span>
            <div>
              <p className="text-xs font-bold text-[var(--text-primary)]">لون إضافي شامل</p>
              <p className="font-en text-[10px] text-[var(--text-secondary)]" dir="ltr">
                #77230B · #E2EADB
              </p>
            </div>
          </div>

          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
              terracottaMode
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                : 'border-[var(--border-subtle)] bg-transparent'
            }`}
          >
            {terracottaMode && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
          </span>
        </button>

        <p className="mt-2.5 text-[11px] leading-snug text-[var(--text-secondary)]">
          يتبدّل توزيع الخلفية والنصوص تلقائياً عند التبديل بين الفاتح والداكن.
        </p>
      </div>

      {/* Compact Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="تغيير ألوان وثيم الموقع"
        className={`inline-flex h-12 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
          open
            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
        }`}
      >
        <Palette className="h-5 w-5 shrink-0" strokeWidth={1.85} />
        <span className="hidden whitespace-nowrap sm:inline">المظهر</span>
      </button>
    </div>
  );
}
