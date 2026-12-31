import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

const VIEW_MODES = [
  { id: 'both', label: 'Lyrics + Translation' },
  { id: 'lyrics', label: 'Lyrics Only' },
  { id: 'translation', label: 'Translation Only' },
];

export default function SongDetailScreen({ route, navigation }) {
  const { songId } = route.params;
  const { songs, toggleSongFavorite } = useAppContext();
  const [viewMode, setViewMode] = useState('both');

  const song = songs.find((item) => item.id === songId) || songs[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title={song.title}
          subtitle={`${song.composer} • ${song.language}`}
          onBack={() => navigation.goBack()}
          rightText={song.favorite ? 'Saved' : 'Save'}
          onRightPress={() => toggleSongFavorite(song.id)}
        />

        {/* Raga & Tala Card */}
        <View style={styles.metaCard}>
          <View style={styles.metaTopRow}>
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeLabel}>RAGA</Text>
              <Text style={styles.metaBadgeValue}>{song.raga}</Text>
            </View>
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeLabel}>TALA</Text>
              <Text style={styles.metaBadgeValue}>{song.tala}</Text>
            </View>
          </View>

          <View style={styles.scaleBox}>
            <Text style={styles.scaleLine}>
              <Text style={styles.scaleKey}>Arohanam: </Text>
              {song.arohanam}
            </Text>
            <Text style={styles.scaleLine}>
              <Text style={styles.scaleKey}>Avarohanam: </Text>
              {song.avarohanam}
            </Text>
          </View>

          <Pressable
            onPress={() => toggleSongFavorite(song.id)}
            style={styles.favoritePill}
          >
            <Ionicons
              name={song.favorite ? 'heart' : 'heart-outline'}
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.favoritePillText}>
              {song.favorite ? 'Saved in Favorites' : 'Add to Favorites'}
            </Text>
          </Pressable>
        </View>

        {/* View Mode Selector */}
        <View style={styles.modeRow}>
          {VIEW_MODES.map((mode) => {
            const active = viewMode === mode.id;
            return (
              <Pressable
                key={mode.id}
                onPress={() => setViewMode(mode.id)}
                style={[styles.modeChip, active && styles.modeChipActive]}
              >
                <Text style={[styles.modeChipText, active && styles.modeChipTextActive]}>
                  {mode.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Lyrics & English Translation Sections */}
        {song.sections.map((section) => (
          <View key={section.part} style={styles.sectionCard}>
            <Text style={styles.partTitle}>{section.part}</Text>

            {viewMode !== 'translation' ? (
              <View style={styles.lyricsBlock}>
                <Text style={styles.blockLabel}>LYRICS</Text>
                <Text style={styles.lyricsText}>{section.lyrics}</Text>
              </View>
            ) : null}

            {viewMode !== 'lyrics' ? (
              <View style={styles.translationBlock}>
                <Text style={styles.blockLabel}>ENGLISH TRANSLATION</Text>
                <Text style={styles.translationText}>{section.translation}</Text>
              </View>
            ) : null}
          </View>
        ))}

        <Text style={styles.sourceNote}>
          Lyrics, raga, tala, and translation curated for study (inspired by karnatik.com).
        </Text>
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
  metaCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  metaTopRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  metaBadge: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
  },
  metaBadgeLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.accent,
  },
  metaBadgeValue: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  scaleBox: {
    backgroundColor: 'rgba(255, 249, 242, 0.1)',
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  scaleLine: {
    fontSize: 12,
    color: COLORS.accentLight,
    lineHeight: 18,
  },
  scaleKey: {
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  favoritePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.textOnPrimary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
  },
  favoritePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  modeChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  modeChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  modeChipTextActive: {
    color: COLORS.textOnPrimary,
  },
  sectionCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  partTitle: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  lyricsBlock: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  blockLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.accent,
    marginBottom: 4,
  },
  lyricsText: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  translationBlock: {
    paddingHorizontal: 2,
  },
  translationText: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  sourceNote: {
    marginTop: SPACING.sm,
    fontSize: 11,
    textAlign: 'center',
    color: COLORS.textSecondary,
  },
});
