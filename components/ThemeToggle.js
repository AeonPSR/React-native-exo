import React from 'react';
import { Pressable, Vibration } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();

  const handlePress = () => {
    Vibration.vibrate(30);
    toggleTheme();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.surface,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
      }}
    >
      <Ionicons 
        name={isDark ? 'sunny' : 'moon'} 
        size={20} 
        color={theme.text} 
      />
    </Pressable>
  );
}
