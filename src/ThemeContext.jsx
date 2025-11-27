import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // 🌸 Apply theme class to the <body> so entire screen changes
  useEffect(() => {
    document.body.className = ''; // remove old classes
    document.body.classList.add(theme === 'light' ? 'light-theme' : 'dark-theme');
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
