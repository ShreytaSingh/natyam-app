import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { ADAVUS } from '../data/natyamData';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

const LEVELS = ['All', 'Beginner', 'Intermediate'];

export default function AdavuLibraryScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const filteredAdavus = ADAVUS.filter((adavu) => {
    const matchesLevel = selectedLevel === 'All' || adavu.level === selectedLevel;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      adavu.name.toLowerCase().includes(q) ||
      adavu.tala.toLowerCase().includes(q) ||
      adavu.bols.toLowerCase().includes(q);
    return matchesLevel && matchesQuery;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Adavu Audio Library"
          subtitle="13 guided audio recordings"
          rightText="Courses"
          onRightPress={() => navigation.navigate('Courses')}
        />

        {/* Search Input */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.textSecondary} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search adavu audio or bols..."
            placeholderTextColor={COLORS.textSecondary}
            style={styles.searchInput}
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        {/* Filter Chips */}
        <View style={styles.chipRow}>
          {LEVELS.map((level) => {
            const active = selectedLevel === level;
            return (
              <Pressable
                key={level}
                onPress={() => setSelectedLevel(level)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{level}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionKicker}>AUDIO ADAVU TRACKS</Text>
          <Text style={styles.sectionHeading}>Listen & Practice in 3 Speeds</Text>
        </View>

        {filteredAdavus.map((adavu) => (
          <Pressable
            key={adavu.id}
            onPress={() => navigation.navigate('AdavuDetail', { adavu })}
            style={({ pressed }) => [styles.adavuCard, pressed && styles.pressed]}
          >
            <View style={styles.trackBadge}>
              <Text style={styles.trackNum}>{adavu.trackNumber}</Text>
            </View>
            <View style={styles.adavuInfo}>
              <Text style={styles.adavuTitle}>{adavu.name}</Text>
              <Text style={styles.adavuSub}>
                {adavu.level} • {adavu.tala} • 3 Speeds
              </Text>
              <Text style={styles.adavuBols}>{adavu.bols}</Text>
            </View>
            <View style={styles.audioPill}>
              <Ionicons name="volume-high" size={18} color={COLORS.primary} />
            </View>
          </Pressable>
        ))}

        {filteredAdavus.length === 0 ? (
          <Text style={styles.emptyText}>No adavu audio tracks match "{searchQuery}".</Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.textOnPrimary,
  },
  sectionHeader: {
    marginBottom: SPACING.md,
  },
  sectionKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.accent,
  },
  sectionHeading: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  adavuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: {
    opacity: 0.85,
  },
  trackBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  trackNum: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  adavuInfo: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  adavuTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  adavuSub: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  adavuBols: {
    marginTop: 5,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.primary,
  },
  audioPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginVertical: SPACING.lg,
  },
});
