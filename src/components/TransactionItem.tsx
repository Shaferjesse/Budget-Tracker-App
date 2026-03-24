import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Transaction } from '../types';
import { deleteTransaction } from '../utils/storage';

const CATEGORY_ICONS: Record<string, any> = {
  Food: 'fast-food',
  Transport: 'car',
  Shopping: 'bag',
  Bills: 'receipt',
  Entertainment: 'game-controller',
  Health: 'medical',
  Other: 'ellipsis-horizontal',
  Salary: 'briefcase',
  Freelance: 'laptop',
  Investment: 'trending-up',
  Gift: 'gift',
};

interface Props {
  transaction: Transaction;
  onDelete: () => void;
}

export default function TransactionItem({ transaction, onDelete }: Props) {
  const isExpense = transaction.type === 'expense';
  const color = isExpense ? '#F87171' : '#2DD4AA';
  const iconName = CATEGORY_ICONS[transaction.category] || 'ellipsis-horizontal';

  const date = new Date(transaction.date);
  const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const handleDelete = () => {
    Alert.alert('Delete Transaction', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteTransaction(transaction.id);
          onDelete();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.iconBox, { backgroundColor: `${color}22` }]}>
        <Ionicons name={iconName} size={18} color={color} />
      </View>
      <View style={styles.info}>
        <Text style={styles.category}>{transaction.category}</Text>
        <Text style={styles.note} numberOfLines={1}>
          {transaction.note || formattedDate}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, { color }]}>
          {isExpense ? '-' : '+'}$
          {transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={14} color="#4A5568" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131929',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1E2A3A',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: { flex: 1 },
  category: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  note: { fontSize: 12, color: '#8892A4', marginTop: 2 },
  right: { alignItems: 'flex-end', gap: 6 },
  amount: { fontSize: 16, fontWeight: '700' },
  deleteBtn: { padding: 2 },
});
