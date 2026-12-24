import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type BaseTheme = 'default' | 'dark' | 'light';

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
  terracottaMode: boolean;
  setTheme: (theme: BaseTheme) => void;
  toggleTerracottaMode: () => void;
  scenePalette: ScenePalette;
}

const STORAGE_THEME_KEY = 'portfolio_theme_v1';
const STORAGE_ACCENT_KEY = 'portfolio_accent_mode_v1';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScenePalette(theme: BaseTheme, terracottaMode: boolean): ScenePalette {
  if (terracottaMode && theme === 'light') {
    // Background #E2EADB, lines & accents #77230B
    return {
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
    };
  }
  if (terracottaMode) {
    // Background #77230B, lines & accents #E2EADB
    return {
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
      shadowOpacity: 0.45,
      isLight: false,
    };
  }
  if (theme === 'light') {
    return {
      bgPrimary: '#f5f5ef',
      graphite: 0x2c3329,
      warmSteel: 0x626b5c,
      accent: 0x3b5920,
      accentEmissive: 0x1e3010,
      matteDark: 0xe6e9df,
      crystal: 0xcfd6c5,
      wireAccent: 0x3b5920,
      wireSecondary: 0x7c8475,
      plateBg: '#FFFFFF',
      plateGrid: 'rgba(23, 26, 22, 0.10)',
      plateText: '#171A16',
      plateAccent: '#3B5920',
      shadowOpacity: 0.18,
      isLight: true,
    };
  }
  if (theme === 'dark') {
    return {
      bgPrimary: '#090a09',
      graphite: 0x222521,
      warmSteel: 0xd4d6d0,
      accent: 0xe8e9e4,
      accentEmissive: 0x363834,
      matteDark: 0x131513,
      crystal: 0x2a2d29,
      wireAccent: 0xe8e9e4,
      wireSecondary: 0x70756c,
      plateBg: '#121412',
      plateGrid: 'rgba(246, 246, 243, 0.12)',
      plateText: '#F6F6F3',
      plateAccent: '#E8E9E4',
      shadowOpacity: 0.55,
      isLight: false,
    };
  }
  // default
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
    plateBg: '#191D19',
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
      if (saved === 'default' || saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'default';
  });

  const [terracottaMode, setTerracottaMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_ACCENT_KEY) === 'terracotta';
    } catch {
      return false;
    }
  });

  const scenePalette = useMemo(
    () => resolveScenePalette(theme, terracottaMode),
    [theme, terracottaMode],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (terracottaMode) {
      root.dataset.accentMode = 'terracotta';
    } else {
      delete root.dataset.accentMode;
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', scenePalette.bgPrimary);
    }

    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
      window.localStorage.setItem(STORAGE_ACCENT_KEY, terracottaMode ? 'terracotta' : 'none');
    } catch {
      // ignore storage errors
    }
  }, [theme, terracottaMode, scenePalette.bgPrimary]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      terracottaMode,
      setTheme: setThemeState,
      toggleTerracottaMode: () => setTerracottaMode((prev) => !prev),
      scenePalette,
    }),
    [theme, terracottaMode, scenePalette],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
