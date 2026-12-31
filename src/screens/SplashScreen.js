import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NatyamButton from '../components/NatyamButton';
import { COLORS, SPACING } from '../theme/theme';

export default function SplashScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.centerBlock}>
          <View style={styles.ornamentLine} />
          <Text style={styles.brand}>NATYAM</Text>
          <Text style={styles.tagline}>PRACTICE. CREATE. UNDERSTAND.</Text>
          <View style={styles.ornamentDotRow}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
          </View>
          <Text style={styles.description}>
            Your personal space to learn, explore and grow through dance.
          </Text>
        </View>

        <View style={styles.footer}>
          <NatyamButton
            text="Begin your journey"
            onPress={() => navigation.navigate('Login')}
            style={styles.beginButton}
          />
          <Text style={styles.caption}>Bharatanatyam • Adavu • Tala • Abhinaya</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xl,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  centerBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ornamentLine: {
    width: 48,
    height: 2,
    backgroundColor: COLORS.accent,
    marginBottom: SPACING.lg,
  },
  brand: {
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: 7,
    color: COLORS.primary,
  },
  tagline: {
    marginTop: SPACING.sm,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2.2,
    color: COLORS.accent,
    textAlign: 'center',
  },
  ornamentDotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accentLight,
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 260,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
  },
  beginButton: {
    width: '100%',
  },
  caption: {
    marginTop: SPACING.md,
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
  },
});
