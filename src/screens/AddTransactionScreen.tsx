import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { addTransaction } from '../utils/storage';
import { Transaction, TransactionType, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../types';

export default function AddTransactionScreen() {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const accentColor = type === 'expense' ? '#F87171' : '#2DD4AA';

  const reset = () => {
    setAmount('');
    setCategory('');
    setNote('');
  };

  const handleSave = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount.');
      return;
    }
    if (!category) {
      Alert.alert('Select Category', 'Please select a category.');
      return;
    }

    setLoading(true);
    const transaction: Transaction = {
      id: Date.now().toString(),
      type,
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toISOString(),
    };

    await addTransaction(transaction);
    reset();
    setLoading(false);
    Alert.alert('✓ Saved', 'Transaction added successfully.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Add Transaction</Text>
          </View>

          {/* Type Toggle */}
          <View style={styles.toggle}>
            <TouchableOpacity
              style={[styles.toggleBtn, type === 'expense' && { backgroundColor: '#F87171' }]}
              onPress={() => { setType('expense'); setCategory(''); }}
            >
              <Ionicons
                name="arrow-up-circle"
                size={16}
                color={type === 'expense' ? '#fff' : '#8892A4'}
              />
              <Text style={[styles.toggleText, type === 'expense' && styles.toggleTextActive]}>
                Expense
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, type === 'income' && { backgroundColor: '#2DD4AA' }]}
              onPress={() => { setType('income'); setCategory(''); }}
            >
              <Ionicons
                name="arrow-down-circle"
                size={16}
                color={type === 'income' ? '#fff' : '#8892A4'}
              />
              <Text style={[styles.toggleText, type === 'income' && styles.toggleTextActive]}>
                Income
              </Text>
            </TouchableOpacity>
          </View>

          {/* Amount */}
          <View style={styles.amountContainer}>
            <Text style={[styles.currencySymbol, { color: accentColor }]}>$</Text>
            <TextInput
              style={[styles.amountInput, { color: accentColor }]}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor="#2A3545"
              maxLength={10}
            />
          </View>

          {/* Category */}
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryBtn,
                  category === cat && { backgroundColor: accentColor, borderColor: accentColor },
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.categoryText, category === cat && styles.categoryTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Note */}
          <Text style={styles.label}>Note (optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="Add a note..."
            placeholderTextColor="#8892A4"
            multiline
            maxLength={100}
          />

          {/* Save */}
          <TouchableOpacity
            style={[styles.saveBtn, { backgroundColor: accentColor }]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveBtnText}>{loading ? 'Saving...' : 'Save Transaction'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0F1E' },
  container: { flex: 1, backgroundColor: '#0A0F1E', padding: 24 },
  header: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  toggle: {
    flexDirection: 'row',
    backgroundColor: '#131929',
    borderRadius: 16,
    padding: 4,
    marginBottom: 32,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  toggleText: { fontSize: 14, fontWeight: '600', color: '#8892A4' },
  toggleTextActive: { color: '#FFFFFF' },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  currencySymbol: { fontSize: 36, fontWeight: '700', marginRight: 4 },
  amountInput: { fontSize: 56, fontWeight: '800', letterSpacing: -2, minWidth: 120 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8892A4',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 32 },
  categoryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E2A3A',
    backgroundColor: '#131929',
  },
  categoryText: { fontSize: 13, fontWeight: '600', color: '#8892A4' },
  categoryTextActive: { color: '#FFFFFF' },
  noteInput: {
    backgroundColor: '#131929',
    borderRadius: 16,
    padding: 16,
    color: '#FFFFFF',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#1E2A3A',
    marginBottom: 32,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  saveBtn: { borderRadius: 20, paddingVertical: 18, alignItems: 'center', marginBottom: 40 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
