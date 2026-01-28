import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ActionButton({ iconName, label, primary = false, onPress }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.button,
          primary ? styles.buttonPrimary : styles.buttonSecondary,
        ]}
        onPress={onPress}
      >
        <Ionicons 
          name={iconName} 
          size={22} 
          color={primary ? '#fff' : theme.text} 
        />
      </Pressable>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: theme.primary,
  },
  buttonSecondary: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
  },
  label: {
    fontSize: 12,
    color: theme.textSecondary,
    fontWeight: 'normal',
    marginTop: 8,
  },
});
