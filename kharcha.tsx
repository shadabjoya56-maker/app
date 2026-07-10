import React, { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/Screen';
import { AttendanceToggle } from '@/components/AttendanceToggle';
import { EmptyState } from '@/components/EmptyState';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';
import { addDaysISO, formatDateLabel, todayISO } from '@/utils/format';
import type { AttendanceStatus } from '@/types/khata';

export default function HazriScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { labourList, getAttendanceForDate, setAttendance } = useData();
  const [date, setDate] = useState(todayISO());

  const attendanceMap = getAttendanceForDate(date);
  const isToday = date === todayISO();

  const changeDate = (delta: number) => {
    if (Platform.OS !== 'web') Haptics.selectionAsync();
    setDate((d) => addDaysISO(d, delta));
  };

  return (
    <Screen>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Hazri</Text>
        <View style={[styles.dateBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Pressable onPress={() => changeDate(-1)} style={styles.dateArrow} hitSlop={10}>
            <Feather name="chevron-left" size={22} color={colors.foreground} />
          </Pressable>
          <Pressable
            onPress={() => setDate(todayISO())}
            style={styles.dateLabelWrap}
          >
            <Text style={[styles.dateLabel, { color: colors.foreground }]}>{formatDateLabel(date)}</Text>
            {!isToday && (
              <Text style={[styles.todayLink, { color: colors.primary }]}>Aaj par jaayein</Text>
            )}
          </Pressable>
          <Pressable onPress={() => changeDate(1)} style={styles.dateArrow} hitSlop={10}>
            <Feather name="chevron-right" size={22} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={labourList}
        keyExtractor={(item) => item.id}
        scrollEnabled={labourList.length > 0}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="users"
            title="Koi mazdoor nahi hai"
            subtitle={'Mazdoor tab me jaake pehle\nmazdoor ka naam jodo.'}
          />
        }
        renderItem={({ item }) => (
          <AttendanceToggle
            labour={item}
            status={attendanceMap[item.id] as AttendanceStatus | undefined}
            onChange={(status) => setAttendance(item.id, date, status)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 14,
  },
  title: {
    fontFamily: 'PlusJakartaSans_800ExtraBold' as any,
    fontSize: 24,
  },
  dateBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dateArrow: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateLabelWrap: {
    alignItems: 'center',
    gap: 2,
  },
  dateLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
  },
  todayLink: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 140,
  },
});
