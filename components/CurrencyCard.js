import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function CurrencyCard({ code, symbol, amount, flag }) {
  const { theme } = useTheme();
  const isUSD = code === 'USD';
  const styles = createStyles(theme);
  
  return (
    <Pressable 
      style={[
        styles.container,
        isUSD ? styles.containerPrimary : styles.containerSecondary,
      ]}
    >
      <View style={styles.flagContainer}>
        <Text style={styles.flag}>{flag}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.code, isUSD && styles.textLight]}>{code}</Text>
        <Text style={[styles.amount, isUSD && styles.textLight]}>
          {symbol}{amount.toFixed(2)}
        </Text>
      </View>
    </Pressable>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  containerPrimary: {
    backgroundColor: theme.primary,
  },
  containerSecondary: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
  },
  flagContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flag: {
    fontSize: 16,
  },
  textContainer: {
    marginLeft: 8,
  },
  code: {
    fontSize: 12,
    color: theme.textSecondary,
    fontWeight: 'normal',
  },
  amount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.text,
  },
  textLight: {
    color: '#fff',
  },
});
