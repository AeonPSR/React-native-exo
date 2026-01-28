import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  BALANCE: '@wallet_balance',
  TRANSACTIONS: '@wallet_transactions',
  THEME: '@wallet_theme',
};

const StorageService = {
  // Balance
  async getBalance() {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.BALANCE);
      return value ? JSON.parse(value) : { usd: 150.56, cny: 246.63 };
    } catch (error) {
      console.error('Error getting balance:', error);
      return { usd: 150.56, cny: 246.63 };
    }
  },

  async saveBalance(balance) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.BALANCE, JSON.stringify(balance));
    } catch (error) {
      console.error('Error saving balance:', error);
    }
  },

  // Transactions
  async getTransactions() {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return value ? JSON.parse(value) : [];
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  },

  async saveTransactions(transactions) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch (error) {
      console.error('Error saving transactions:', error);
    }
  },

  async addTransaction(transaction) {
    try {
      const transactions = await this.getTransactions();
      const newTransaction = {
        ...transaction,
        id: Date.now().toString(),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      transactions.unshift(newTransaction);
      await this.saveTransactions(transactions);
      return newTransaction;
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  },

  // Theme
  async getTheme() {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
      return value || 'system';
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'system';
    }
  },

  async saveTheme(theme) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  },
};

export default StorageService;
