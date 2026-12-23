import { useCallback, useEffect, useState } from 'react';
import { getDefaultSettings, type LuachSettings } from '@luach/calendar-core';
import type { ThemeMode } from '@luach/design-tokens';

const SETTINGS_STORAGE_KEY = 'luach-chabad:settings:v1';
const THEME_STORAGE_KEY = 'luach-chabad:theme:v1';

function loadInitialSettings(): LuachSettings {
  const defaults = getDefaultSettings();
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<LuachSettings>;
    return {
      ...defaults,
      ...parsed,
      location: {
        ...defaults.location,
        ...(parsed.location ?? {}),
      },
    };
  } catch {
    return defaults;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // ignore
  }
  return 'light'; // Tema claro editorial como padrão definido
}

export function usePreferences() {
  const [settings, setSettingsState] = useState<LuachSettings>(loadInitialSettings);
  const [theme, setThemeState] = useState<ThemeMode>(loadInitialTheme);

  const updateSettings = useCallback((updater: Partial<LuachSettings> | ((prev: LuachSettings) => LuachSettings)) => {
    setSettingsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      try {
        window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#161B1E' : '#4F6D7A');
      }
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme]);

  return {
    settings,
    updateSettings,
    theme,
    setTheme,
  };
}
