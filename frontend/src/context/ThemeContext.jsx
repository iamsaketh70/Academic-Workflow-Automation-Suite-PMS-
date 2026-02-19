import { createContext, useContext, useState, useCallback } from 'react';

const ThemeContext = createContext(null);

const defaultVars = {
  '--primary': '#0284C7',
  '--primary-dark': '#0369A1',
  '--primary-light': '#38BDF8',
  '--secondary': '#B45309',
  '--accent': '#92400E',
  '--danger': '#DC2626',
  '--success': '#0284C7',
  '--warning': '#D97706',
  '--bg-primary': '#FFFFFF',
  '--bg-secondary': '#F8FAFC',
  '--bg-page': 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 25%, #FFF7ED 55%, #FFFBEB 80%, #F0F9FF 100%)',
  '--text-primary': '#0F172A',
  '--text-secondary': '#64748B',
  '--border-color': '#E2E8F0',
  '--card-bg': 'rgba(255, 255, 255, 0.92)',
  '--card-border': '1px solid rgba(2, 132, 199, 0.08)',
  '--card-shadow': '0 1px 4px rgba(0,0,0,0.03), 0 4px 20px rgba(2, 132, 199, 0.05)',
  '--card-shadow-lg': '0 8px 40px rgba(2, 132, 199, 0.1)',
  '--gradient-primary': 'linear-gradient(135deg, #0284C7, #0EA5E9)',
  '--nav-bg': 'rgba(255, 255, 255, 0.82)',
  '--sidebar-bg': 'rgba(255, 255, 255, 0.75)',
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');

  const applyVariables = useCallback((variables) => {
    const root = document.documentElement;
    Object.entries(variables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    if (variables['--bg-page']) {
      document.body.style.background = variables['--bg-page'];
    }
  }, []);

  const applyTheme = useCallback((variables) => {
    applyVariables(variables);
    setCurrentTheme('custom');
  }, [applyVariables]);

  const resetTheme = useCallback(() => {
    applyVariables(defaultVars);
    document.body.style.background = '';
    setCurrentTheme('default');
  }, [applyVariables]);

  return (
    <ThemeContext.Provider value={{ currentTheme, applyTheme, resetTheme, defaultVars }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
