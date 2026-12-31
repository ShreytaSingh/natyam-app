import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AdavuAudioPlayer from '../components/AdavuAudioPlayer';
import NatyamButton from '../components/NatyamButton';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { ADAVUS } from '../data/natyamData';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showNotice } from '../utils/alerts';

export default function PracticeModeScreen() {
  const {
    student,
    selectedPracticeAdavu,
    setSelectedPracticeAdavu,
    recordCompletedPractice,
    settings,
    updateSettings,
  } = useAppContext();

  const [repetitions, setRepetitions] = useState(2);
  const [completionBanner, setCompletionBanner] = useState('');

  const currentTrack =
    ADAVUS.find((item) => item.id === selectedPracticeAdavu?.id) || ADAVUS[0];

  const effectiveRepetitions = settings.autoAdvance ? repetitions : 1;

  const adjustRepetitions = (delta) => {
    setRepetitions((prev) => Math.min(10, Math.max(1, prev + delta)));
  };

  const handleAudioComplete = () => {
    const nextStreak = student.streakDays + 1;
    recordCompletedPractice();
    const message = `Completed ${effectiveRepetitions}x audio practice for ${currentTrack.name}. Streak: ${nextStreak} days!`;
    setCompletionBanner(message);
    showNotice('Practice Complete!', message);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Practice Mode"
          subtitle="Audio-guided Adavu Riyaz"
        />

        {/* Real Audio Player with Automatic Repetition */}
        <AdavuAudioPlayer
          audioSource={currentTrack.audioSource}
          title={`${currentTrack.trackNumber}. ${currentTrack.name}`}
          bols={currentTrack.bols}
          repetitions={effectiveRepetitions}
          onFinish={handleAudioComplete}
        />

        {/* Audio Repetitions Stepper */}
        <View style={styles.controlCard}>
          <View style={styles.controlHeader}>
            <View>
              <Text style={styles.controlLabel}>AUDIO REPETITIONS</Text>
              <Text style={styles.controlSub}>Auto-replays track {repetitions} time(s)</Text>
            </View>
            <View style={styles.stepperRow}>
              <Pressable onPress={() => adjustRepetitions(-1)} style={styles.stepBtn}>
                <Ionicons name="remove" size={18} color={COLORS.primary} />
              </Pressable>
              <Text style={styles.controlValue}>{repetitions}</Text>
              <Pressable onPress={() => adjustRepetitions(1)} style={styles.stepBtn}>
                <Ionicons name="add" size={18} color={COLORS.primary} />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Track Selector (All 13 Audio Adavus) */}
        <Text style={styles.sectionTitle}>Select Adavu Audio Track (1–13)</Text>
        <View style={styles.trackGrid}>
          {ADAVUS.map((adavu) => {
            const active = adavu.id === currentTrack.id;
            return (
              <Pressable
                key={adavu.id}
                onPress={() => {
                  setSelectedPracticeAdavu(adavu);
                  setCompletionBanner('');
                }}
                style={[styles.trackChip, active && styles.trackChipActive]}
              >
                <Text style={[styles.trackChipText, active && styles.trackChipTextActive]}>
                  {adavu.trackNumber}. {adavu.name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Interactive Switch Controls */}
        <View style={styles.switchCard}>
          <View style={styles.switchRow}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Auto-Repeat Audio Track</Text>
              <Text style={styles.switchSub}>Automatically replay until repetitions finish</Text>
            </View>
            <Switch
              value={settings.autoAdvance}
              onValueChange={(val) => updateSettings({ autoAdvance: val })}
              trackColor={{ false: COLORS.border, true: COLORS.accent }}
              thumbColor={settings.autoAdvance ? COLORS.primary : COLORS.surfaceLight}
            />
          </View>

          <View style={[styles.switchRow, styles.switchRowLast]}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Tala Beat Indicator</Text>
              <Text style={styles.switchSub}>Show beat cues during audio playback</Text>
            </View>
            <Switch
              value={settings.metronomeSound}
              onValueChange={(val) => updateSettings({ metronomeSound: val })}
              trackColor={{ false: COLORS.border, true: COLORS.accent }}
              thumbColor={settings.metronomeSound ? COLORS.primary : COLORS.surfaceLight}
            />
          </View>
        </View>

        {completionBanner ? (
          <View style={styles.bannerCard}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.bannerText}>{completionBanner}</Text>
          </View>
        ) : null}

        <NatyamButton
          text="Mark Practice Complete"
          onPress={handleAudioComplete}
        />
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
  controlCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: COLORS.primary,
  },
  controlSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlValue: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  trackGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  trackChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  trackChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  trackChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  trackChipTextActive: {
    color: COLORS.textOnPrimary,
  },
  switchCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  switchRowLast: {
    borderBottomWidth: 0,
  },
  switchTextCol: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  switchSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.success,
  },
});
