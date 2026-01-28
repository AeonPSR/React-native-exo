import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import StorageService from '../services/StorageService';

const ThemeContext = createContext();

export const lightTheme = {
  mode: 'light',
  background: '#f5f5f5',
  surface: '#ffffff',
  card: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#888888',
  border: '#e0e0e0',
  primary: '#1a1a1a',
  success: '#22c55e',
  error: '#ef4444',
  tabBar: '#1a1a1a',
  tabBarInactive: '#888888',
};

export const darkTheme = {
  mode: 'dark',
  background: '#121212',
  surface: '#1e1e1e',
  card: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#a0a0a0',
  border: '#333333',
  primary: '#ffffff',
  success: '#4ade80',
  error: '#f87171',
  tabBar: '#1a1a1a',
  tabBarInactive: '#666666',
};

export function ThemeProvider({ children }) {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePreference] = useState('system');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const savedTheme = await StorageService.getTheme();
    setThemePreference(savedTheme);
    setIsLoaded(true);
  };

  const setTheme = async (newTheme) => {
    setThemePreference(newTheme);
    await StorageService.saveTheme(newTheme);
  };

  const toggleTheme = () => {
    // Add vibration on theme change
    if (typeof window === 'undefined' && global && global.navigator && global.navigator.vibrate) {
      global.navigator.vibrate(30);
    } else {
      try {
        // For React Native
        const { Vibration } = require('react-native');
        Vibration.vibrate(30);
      } catch (e) {}
    }
    const currentMode = theme.mode;
    const newTheme = currentMode === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const getActiveTheme = () => {
    if (themePreference === 'system') {
      return systemColorScheme === 'dark' ? darkTheme : lightTheme;
    }
    return themePreference === 'dark' ? darkTheme : lightTheme;
  };

  const theme = getActiveTheme();

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      themePreference, 
      setTheme, 
      toggleTheme,
      isLoaded,
      isDark: theme.mode === 'dark',
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
