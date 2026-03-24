import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction } from '../types';

const STORAGE_KEY = '@budget_tracker_transactions';

export const getTransactions = async (): Promise<Transaction[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveTransactions = async (transactions: Transaction[]): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export const addTransaction = async (transaction: Transaction): Promise<Transaction[]> => {
  const existing = await getTransactions();
  const updated = [transaction, ...existing];
  await saveTransactions(updated);
  return updated;
};

export const deleteTransaction = async (id: string): Promise<Transaction[]> => {
  const existing = await getTransactions();
  const updated = existing.filter((t) => t.id !== id);
  await saveTransactions(updated);
  return updated;
};
