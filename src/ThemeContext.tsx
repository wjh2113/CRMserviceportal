import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'modern' | 'blue' | 'blue-full' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'modern',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('modern');

  useEffect(() => {
    // Apply theme class to document element for Tailwind dark mode if we wanted to use it globally
    // But we will use explicit classes based on the `theme` variable
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
