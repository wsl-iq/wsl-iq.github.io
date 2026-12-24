import { useEffect, useRef, useState } from 'react';
import { Palette, Moon, Sun, Sparkles, Monitor, Check, X } from 'lucide-react';
import { ACCENT_PRESETS, useTheme, type BaseTheme } from '../context/ThemeContext';
import { useMobileScrollVisibility } from '../hooks/useMobileScrollVisibility';

const BASE_THEMES: { id: BaseTheme; label: string; icon: typeof Sun; swatchBg: string; swatchAccent: string }[] = [
  { id: 'default', label: 'الافتراضي', icon: Sparkles, swatchBg: '#111311', swatchAccent: '#B8D96B' },
  { id: 'dark', label: 'الداكن', icon: Moon, swatchBg: '#080908', swatchAccent: '#E8E9E4' },
  { id: 'light', label: 'الفاتح', icon: Sun, swatchBg: '#F6F6F1', swatchAccent: '#33501B' },
  { id: 'auto', label: 'تلقائي', icon: Monitor, swatchBg: '#111311', swatchAccent: '#F6F6F1' },
];

export default function ThemeSwitcher() {
  const { theme, accentMode, setTheme, setAccentMode } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const mobileVisible = useMobileScrollVisibility();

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

  const shouldShow = open || mobileVisible;

  return (
    <div
      ref={panelRef}
      className={`fixed bottom-4 right-4 z-30 transition-all duration-300 sm:bottom-6 sm:right-6 md:translate-y-0 md:opacity-100 md:pointer-events-auto ${
        shouldShow ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-20 opacity-0'
      }`}
    >
      {/* Upward Theme Panel */}
      <div
        role="dialog"
        aria-label="إعدادات المظهر والألوان"
        className={`absolute bottom-[calc(100%+12px)] right-0 w-[300px] origin-bottom-right rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 shadow-2xl shadow-black/30 transition-all duration-200 ${
          open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <p className="text-xs font-bold text-[var(--text-primary)]">المظهر ولوحة الألوان</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="إغلاق لوحة الألوان"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* 4 Base Modes (including OS Auto) */}
        <p className="mb-2 text-[11px] font-medium text-[var(--text-secondary)]">الوضع الأساسي</p>
        <div className="grid grid-cols-2 gap-2">
          {BASE_THEMES.map((item) => {
            const Icon = item.icon;
            const isActive = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={isActive}
                className={`moment-press flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-right ${
                  isActive
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </span>
                <span className="flex shrink-0 items-center gap-0.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: item.swatchBg }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: item.swatchAccent }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Additional Editorial Dual-Color Palettes */}
        <p className="mb-2 mt-4 text-[11px] font-medium text-[var(--text-secondary)]">
          ألوان التصميم الإضافية
        </p>
        <div className="space-y-1.5">
          {ACCENT_PRESETS.map((preset) => {
            const active = accentMode === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setAccentMode(preset.id)}
                aria-pressed={active}
                className={`moment-press flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-right ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-hover)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 overflow-hidden rounded-md border border-black/15">
                    <span className="h-full w-1/2" style={{ backgroundColor: preset.hexA }} />
                    <span className="h-full w-1/2" style={{ backgroundColor: preset.hexB }} />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-bold text-[var(--text-primary)]">{preset.labelAr}</span>
                    <span className="font-en text-[10px] text-[var(--text-secondary)]" dir="ltr">
                      {preset.id === 'none' ? 'Default Palette' : `${preset.hexA} · ${preset.hexB}`}
                    </span>
                  </span>
                </span>

                {active && (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-contrast)]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="تغيير ألوان وثيم الموقع"
        className={`moment-press inline-flex h-12 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${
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
