import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { AmountText } from '@/components/AmountText';
import type { LabourStats } from '@/types/khata';

export function LabourCard({
  stats,
  onPress,
}: {
  stats: LabourStats;
  onPress: () => void;
}) {
  const colors = useColors();
  const { labour, balance, presentDays, halfDays, absentDays } = stats;
  const isDue = balance > 0.5;
  const isSettled = Math.abs(balance) < 0.5;

  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== 'web') Haptics.selectionAsync();
        onPress();
      }}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
        <Text style={[styles.avatarText, { color: colors.accentForeground }]}>
          {labour.name.trim().charAt(0).toUpperCase() || '?'}
        </Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
          {labour.name}
        </Text>
        <Text style={[styles.meta, { color: colors.mutedForeground }]}>
          {presentDays} Hazri &middot; {halfDays} Aadha &middot; {absentDays} Gair-hazri
        </Text>
      </View>
      <View style={styles.right}>
        <AmountText
          value={Math.abs(balance)}
          size={16}
          color={isSettled ? colors.mutedForeground : isDue ? colors.destructive : colors.success}
        />
        <Text
          style={[
            styles.balanceLabel,
            { color: isSettled ? colors.mutedForeground : isDue ? colors.destructive : colors.success },
          ]}
        >
          {isSettled ? 'Poora hisaab' : isDue ? 'Baaki' : 'Zyada diya'}
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
  },
  meta: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 12,
  },
  right: {
    alignItems: 'flex-end',
    gap: 2,
  },
  balanceLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
  },
});
