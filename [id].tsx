import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/Screen';
import { ExpenseRow } from '@/components/ExpenseRow';
import { EmptyState } from '@/components/EmptyState';
import { FAB } from '@/components/FAB';
import { BottomSheet } from '@/components/BottomSheet';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AmountText } from '@/components/AmountText';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';
import { todayISO } from '@/utils/format';

export default function KharchaScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { expenses, addExpense, deleteExpense, totals } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [item, setItem] = useState('');
  const [qty, setQty] = useState('1');
  const [price, setPrice] = useState('');

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));
  const canSave = item.trim().length > 0 && Number(qty) > 0 && Number(price) > 0;

  const handleSave = () => {
    addExpense(item, Number(qty), Number(price), todayISO());
    setItem('');
    setQty('1');
    setPrice('');
    setSheetOpen(false);
  };

  const confirmDelete = (id: string) => {
    Alert.alert('Kharcha hataayein?', 'Ye entry hamesha ke liye chali jaayegi.', [
      { text: 'Rehne do', style: 'cancel' },
      { text: 'Hataayein', style: 'destructive', onPress: () => deleteExpense(id) },
    ]);
  };

  return (
    <Screen>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.foreground }]}>Hitech</Text>
          <AmountText value={totals.totalMaterialCost} size={20} color={colors.warning} />
        </View>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Saman ka kul kharcha</Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(e) => e.id}
        scrollEnabled={sorted.length > 0}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="shopping-bag"
            title="Koi kharcha darj nahi hai"
            subtitle={'Saman ka naam, quantity aur\nkeemat + button se jodo.'}
          />
        }
        renderItem={({ item }) => (
          <ExpenseRow expense={item} onDelete={() => confirmDelete(item.id)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      <FAB label="Kharcha Jodo" onPress={() => setSheetOpen(true)} />

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title="Naya Kharcha Jodo">
        <FormField
          label="Saman ka naam"
          placeholder="Jaise: Cement Bag"
          value={item}
          onChangeText={setItem}
          autoCapitalize="words"
        />
        <FormField
          label="Quantity"
          placeholder="Jaise: 10"
          value={qty}
          onChangeText={(t) => setQty(t.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
        />
        <FormField
          label="Ek unit ki keemat (Rs.)"
          placeholder="Jaise: 380"
          value={price}
          onChangeText={(t) => setPrice(t.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
        />
        <PrimaryButton label="Jodo" onPress={handleSave} disabled={!canSave} />
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'PlusJakartaSans_800ExtraBold' as any,
    fontSize: 24,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 140,
  },
});
