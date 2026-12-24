import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ResolvedBaseTheme = 'default' | 'dark' | 'light';
export type BaseTheme = ResolvedBaseTheme | 'auto';
export type AccentMode = 'none' | 'terracotta' | 'slate' | 'espresso' | 'forest';

export interface AccentPresetMeta {
  id: AccentMode;
  labelAr: string;
  hexA: string;
  hexB: string;
}

export const ACCENT_PRESETS: AccentPresetMeta[] = [
  { id: 'none', labelAr: 'قياسي', hexA: '#111311', hexB: '#B8D96B' },
  { id: 'terracotta', labelAr: 'ترابي', hexA: '#77230B', hexB: '#E2EADB' },
  { id: 'slate', labelAr: 'بحري', hexA: '#0F2933', hexB: '#DCE8E8' },
  { id: 'espresso', labelAr: 'رملي', hexA: '#2A1A14', hexB: '#EFE5D8' },
  { id: 'forest', labelAr: 'غابي', hexA: '#13261C', hexB: '#E3EBDC' },
];

export interface ScenePalette {
  bgPrimary: string;
  graphite: number;
  warmSteel: number;
  accent: number;
  accentEmissive: number;
  matteDark: number;
  crystal: number;
  wireAccent: number;
  wireSecondary: number;
  plateBg: string;
  plateGrid: string;
  plateText: string;
  plateAccent: string;
  shadowOpacity: number;
  isLight: boolean;
}

interface ThemeContextValue {
  theme: BaseTheme;
  resolvedTheme: ResolvedBaseTheme;
  accentMode: AccentMode;
  setTheme: (theme: BaseTheme) => void;
  setAccentMode: (mode: AccentMode) => void;
  scenePalette: ScenePalette;
}

const STORAGE_THEME_KEY = 'portfolio_theme_v2';
const STORAGE_ACCENT_KEY = 'portfolio_accent_mode_v2';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScenePalette(theme: ResolvedBaseTheme, accentMode: AccentMode): ScenePalette {
  const isLight = theme === 'light';

  if (accentMode === 'terracotta') {
    return isLight
      ? {
          bgPrimary: '#e2eadb',
          graphite: 0x77230b,
          warmSteel: 0x9c462b,
          accent: 0x77230b,
          accentEmissive: 0x3b1005,
          matteDark: 0xd5dfcd,
          crystal: 0xc2d0b8,
          wireAccent: 0x77230b,
          wireSecondary: 0x9e5038,
          plateBg: '#E2EADB',
          plateGrid: 'rgba(119, 35, 11, 0.14)',
          plateText: '#77230B',
          plateAccent: '#77230B',
          shadowOpacity: 0.22,
          isLight: true,
        }
      : {
          bgPrimary: '#77230b',
          graphite: 0x4c1506,
          warmSteel: 0xe2eadb,
          accent: 0xe2eadb,
          accentEmissive: 0x475240,
          matteDark: 0x561706,
          crystal: 0x8f3418,
          wireAccent: 0xe2eadb,
          wireSecondary: 0xd6b09f,
          plateBg: '#5A1907',
          plateGrid: 'rgba(226, 234, 219, 0.18)',
          plateText: '#E2EADB',
          plateAccent: '#E2EADB',
          shadowOpacity: 0.44,
          isLight: false,
        };
  }

  if (accentMode === 'slate') {
    return isLight
      ? {
          bgPrimary: '#dce8e8',
          graphite: 0x0f2933,
          warmSteel: 0x386170,
          accent: 0x0f2933,
          accentEmissive: 0x07181f,
          matteDark: 0xcadbdb,
          crystal: 0xb7cccc,
          wireAccent: 0x0f2933,
          wireSecondary: 0x4c7482,
          plateBg: '#EAF2F2',
          plateGrid: 'rgba(15, 41, 51, 0.12)',
          plateText: '#0F2933',
          plateAccent: '#0F2933',
          shadowOpacity: 0.2,
          isLight: true,
        }
      : {
          bgPrimary: '#0f2933',
          graphite: 0x1a3f4d,
          warmSteel: 0xcbe0e0,
          accent: 0xdce8e8,
          accentEmissive: 0x204b59,
          matteDark: 0x0a1e26,
          crystal: 0x224c5c,
          wireAccent: 0xdce8e8,
          wireSecondary: 0x7ba0ad,
          plateBg: '#122E38',
          plateGrid: 'rgba(220, 232, 232, 0.16)',
          plateText: '#DCE8E8',
          plateAccent: '#DCE8E8',
          shadowOpacity: 0.46,
          isLight: false,
        };
  }

  if (accentMode === 'espresso') {
    return isLight
      ? {
          bgPrimary: '#efe5d8',
          graphite: 0x2a1a14,
          warmSteel: 0x6b4b3d,
          accent: 0x2a1a14,
          accentEmissive: 0x180f0b,
          matteDark: 0xe3d5c3,
          crystal: 0xd2c0aa,
          wireAccent: 0x2a1a14,
          wireSecondary: 0x806050,
          plateBg: '#F8F2EA',
          plateGrid: 'rgba(42, 26, 20, 0.12)',
          plateText: '#2A1A14',
          plateAccent: '#2A1A14',
          shadowOpacity: 0.2,
          isLight: true,
        }
      : {
          bgPrimary: '#2a1a14',
          graphite: 0x3f2920,
          warmSteel: 0xe3d4c2,
          accent: 0xefe5d8,
          accentEmissive: 0x52392d,
          matteDark: 0x1b100c,
          crystal: 0x4d3328,
          wireAccent: 0xefe5d8,
          wireSecondary: 0xa68976,
          plateBg: '#231510',
          plateGrid: 'rgba(239, 229, 216, 0.15)',
          plateText: '#EFE5D8',
          plateAccent: '#EFE5D8',
          shadowOpacity: 0.48,
          isLight: false,
        };
  }

  if (accentMode === 'forest') {
    return isLight
      ? {
          bgPrimary: '#e3ebdc',
          graphite: 0x13261c,
          warmSteel: 0x3d614e,
          accent: 0x13261c,
          accentEmissive: 0x0a1610,
          matteDark: 0xd4e0ca,
          crystal: 0xbfcfb2,
          wireAccent: 0x13261c,
          wireSecondary: 0x507662,
          plateBg: '#EFF4EA',
          plateGrid: 'rgba(19, 38, 28, 0.12)',
          plateText: '#13261C',
          plateAccent: '#13261C',
          shadowOpacity: 0.2,
          isLight: true,
        }
      : {
          bgPrimary: '#13261c',
          graphite: 0x203d2e,
          warmSteel: 0xd4e0ca,
          accent: 0xe3ebdc,
          accentEmissive: 0x2b503c,
          matteDark: 0x0d1b14,
          crystal: 0x284b38,
          wireAccent: 0xe3ebdc,
          wireSecondary: 0x7ea18b,
          plateBg: '#102118',
          plateGrid: 'rgba(227, 235, 220, 0.15)',
          plateText: '#E3EBDC',
          plateAccent: '#E3EBDC',
          shadowOpacity: 0.46,
          isLight: false,
        };
  }

  if (isLight) {
    return {
      bgPrimary: '#f6f6f1',
      graphite: 0x2c3329,
      warmSteel: 0x626b5c,
      accent: 0x33501b,
      accentEmissive: 0x1b2d0d,
      matteDark: 0xe6e9df,
      crystal: 0xcfd6c5,
      wireAccent: 0x33501b,
      wireSecondary: 0x7c8475,
      plateBg: '#FFFFFF',
      plateGrid: 'rgba(21, 24, 20, 0.10)',
      plateText: '#151814',
      plateAccent: '#33501B',
      shadowOpacity: 0.18,
      isLight: true,
    };
  }

  if (theme === 'dark') {
    return {
      bgPrimary: '#080908',
      graphite: 0x222521,
      warmSteel: 0xd4d6d0,
      accent: 0xe8e9e4,
      accentEmissive: 0x363834,
      matteDark: 0x131513,
      crystal: 0x2a2d29,
      wireAccent: 0xe8e9e4,
      wireSecondary: 0x70756c,
      plateBg: '#111311',
      plateGrid: 'rgba(246, 246, 243, 0.12)',
      plateText: '#F6F6F3',
      plateAccent: '#E8E9E4',
      shadowOpacity: 0.55,
      isLight: false,
    };
  }

  return {
    bgPrimary: '#111311',
    graphite: 0x262b25,
    warmSteel: 0xc7c8be,
    accent: 0xb8d96b,
    accentEmissive: 0x3f5416,
    matteDark: 0x161916,
    crystal: 0x2c3429,
    wireAccent: 0xb8d96b,
    wireSecondary: 0xc7c8be,
    plateBg: '#181C18',
    plateGrid: 'rgba(199, 200, 190, 0.14)',
    plateText: '#F2F1EB',
    plateAccent: '#B8D96B',
    shadowOpacity: 0.5,
    isLight: false,
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<BaseTheme>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'default' || saved === 'dark' || saved === 'light' || saved === 'auto') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'default';
  });

  const [systemIsLight, setSystemIsLight] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: light)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => setSystemIsLight(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ResolvedBaseTheme =
    theme === 'auto' ? (systemIsLight ? 'light' : 'default') : theme;

  const [accentMode, setAccentModeState] = useState<AccentMode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_ACCENT_KEY);
      if (
        saved === 'none' ||
        saved === 'terracotta' ||
        saved === 'slate' ||
        saved === 'espresso' ||
        saved === 'forest'
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'none';
  });

  const scenePalette = useMemo(
    () => resolveScenePalette(resolvedTheme, accentMode),
    [resolvedTheme, accentMode],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    if (accentMode !== 'none') {
      root.dataset.accentMode = accentMode;
    } else {
      delete root.dataset.accentMode;
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', scenePalette.bgPrimary);
    }

    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
      window.localStorage.setItem(STORAGE_ACCENT_KEY, accentMode);
    } catch {
      // ignore storage errors
    }
  }, [theme, resolvedTheme, accentMode, scenePalette.bgPrimary]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      accentMode,
      setTheme: setThemeState,
      setAccentMode: setAccentModeState,
      scenePalette,
    }),
    [theme, resolvedTheme, accentMode, scenePalette],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
