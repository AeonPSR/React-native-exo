import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Vibration,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import CurrencyCard from '../components/CurrencyCard';
import ActionButton from '../components/ActionButton';
import TransactionItem from '../components/TransactionItem';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';
import StorageService from '../services/StorageService';

const DEFAULT_TRANSACTIONS = [
  {
    id: '1',
    type: 'conversion',
    title: 'Conversion',
    time: '16:35 PM',
    amounts: [
      { value: 1014.902, currency: '¥', positive: true },
      { value: 140.00, currency: '$', positive: false },
    ],
  },
  {
    id: '2',
    type: 'transfer',
    title: 'Transfer',
    time: '15:20 PM',
    amounts: [
      { value: 253.62, currency: '¥', positive: false },
    ],
  },
  {
    id: '3',
    type: 'topup',
    title: 'Balance top-up',
    time: '14:16 PM',
    amounts: [
      { value: 100.00, currency: '$', positive: true },
    ],
  },
];

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const [balance, setBalance] = useState({ usd: 150.56, cny: 246.63 });
  const [transactions, setTransactions] = useState(DEFAULT_TRANSACTIONS);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const savedBalance = await StorageService.getBalance();
    setBalance(savedBalance);
    
    const savedTransactions = await StorageService.getTransactions();
    if (savedTransactions.length > 0) {
      setTransactions(savedTransactions);
    } else {
      await StorageService.saveTransactions(DEFAULT_TRANSACTIONS);
    }
  };

  const handleAddMoney = async () => {
    Vibration.vibrate(50);
    
    const amount = 50;
    const newBalance = { ...balance, usd: balance.usd + amount };
    setBalance(newBalance);
    await StorageService.saveBalance(newBalance);
    
    const newTransaction = await StorageService.addTransaction({
      type: 'topup',
      title: 'Balance top-up',
      amounts: [{ value: amount, currency: '$', positive: true }],
    });
    
    setTransactions([newTransaction, ...transactions]);
    Alert.alert('Success', `Added $${amount} to your balance!`);
  };

  const handleSend = () => {
    Vibration.vibrate(50);
    Alert.alert('Send Money', 'This feature would open a send money modal');
  };

  const handleConvert = () => {
    Vibration.vibrate(50);
    Alert.alert('Convert', 'This feature would open a currency conversion modal');
  };

  const handleMore = () => {
    Vibration.vibrate(50);
    Alert.alert('More Options', 'Additional options would appear here');
  };

  const styles = createStyles(theme);
  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.headerIcon}>
            <Ionicons name="person-outline" size={20} color={theme.text} />
          </Pressable>
          <Text style={styles.headerTitle}>My Wallet</Text>
          <ThemeToggle />
        </View>

        {/* Currency Cards */}
        <View style={styles.currencyContainer}>
          <CurrencyCard
            code="USD"
            symbol="$"
            amount={balance.usd}
            flag="🇺🇸"
          />
          <CurrencyCard
            code="CNY"
            symbol="¥"
            amount={balance.cny}
            flag="🇨🇳"
          />
        </View>

        {/* Balance */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Balance</Text>
          <Text style={styles.balanceAmount}>${balance.usd.toFixed(2)}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <ActionButton iconName="add" label="Add" primary onPress={handleAddMoney} />
          <ActionButton iconName="arrow-up" label="Send" onPress={handleSend} />
          <ActionButton iconName="swap-horizontal" label="Convert" onPress={handleConvert} />
          <ActionButton iconName="ellipsis-horizontal" label="More" onPress={handleMore} />
        </View>

        {/* Transactions */}
        <View style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transactionsTitle}>Transactions</Text>
            <Pressable onPress={() => navigation.navigate('Transactions')}>
              <Text style={styles.viewAllText}>View all</Text>
            </Pressable>
          </View>

          {transactions.slice(0, 5).map((transaction) => (
            <TransactionItem
              key={transaction.id}
              type={transaction.type}
              title={transaction.title}
              time={transaction.time}
              amounts={transaction.amounts}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surface,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  currencyContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  balanceContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  balanceLabel: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.text,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  transactionsContainer: {
    backgroundColor: theme.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 100,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  transactionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  viewAllText: {
    fontSize: 14,
    color: theme.textSecondary,
    backgroundColor: theme.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
