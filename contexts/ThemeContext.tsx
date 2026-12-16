'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

type ViewTransition = {
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
};

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function syncThemeDom(nextTheme: Theme) {
  const root = document.documentElement;
  if (nextTheme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem('theme', nextTheme);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme);
      } else {
        setThemeState('dark');
      }
    }
  }, [mounted]);

  useEffect(() => {
    if (mounted) {
      syncThemeDom(theme);
    }
  }, [theme, mounted]);

  const applyThemeWithTransition = useCallback((nextTheme: Theme) => {
    const doc = document as DocumentWithViewTransition;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!doc.startViewTransition || prefersReducedMotion) {
      setThemeState(nextTheme);
      return;
    }

    const root = document.documentElement;
    root.dataset.themeTransition = nextTheme;

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setThemeState(nextTheme);
      });
      syncThemeDom(nextTheme);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    applyThemeWithTransition(theme === 'dark' ? 'light' : 'dark');
  }, [theme, applyThemeWithTransition]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      applyThemeWithTransition(newTheme);
    },
    [applyThemeWithTransition]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    return {
      theme: 'dark' as Theme,
      toggleTheme: () => {},
      setTheme: () => {},
    };
  }
  return context;
}
