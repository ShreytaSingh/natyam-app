import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context/AppContext';
import { ADAVUS } from '../data/natyamData';
import { fetchDailyInspiration } from '../services/natyamApi';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const { student, setSelectedPracticeAdavu, courses } = useAppContext();
  const [inspiration, setInspiration] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(true);

  const loadInspiration = async () => {
    setLoadingQuote(true);
    const result = await fetchDailyInspiration();
    setInspiration(result);
    setLoadingQuote(false);
  };

  useEffect(() => {
    loadInspiration();
  }, []);

  const firstName = student.fullName.split(' ')[0] || 'Dancer';
  const initials = student.fullName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const enrolledCount = courses.filter((c) => c.enrolled).length;

  const exploreCards = [
    {
      id: 'adavu',
      title: 'Adavu Audio',
      subtitle: '13 guided recordings',
      icon: 'headset-outline',
      onPress: () => navigation.navigate('LibraryTab'),
    },
    {
      id: 'practice',
      title: 'Practice Mode',
      subtitle: 'Audio-guided riyaz',
      icon: 'timer-outline',
      onPress: () => navigation.navigate('PracticeTab'),
    },
    {
      id: 'songs',
      title: 'Song Explorer',
      subtitle: 'Lyrics, meaning, raga & tala',
      icon: 'musical-notes-outline',
      onPress: () => navigation.navigate('SongsTab'),
    },
    {
      id: 'courses',
      title: 'Courses',
      subtitle: `${enrolledCount} active modules`,
      icon: 'book-outline',
      onPress: () => navigation.navigate('Courses'),
    },
  ];

  const handleStartFeatured = () => {
    setSelectedPracticeAdavu(ADAVUS[2] || ADAVUS[0]);
    navigation.navigate('PracticeTab');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Greeting Row */}
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.kicker}>WELCOME BACK, DANCER</Text>
            <Text style={styles.greeting}>Namaste, {firstName}</Text>
            <Text style={styles.subtitle}>A little practice today goes a long way.</Text>
          </View>
          <Pressable
            onPress={() => navigation.navigate('StudentDetails')}
            style={styles.avatarCircle}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        </View>

        {/* Featured Maroon Card */}
        <Pressable onPress={handleStartFeatured} style={styles.featuredCard}>
          <View style={styles.featuredContent}>
            <Text style={styles.featuredBadge}>FEATURED ADAVU AUDIO</Text>
            <Text style={styles.featuredTitle}>Tatta Adavu – Tai Hat Tai Hi</Text>
            <Text style={styles.featuredSub}>Audio Track 03 • Adi Tala • 3 Speeds</Text>
          </View>
          <View style={styles.playButton}>
            <Ionicons name="play" size={20} color={COLORS.primary} />
          </View>
        </Pressable>

        {/* Explore Natyam 2x2 Grid */}
        <Text style={styles.sectionTitle}>Explore Natyam</Text>
        <View style={styles.gridWrap}>
          {exploreCards.map((item) => (
            <Pressable
              key={item.id}
              onPress={item.onPress}
              style={({ pressed }) => [styles.gridCard, pressed && styles.cardPressed]}
            >
              <View style={styles.gridIconBox}>
                <Ionicons name={item.icon} size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.gridCardTitle}>{item.title}</Text>
              <Text style={styles.gridCardSub}>{item.subtitle}</Text>
            </Pressable>
          ))}
        </View>

        {/* Academy Quick Navigation (Courses & Student Details) */}
        <Text style={styles.sectionTitle}>Academy & Progress</Text>
        <View style={styles.quickRow}>
          <Pressable
            onPress={() => navigation.navigate('Courses')}
            style={styles.quickCard}
          >
            <Ionicons name="book-outline" size={20} color={COLORS.primary} />
            <View style={styles.quickTextBox}>
              <Text style={styles.quickTitle}>Courses</Text>
              <Text style={styles.quickSub}>{enrolledCount} active modules</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('StudentDetails')}
            style={styles.quickCard}
          >
            <Ionicons name="id-card-outline" size={20} color={COLORS.primary} />
            <View style={styles.quickTextBox}>
              <Text style={styles.quickTitle}>Student Details</Text>
              <Text style={styles.quickSub}>{student.level} Level</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </Pressable>
        </View>

        {/* Practice Consistency Streak */}
        <View style={styles.streakCard}>
          <View style={styles.streakHeader}>
            <Text style={styles.streakTitle}>Practice Consistency</Text>
            <Text style={styles.streakCount}>{student.streakDays} day streak</Text>
          </View>
          <View style={styles.dotsRow}>
            {student.weeklyDots.map((active, idx) => (
              <View
                key={`day-${idx}`}
                style={[styles.streakDot, active ? styles.streakDotActive : null]}
              />
            ))}
          </View>
        </View>

        {/* Daily Inspiration (REST API + async/await + useEffect) */}
        <View style={styles.quoteCard}>
          <View style={styles.quoteHeader}>
            <Text style={styles.quoteKicker}>
              DAILY INSPIRATION {inspiration?.source ? `• ${inspiration.source}` : ''}
            </Text>
            <Pressable onPress={loadInspiration} hitSlop={8}>
              <Ionicons name="refresh" size={16} color={COLORS.primary} />
            </Pressable>
          </View>
          {loadingQuote ? (
            <ActivityIndicator size="small" color={COLORS.primary} style={styles.quoteLoader} />
          ) : (
            <>
              <Text style={styles.quoteText}>"{inspiration?.quote}"</Text>
              <Text style={styles.quoteAuthor}>— {inspiration?.author}</Text>
            </>
          )}
        </View>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  kicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: COLORS.accent,
  },
  greeting: {
    marginTop: 2,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.textOnPrimary,
    fontWeight: '700',
    fontSize: 16,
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
  },
  featuredBadge: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: COLORS.accentLight,
  },
  featuredTitle: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  featuredSub: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.accentLight,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.textOnPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  gridCard: {
    width: '48.5%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    opacity: 0.85,
  },
  gridIconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  gridCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  gridCardSub: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  quickRow: {
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  quickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quickTextBox: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  quickSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  streakCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  streakHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  streakTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  streakCount: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streakDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accentLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  streakDotActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  quoteCard: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quoteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  quoteKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.accent,
  },
  quoteLoader: {
    marginVertical: SPACING.sm,
  },
  quoteText: {
    fontSize: 13,
    lineHeight: 19,
    fontStyle: 'italic',
    color: COLORS.textPrimary,
  },
  quoteAuthor: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
