import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/Screen';
import { StatCard } from '@/components/StatCard';
import { AmountText } from '@/components/AmountText';
import { EmptyState } from '@/components/EmptyState';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { labourList, expenses, totals, todaySummary, isLoaded, currentSite, sites } = useData();

  const hasData = labourList.length > 0 || expenses.length > 0;

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>Namaste, Thekedar ji</Text>
            <Text style={[styles.appName, { color: colors.foreground }]}>ThekedarKhata</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Feather name="tool" size={20} color={colors.primaryForeground} />
          </View>
        </View>

        <Pressable
          onPress={() => router.push('/sites')}
          style={({ pressed }) => [
            styles.sitePill,
            { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Feather name="map-pin" size={16} color={colors.primary} />
          <Text style={[styles.sitePillText, { color: colors.foreground }]} numberOfLines={1}>
            {currentSite?.name ?? 'Site chunein'}
          </Text>
          {sites.length > 1 && (
            <Text style={[styles.sitePillCount, { color: colors.mutedForeground }]}>
              +{sites.length - 1} aur
            </Text>
          )}
          <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
        </Pressable>

        {!isLoaded ? null : !hasData ? (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, marginTop: 24 }]}>
            <EmptyState
              icon="clipboard"
              title="Shuruaat karein"
              subtitle={'Pehle Mazdoor tab me jaake apne mazdoor jodo,\nphir Hazri aur Kharcha darj karna shuru karein.'}
            />
          </View>
        ) : (
          <>
            <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
              <Text style={[styles.heroLabel, { color: colors.primaryForeground }]}>Kul Kharch (Project)</Text>
              <AmountText
                value={totals.kulKharch}
                size={40}
                color={colors.primaryForeground}
              />
              <Text style={[styles.heroSub, { color: colors.primaryForeground }]}>
                Mazdoori + Saman ka poora kharcha
              </Text>
            </View>

            <View style={styles.row}>
              <StatCard icon="users" label="Mazdoori" value={totals.totalLabourCost} tint={colors.primary} />
              <StatCard icon="package" label="Saman Kharcha" value={totals.totalMaterialCost} tint={colors.warning} />
            </View>

            <View style={styles.row}>
              <StatCard icon="check-circle" label="Diya Gaya" value={totals.totalPaidToLabour} tint={colors.success} />
              <StatCard
                icon="alert-circle"
                label="Baaki Paisa"
                value={Math.max(totals.totalBalanceDue, 0)}
                tint={colors.destructive}
              />
            </View>

            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Aaj ki Hazri</Text>
            <View style={[styles.todayCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TodayStat label="Hazir" value={todaySummary.present} color={colors.success} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <TodayStat label="Aadha" value={todaySummary.half} color={colors.warning} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <TodayStat label="Gair-hazir" value={todaySummary.absent} color={colors.destructive} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <TodayStat label="Baaki" value={todaySummary.unmarked} color={colors.mutedForeground} />
            </View>

            {labourList.length > 0 && (
              <Text
                onPress={() => router.push('/(tabs)/hazri')}
                style={[styles.linkText, { color: colors.primary }]}
              >
                Hazri lagayein &rarr;
              </Text>
            )}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

function TodayStat({ label, value, color }: { label: string; value: number; color: string }) {
  const colors = useColors();
  return (
    <View style={styles.todayStat}>
      <Text style={[styles.todayValue, { color }]}>{value}</Text>
      <Text style={[styles.todayLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 140,
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
  },
  appName: {
    fontFamily: 'PlusJakartaSans_800ExtraBold' as any,
    fontSize: 26,
    marginTop: 2,
  },
  badge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sitePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  sitePillText: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 15,
  },
  sitePillCount: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 12,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
  },
  heroCard: {
    borderRadius: 26,
    padding: 24,
    gap: 6,
  },
  heroLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    opacity: 0.9,
  },
  heroSub: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 13,
    opacity: 0.85,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 17,
    marginTop: 4,
  },
  todayCard: {
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
  },
  todayStat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  todayValue: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 22,
  },
  todayLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
  },
  divider: {
    width: 1,
    height: 32,
  },
  linkText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 4,
  },
});
