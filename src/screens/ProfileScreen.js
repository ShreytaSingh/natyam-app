import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showConfirm } from '../utils/alerts';

export default function ProfileScreen({ navigation }) {
  const { student, songs, courses } = useAppContext();

  const initials = student.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const savedSongsCount = songs.filter((s) => s.favorite).length;
  const enrolledCoursesCount = courses.filter((c) => c.enrolled).length;

  const menuItems = [
    {
      label: 'Student Details',
      meta: `${student.studentId} • ${student.level}`,
      icon: 'person-outline',
      onPress: () => navigation.navigate('StudentDetails'),
    },
    {
      label: 'Courses',
      meta: `${enrolledCoursesCount} enrolled`,
      icon: 'book-outline',
      onPress: () => navigation.navigate('Courses'),
    },
    {
      label: 'Saved Songs',
      meta: `${savedSongsCount} favorites`,
      icon: 'heart-outline',
      onPress: () => navigation.navigate('SongsTab'),
    },
    {
      label: 'Settings',
      meta: 'Practice goals & preferences',
      icon: 'settings-outline',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      label: 'Student Registration Form',
      meta: 'React Native Paper form',
      icon: 'clipboard-outline',
      onPress: () => navigation.navigate('StudentRegistration'),
    },
  ];

  const handleLogout = () => {
    showConfirm('Log Out', 'Return to the Natyam sign-in screen?', 'Log Out', () => {
      navigation.getParent()?.getParent()?.replace('Login');
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Your Profile"
          subtitle="Progress with Patience"
        />

        {/* Avatar & Identity */}
        <View style={styles.identityBlock}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.name}>{student.fullName}</Text>
          <Text style={styles.sinceText}>
            Learning Bharatanatyam since {student.sinceYear}
          </Text>
        </View>

        {/* Maroon Streak Card */}
        <View style={styles.streakCard}>
          <Text style={styles.streakKicker}>CURRENT PRACTICE STREAK</Text>
          <Text style={styles.streakValue}>{student.streakDays} days</Text>
          <View style={styles.dotsRow}>
            {student.weeklyDots.map((active, idx) => (
              <View
                key={`profile-dot-${idx}`}
                style={[styles.dot, active ? styles.dotActive : null]}
              />
            ))}
          </View>
        </View>

        {/* Navigation Menu Rows */}
        <View style={styles.menuCard}>
          {menuItems.map((item, idx) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              style={[
                styles.menuRow,
                idx === menuItems.length - 1 ? styles.menuRowLast : null,
              ]}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={18} color={COLORS.primary} />
              </View>
              <View style={styles.menuTextCol}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuMeta}>{item.meta}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
            </Pressable>
          ))}
        </View>

        <Pressable onPress={handleLogout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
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
  identityBlock: {
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sinceText: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  streakCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  streakKicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.accentLight,
  },
  streakValue: {
    marginTop: 4,
    marginBottom: SPACING.md,
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryDark,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  dotActive: {
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.textOnPrimary,
  },
  menuCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuRowLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  menuTextCol: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  menuMeta: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.md,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.danger,
  },
});
