import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';

export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: 'success' | 'destructive' | 'warning' | 'muted';
}) {
  const colors = useColors();
  const map = {
    success: { bg: colors.successMuted, fg: colors.success },
    destructive: { bg: colors.destructiveMuted, fg: colors.destructive },
    warning: { bg: colors.warningMuted, fg: colors.warning },
    muted: { bg: colors.secondary, fg: colors.mutedForeground },
  } as const;
  const c = map[tone];
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }]}>
      <Text style={[styles.label, { color: c.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 12,
  },
});
