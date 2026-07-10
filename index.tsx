import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/Screen';
import { LabourCard } from '@/components/LabourCard';
import { EmptyState } from '@/components/EmptyState';
import { FAB } from '@/components/FAB';
import { BottomSheet } from '@/components/BottomSheet';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';

export default function LabourScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { allLabourStats, addLabour } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [name, setName] = useState('');
  const [wage, setWage] = useState('');

  const sorted = [...allLabourStats].sort((a, b) => a.labour.name.localeCompare(b.labour.name));

  const canSave = name.trim().length > 0 && Number(wage) > 0;

  const handleSave = () => {
    addLabour(name, Number(wage));
    setName('');
    setWage('');
    setSheetOpen(false);
  };

  return (
    <Screen>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Mazdoor</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {sorted.length} mazdoor jude hain
        </Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.labour.id}
        scrollEnabled={sorted.length > 0}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="user-plus"
            title="Koi mazdoor nahi jode gaye"
            subtitle={'Neeche + button dabakar\napna pehla mazdoor jodo.'}
          />
        }
        renderItem={({ item }) => (
          <LabourCard stats={item} onPress={() => router.push(`/labour/${item.labour.id}`)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      <FAB label="Mazdoor Jodo" onPress={() => setSheetOpen(true)} />

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title="Naya Mazdoor Jodo">
        <FormField
          label="Mazdoor ka naam"
          placeholder="Jaise: Ramesh Kumar"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <FormField
          label="Din ki mazdoori (Rs.)"
          placeholder="Jaise: 600"
          value={wage}
          onChangeText={(t) => setWage(t.replace(/[^0-9]/g, ''))}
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
