import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { AmountText } from '@/components/AmountText';

export function StatCard({
  icon,
  label,
  value,
  tint,
  size = 'normal',
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: number;
  tint?: string;
  size?: 'normal' | 'large';
}) {
  const colors = useColors();
  const accentColor = tint ?? colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.headerRow}>
        <View style={[styles.iconWrap, { backgroundColor: accentColor + '1A' }]}>
          <Feather name={icon} size={16} color={accentColor} />
        </View>
        <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
      </View>
      <AmountText value={value} size={size === 'large' ? 30 : 21} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
  },
});
