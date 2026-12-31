import React, { useState } from 'react';
import {
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showNotice } from '../utils/alerts';

const TALAS = ['Adi Tala', 'Rupaka Tala', 'Misra Chapu', 'Khanda Chapu'];

export default function SettingsScreen({ navigation }) {
  const { settings, updateSettings } = useAppContext();
  const [goalInput, setGoalInput] = useState(settings.practiceGoalMinutes);

  const handleSaveSettings = () => {
    const minutes = parseInt(goalInput, 10);
    if (Number.isNaN(minutes) || minutes < 5 || minutes > 240) {
      showNotice('Invalid Goal', 'Please enter a daily practice goal between 5 and 240 minutes.');
      return;
    }
    updateSettings({ practiceGoalMinutes: String(minutes) });
    showNotice(
      'Settings Saved',
      `Daily goal set to ${minutes} minutes in ${settings.preferredTala}.`
    );
  };

  const handleResetDefaults = () => {
    setGoalInput('30');
    updateSettings({
      metronomeSound: true,
      dailyReminder: true,
      autoAdvance: true,
      practiceGoalMinutes: '30',
      preferredTala: 'Adi Tala',
    });
    showNotice('Reset Complete', 'Studio preferences restored to default values.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Settings"
          subtitle="Customize your practice studio"
          onBack={() => navigation.goBack()}
        />

        {/* Switch Preferences */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Studio Toggles</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchTitle}>Metronome Sound</Text>
              <Text style={styles.switchSub}>Enable nattuvangam beat cue</Text>
            </View>
            <Switch
              value={settings.metronomeSound}
              onValueChange={(val) => updateSettings({ metronomeSound: val })}
              trackColor={{ false: COLORS.border, true: COLORS.accent }}
              thumbColor={settings.metronomeSound ? COLORS.primary : COLORS.surfaceLight}
            />
          </View>

          <View style={[styles.switchRow, styles.switchRowLast]}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchTitle}>Daily Riyaz Reminder</Text>
              <Text style={styles.switchSub}>Remind me at 6:30 PM</Text>
            </View>
            <Switch
              value={settings.dailyReminder}
              onValueChange={(val) => updateSettings({ dailyReminder: val })}
              trackColor={{ false: COLORS.border, true: COLORS.accent }}
              thumbColor={settings.dailyReminder ? COLORS.primary : COLORS.surfaceLight}
            />
          </View>
        </View>

        {/* Daily Goal TextInput & Tala Chips with flexWrap */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Daily Practice Goal (Minutes)</Text>
          <TextInput
            value={goalInput}
            onChangeText={setGoalInput}
            keyboardType="numeric"
            placeholder="e.g. 30"
            placeholderTextColor={COLORS.textSecondary}
            style={styles.input}
          />

          <Text style={styles.cardHeading}>Default Tala</Text>
          <View style={styles.talaWrap}>
            {TALAS.map((tala) => {
              const selected = settings.preferredTala === tala;
              return (
                <Pressable
                  key={tala}
                  onPress={() => updateSettings({ preferredTala: tala })}
                  style={[styles.talaChip, selected && styles.talaChipActive]}
                >
                  <Text style={[styles.talaText, selected && styles.talaTextActive]}>{tala}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Dynamic Live Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Live Configuration Summary</Text>
          <Text style={styles.summaryLine}>
            Goal: {goalInput || '0'} min/day • Tala: {settings.preferredTala}
          </Text>
          <Text style={styles.summaryLine}>
            Metronome: {settings.metronomeSound ? 'On' : 'Off'} • Reminder:{' '}
            {settings.dailyReminder ? 'On' : 'Off'} • Auto-Repeat:{' '}
            {settings.autoAdvance ? 'On' : 'Off'}
          </Text>
        </View>

        <Pressable onPress={handleSaveSettings} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save Preferences</Text>
        </Pressable>

        <View style={styles.resetWrap}>
          <Button title="Reset to Defaults" color={COLORS.accent} onPress={handleResetDefaults} />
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
  card: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  cardHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  switchRowLast: {
    borderBottomWidth: 0,
  },
  switchInfo: {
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
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  talaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  talaChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  talaChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  talaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  talaTextActive: {
    color: COLORS.textOnPrimary,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  summaryTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  summaryLine: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  saveBtnText: {
    color: COLORS.textOnPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  resetWrap: {
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
});
