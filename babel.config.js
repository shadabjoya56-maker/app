import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { PaymentRow } from '@/components/PaymentRow';
import { EmptyState } from '@/components/EmptyState';
import { BottomSheet } from '@/components/BottomSheet';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AmountText } from '@/components/AmountText';
import { StatusPill } from '@/components/StatusPill';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';
import { todayISO } from '@/utils/format';

export default function LabourDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { getLabourStats, getPaymentsForLabour, addPayment, deletePayment, deleteLabour } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const stats = getLabourStats(id);

  if (!stats) {
    return (
      <Screen>
        <EmptyState icon="user-x" title="Mazdoor nahi mila" />
      </Screen>
    );
  }

  const { labour, presentDays, halfDays, absentDays, totalEarned, totalPaid, balance } = stats;
  const isDue = balance > 0.5;
  const isSettled = Math.abs(balance) < 0.5;
  const paymentList = getPaymentsForLabour(labour.id);

  const canSave = Number(amount) > 0;

  const handleSave = () => {
    addPayment(labour.id, Number(amount), todayISO(), note);
    setAmount('');
    setNote('');
    setSheetOpen(false);
  };

  const confirmDeleteLabour = () => {
    Alert.alert(
      'Mazdoor hataayein?',
      `${labour.name} ki poori hazri aur payment history bhi chali jaayegi.`,
      [
        { text: 'Rehne do', style: 'cancel' },
        {
          text: 'Hataayein',
          style: 'destructive',
          onPress: () => {
            deleteLabour(labour.id);
            router.back();
          },
        },
      ],
    );
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={[styles.avatarText, { color: colors.accentForeground }]}>
              {labour.name.trim().charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: colors.foreground }]}>{labour.name}</Text>
            <Text style={[styles.wage, { color: colors.mutedForeground }]}>
              {'\u20b9'}
              {labour.dailyWage} / din
            </Text>
          </View>
          <StatusPill
            label={isSettled ? 'Poora hisaab' : isDue ? 'Baaki hai' : 'Zyada diya'}
            tone={isSettled ? 'muted' : isDue ? 'destructive' : 'success'}
          />
        </View>

        <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
          <Text style={[styles.balanceLabel, { color: colors.primaryForeground }]}>Baaki Paisa</Text>
          <AmountText value={Math.abs(balance)} size={38} color={colors.primaryForeground} />
        </View>

        <View style={styles.statRow}>
          <MiniStat label="Kul Mazdoori" value={totalEarned} colorHex={colors.foreground} />
          <MiniStat label="Diya Gaya" value={totalPaid} colorHex={colors.success} />
        </View>

        <View style={[styles.attRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <AttStat label="Hazir" value={presentDays} color={colors.success} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <AttStat label="Aadha" value={halfDays} color={colors.warning} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <AttStat label="Gair-hazir" value={absentDays} color={colors.destructive} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Payment History</Text>
        </View>

        {paymentList.length === 0 ? (
          <EmptyState icon="credit-card" title="Abhi koi payment nahi hui" />
        ) : (
          <View style={{ gap: 10 }}>
            {paymentList.map((p) => (
              <PaymentRow key={p.id} payment={p} onDelete={() => deletePayment(p.id)} />
            ))}
          </View>
        )}

        <PrimaryButton label="Payment Do" onPress={() => setSheetOpen(true)} />
        <PrimaryButton label="Mazdoor Hataayein" onPress={confirmDeleteLabour} variant="secondary" />
      </ScrollView>

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title={`${labour.name} ko Payment`}>
        <FormField
          label="Rakam (Rs.)"
          placeholder="Jaise: 1000"
          value={amount}
          onChangeText={(t) => setAmount(t.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
        />
        <FormField
          label="Note (optional)"
          placeholder="Jaise: Advance"
          value={note}
          onChangeText={setNote}
        />
        <PrimaryButton label="Payment Darj Karein" onPress={handleSave} disabled={!canSave} />
      </BottomSheet>
    </Screen>
  );
}

function MiniStat({ label, value, colorHex }: { label: string; value: number; colorHex: string }) {
  const colors = useColors();
  return (
    <View style={[styles.miniStat, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.miniStatLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <AmountText value={value} size={19} color={colorHex} />
    </View>
  );
}

function AttStat({ label, value, color }: { label: string; value: number; color: string }) {
  const colors = useColors();
  return (
    <View style={styles.attStat}>
      <Text style={[styles.attValue, { color }]}>{value}</Text>
      <Text style={[styles.attLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 60,
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 22,
  },
  name: {
    fontFamily: 'PlusJakartaSans_800ExtraBold' as any,
    fontSize: 20,
  },
  wage: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
    marginTop: 2,
  },
  balanceCard: {
    borderRadius: 24,
    padding: 22,
    gap: 4,
  },
  balanceLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    opacity: 0.9,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  miniStat: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  miniStatLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 12,
  },
  attRow: {
    flexDirection: 'row',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  attStat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  attValue: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 20,
  },
  attLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
  },
  divider: {
    width: 1,
  },
  sectionHeader: {
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 17,
  },
});
