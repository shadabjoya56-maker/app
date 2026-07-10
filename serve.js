import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import type { AttendanceStatus, Labour } from '@/types/khata';

const OPTIONS: { key: AttendanceStatus; label: string }[] = [
  { key: 'present', label: 'Hazir' },
  { key: 'half', label: 'Aadha' },
  { key: 'absent', label: 'Gair-hazir' },
];

export function AttendanceToggle({
  labour,
  status,
  onChange,
}: {
  labour: Labour;
  status?: AttendanceStatus;
  onChange: (status: AttendanceStatus) => void;
}) {
  const colors = useColors();

  const toneFor = (key: AttendanceStatus) => {
    if (key === 'present') return colors.success;
    if (key === 'half') return colors.warning;
    return colors.destructive;
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
        <Text style={[styles.avatarText, { color: colors.accentForeground }]}>
          {labour.name.trim().charAt(0).toUpperCase() || '?'}
        </Text>
      </View>
      <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
        {labour.name}
      </Text>
      <View style={styles.options}>
        {OPTIONS.map((opt) => {
          const active = status === opt.key;
          const tone = toneFor(opt.key);
          return (
            <Pressable
              key={opt.key}
              testID={`attendance-${labour.id}-${opt.key}`}
              onPress={() => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onChange(opt.key);
              }}
              style={({ pressed }) => [
                styles.optionBtn,
                {
                  backgroundColor: active ? tone : colors.secondary,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.optionLabel,
                  { color: active ? colors.primaryForeground : colors.mutedForeground },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
  },
  name: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  optionBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
  },
});
