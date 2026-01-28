import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const ICONS = {
  conversion: 'swap-horizontal',
  transfer: 'arrow-up',
  topup: 'add',
};

export default function TransactionItem({ type, title, time, amounts }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={ICONS[type] || 'ellipse'} size={20} color={theme.secondaryText} />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>

      <View style={styles.amounts}>
        {amounts.map((amount, index) => (
          <Text
            key={index}
            style={[
              styles.amount,
              amount.positive ? styles.amountPositive : styles.amountNegative,
            ]}
          >
            {amount.positive ? '+' : '−'} {amount.currency}
            {amount.value.toFixed(amount.value % 1 === 0 ? 2 : 3)}
          </Text>
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 4,
  },
  time: {
    fontSize: 13,
    color: theme.secondaryText,
  },
  amounts: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  amountPositive: {
    color: '#22c55e',
  },
  amountNegative: {
    color: '#ef4444',
  },
});
