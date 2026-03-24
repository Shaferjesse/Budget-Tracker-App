import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { getTransactions } from '../utils/storage';
import { Transaction } from '../types';
import TransactionItem from '../components/TransactionItem';

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTransactions();
    setRefreshing(false);
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const recent = transactions.slice(0, 5);

  const fmt = (amount: number) =>
    `$${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#7C5CFC" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Budget</Text>
          <Text style={styles.subtitle}>Overview</Text>
        </View>

        {/* Balance Card */}
        <LinearGradient
          colors={['#7C5CFC', '#5B8AF7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.balanceCard}
        >
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
          <Text style={styles.balanceAmount}>
            {balance < 0 ? '-' : ''}{fmt(balance)}
          </Text>

          <View style={styles.balanceRow}>
            <View style={styles.balanceStat}>
              <Ionicons name="arrow-down-circle" size={16} color="#2DD4AA" />
              <Text style={styles.balanceStatLabel}>Income</Text>
              <Text style={styles.balanceStatAmount}>{fmt(totalIncome)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.balanceStat}>
              <Ionicons name="arrow-up-circle" size={16} color="#F87171" />
              <Text style={styles.balanceStatLabel}>Expenses</Text>
              <Text style={styles.balanceStatAmount}>{fmt(totalExpense)}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {recent.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="wallet-outline" size={52} color="#4A5568" />
              <Text style={styles.emptyText}>No transactions yet</Text>
              <Text style={styles.emptySubtext}>Tap Add to get started</Text>
            </View>
          ) : (
            recent.map((t) => (
              <TransactionItem key={t.id} transaction={t} onDelete={loadTransactions} />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0F1E' },
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 8 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#8892A4', marginTop: 2 },
  balanceCard: {
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  balanceLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  balanceAmount: {
    fontSize: 44,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 6,
    letterSpacing: -1,
  },
  balanceRow: {
    flexDirection: 'row',
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  balanceStat: { flex: 1, alignItems: 'center', gap: 4 },
  balanceStatLabel: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: '500' },
  balanceStatAmount: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  divider: { width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  section: { paddingHorizontal: 24, marginTop: 32, paddingBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginBottom: 16 },
  emptyState: { alignItems: 'center', paddingVertical: 48, gap: 8 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#8892A4' },
  emptySubtext: { fontSize: 13, color: '#4A5568' },
});
