import { useState, useEffect } from 'react';

export type Theme = 'light' | 'dark';

const lightTheme = {
  background: '#ffffff',
  surface: '#f8fafc',
  surfaceSecondary: '#e2e8f0',
  text: '#1e293b',
  textSecondary: '#64748b',
  buttonPrimary: '#3b82f6',
  buttonSecondary: '#64748b',
  buttonDanger: '#ef4444',
  buttonSuccess: '#10b981'
};

const darkTheme = {
  background: '#0f172a',
  surface: '#1e293b',
  surfaceSecondary: '#334155',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  buttonPrimary: '#3b82f6',
  buttonSecondary: '#64748b',
  buttonDanger: '#ef4444',
  buttonSuccess: '#10b981'
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('calculator-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return 'dark'; // 默认使用暗色主题
  });

  useEffect(() => {
    localStorage.setItem('calculator-theme', theme);
    
    const root = document.documentElement;
    const currentTheme = theme === 'light' ? lightTheme : darkTheme;
    
    // 设置CSS变量
    Object.entries(currentTheme).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // 添加/移除主题类
    if (theme === 'light') {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    } else {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
};