import React, { useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/Screen';
import { FAB } from '@/components/FAB';
import { BottomSheet } from '@/components/BottomSheet';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { EmptyState } from '@/components/EmptyState';
import { useColors } from '@/hooks/useColors';
import { useData } from '@/contexts/DataContext';
import type { Site } from '@/types/khata';

export default function SitesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { sites, currentSiteId, switchSite, addSite, deleteSite } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [name, setName] = useState('');

  const sorted = [...sites].sort((a, b) => b.createdAt - a.createdAt);
  const canSave = name.trim().length > 0;

  const handleSave = () => {
    addSite(name);
    setName('');
    setSheetOpen(false);
    router.back();
  };

  const handleSwitch = (site: Site) => {
    if (Platform.OS !== 'web') Haptics.selectionAsync();
    switchSite(site.id);
    router.back();
  };

  const confirmDelete = (site: Site) => {
    if (sites.length <= 1) {
      Alert.alert('Nahi ho sakta', 'Kam se kam ek site zaroor honi chahiye.');
      return;
    }
    Alert.alert(
      'Site hataayein?',
      `"${site.name}" ke saare mazdoor, hazri, payment aur kharche ka data hamesha ke liye chala jaayega.`,
      [
        { text: 'Rehne do', style: 'cancel' },
        { text: 'Hataayein', style: 'destructive', onPress: () => deleteSite(site.id) },
      ],
    );
  };

  return (
    <Screen>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Saari Sites</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Har site ka hisaab alag-alag rehta hai
        </Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        scrollEnabled={sorted.length > 0}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState icon="map-pin" title="Koi site nahi hai" />}
        renderItem={({ item }) => {
          const active = item.id === currentSiteId;
          return (
            <Pressable
              onPress={() => handleSwitch(item)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: active ? colors.accent : colors.card,
                  borderColor: active ? colors.primary : colors.border,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <View style={[styles.iconWrap, { backgroundColor: active ? colors.primary : colors.secondary }]}>
                <Feather
                  name="map-pin"
                  size={18}
                  color={active ? colors.primaryForeground : colors.mutedForeground}
                />
              </View>
              <View style={styles.info}>
                <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
                  {item.name}
                </Text>
                {active && (
                  <Text style={[styles.activeLabel, { color: colors.primary }]}>Abhi chal raha hai</Text>
                )}
              </View>
              <Pressable hitSlop={10} onPress={() => confirmDelete(item)} style={styles.deleteBtn}>
                <Feather name="trash-2" size={16} color={colors.mutedForeground} />
              </Pressable>
            </Pressable>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      <FAB label="Nayi Site" onPress={() => setSheetOpen(true)} />

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title="Nayi Site Jodo">
        <FormField
          label="Site ka naam"
          placeholder="Jaise: Sharma Bhavan"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <PrimaryButton label="Jodo aur Shuru Karein" onPress={handleSave} disabled={!canSave} />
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
  },
  activeLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
  },
  deleteBtn: {
    padding: 6,
  },
});
