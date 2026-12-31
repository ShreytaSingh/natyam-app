import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

const TALA_FILTERS = ['All', 'Adi Tala', 'Misra Chapu', 'Ata Tala'];

export default function SongLibraryScreen({ navigation }) {
  const { songs, toggleSongFavorite } = useAppContext();
  const [query, setQuery] = useState('');
  const [selectedTala, setSelectedTala] = useState('All');

  const featuredSong = songs.find((s) => s.featured) || songs[0];

  const filteredSongs = songs.filter((song) => {
    const matchesTala = selectedTala === 'All' || song.tala === selectedTala;
    const q = query.trim().toLowerCase();
    if (!q) return matchesTala;

    const inLyricsOrTranslation = song.sections.some(
      (sec) =>
        sec.lyrics.toLowerCase().includes(q) || sec.translation.toLowerCase().includes(q)
    );

    const matchesQuery =
      song.title.toLowerCase().includes(q) ||
      song.raga.toLowerCase().includes(q) ||
      song.tala.toLowerCase().includes(q) ||
      song.composer.toLowerCase().includes(q) ||
      inLyricsOrTranslation;

    return matchesTala && matchesQuery;
  });

  const openSongDetail = (song) => {
    navigation.navigate('SongDetail', { songId: song.id });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Song Explorer"
          subtitle="Search lyrics, translations, raga & tala"
        />

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by song, raga, tala, or lyrics..."
            placeholderTextColor={COLORS.textSecondary}
            style={styles.searchInput}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        {/* Tala Filter Chips */}
        <View style={styles.chipRow}>
          {TALA_FILTERS.map((tala) => {
            const active = selectedTala === tala;
            return (
              <Pressable
                key={tala}
                onPress={() => setSelectedTala(tala)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{tala}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Featured Composition Card (Lyrics & Translation — no audio) */}
        {featuredSong ? (
          <Pressable
            onPress={() => openSongDetail(featuredSong)}
            style={styles.featuredCard}
          >
            <View style={styles.featuredContent}>
              <Text style={styles.featuredLabel}>FEATURED LYRICS & MEANING</Text>
              <Text style={styles.featuredTitle}>{featuredSong.title}</Text>
              <Text style={styles.featuredSub}>
                Raga {featuredSong.raga} • {featuredSong.tala}
              </Text>
              <Text style={styles.featuredSummary} numberOfLines={2}>
                {featuredSong.summary}
              </Text>
            </View>
            <View style={styles.bookCircle}>
              <Ionicons name="book-outline" size={20} color={COLORS.primary} />
            </View>
          </Pressable>
        ) : null}

        <Text style={styles.sectionTitle}>Explore Compositions</Text>

        {filteredSongs.map((song) => (
          <Pressable
            key={song.id}
            onPress={() => openSongDetail(song)}
            style={({ pressed }) => [styles.songCard, pressed && styles.pressed]}
          >
            <View style={styles.songTopRow}>
              <View style={styles.songInfo}>
                <Text style={styles.songTitle}>{song.title}</Text>
                <Text style={styles.songMeta}>
                  {song.composer} • {song.language}
                </Text>
              </View>
              <Pressable onPress={() => toggleSongFavorite(song.id)} hitSlop={10}>
                <Ionicons
                  name={song.favorite ? 'heart' : 'heart-outline'}
                  size={20}
                  color={song.favorite ? COLORS.primary : COLORS.textSecondary}
                />
              </Pressable>
            </View>

            <View style={styles.tagRow}>
              <View style={styles.tagPill}>
                <Text style={styles.tagText}>Raga: {song.raga}</Text>
              </View>
              <View style={styles.tagPill}>
                <Text style={styles.tagText}>Tala: {song.tala}</Text>
              </View>
            </View>

            <Text style={styles.songPreview} numberOfLines={2}>
              "{song.sections[0]?.translation}"
            </Text>

            <View style={styles.readMoreRow}>
              <Text style={styles.readMoreText}>View full lyrics & translation</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
            </View>
          </Pressable>
        ))}

        {filteredSongs.length === 0 ? (
          <Text style={styles.emptyText}>No songs match "{query}".</Text>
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
    marginBottom: SPACING.sm,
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
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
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
  featuredCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  featuredContent: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  featuredLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: COLORS.accentLight,
  },
  featuredTitle: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  featuredSub: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.accentLight,
  },
  featuredSummary: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textOnPrimary,
    opacity: 0.9,
  },
  bookCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.textOnPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  songCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: {
    opacity: 0.88,
  },
  songTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  songInfo: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  songMeta: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  tagPill: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
  },
  songPreview: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
    color: COLORS.textSecondary,
  },
  readMoreRow: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  readMoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginVertical: SPACING.lg,
  },
});
