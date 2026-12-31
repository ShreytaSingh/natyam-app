import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AdavuAudioPlayer from '../components/AdavuAudioPlayer';
import NatyamButton from '../components/NatyamButton';
import ScreenHeader from '../components/NatyamHeader';
import StatBadge from '../components/StatBadge';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function AdavuDetailScreen({ route, navigation }) {
  const { adavu } = route.params;
  const { setSelectedPracticeAdavu, recordCompletedPractice } = useAppContext();

  const handleOpenPractice = () => {
    setSelectedPracticeAdavu(adavu);
    navigation.navigate('PracticeTab');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title={`Track ${adavu.trackNumber}`}
          subtitle={`${adavu.level} • ${adavu.tala}`}
          onBack={() => navigation.goBack()}
        />

        <AdavuAudioPlayer
          audioSource={adavu.audioSource}
          title={adavu.name}
          bols={adavu.bols}
          onFinish={recordCompletedPractice}
        />

        <View style={styles.statsRow}>
          <StatBadge value={String(adavu.beats)} label="Beats" />
          <StatBadge value="3" label="Speeds" />
          <StatBadge value={adavu.level} label="Level" />
        </View>

        <View style={styles.descCard}>
          <Text style={styles.descHeading}>Audio Practice Notes</Text>
          <Text style={styles.descBody}>{adavu.description}</Text>
        </View>

        <NatyamButton
          text="Open in Practice Mode"
          onPress={handleOpenPractice}
          style={styles.primaryBtn}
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
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  descCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  descHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  descBody: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  primaryBtn: {
    marginTop: SPACING.xs,
  },
});
