import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NatyamButton from '../components/NatyamButton';
import ScreenHeader from '../components/NatyamHeader';
import StatBadge from '../components/StatBadge';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function StudentDetailsScreen({ navigation }) {
  const { student, courses, songs } = useAppContext();
  const activeCourses = courses.filter((c) => c.enrolled);
  const favoriteSongsCount = songs.filter((s) => s.favorite).length;

  const detailRows = [
    { label: 'Full Name', value: student.fullName },
    { label: 'Student ID', value: student.studentId },
    { label: 'Email ID', value: student.email },
    { label: 'Phone', value: student.phone },
    { label: 'Assigned Batch', value: student.batch },
    { label: 'Dance Level', value: student.level },
    { label: 'Daily Riyaz Pledge', value: student.pledgeAccepted ? 'Accepted' : 'Pending' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Student Details"
          subtitle="Academic & Riyaz Record"
          onBack={() => navigation.goBack()}
        />

        <View style={styles.statsRow}>
          <StatBadge value={String(student.streakDays)} label="Streak" />
          <StatBadge value={String(activeCourses.length)} label="Courses" />
          <StatBadge value={String(favoriteSongsCount)} label="Favorites" />
        </View>

        <View style={styles.detailsCard}>
          {detailRows.map((row, idx) => (
            <View
              key={row.label}
              style={[
                styles.detailRow,
                idx === detailRows.length - 1 ? styles.detailRowLast : null,
              ]}
            >
              <Text style={styles.detailLabel}>{row.label}</Text>
              <Text style={styles.detailValue}>{row.value}</Text>
            </View>
          ))}
        </View>

        <NatyamButton
          text="Edit via Registration Form"
          onPress={() => navigation.navigate('StudentRegistration')}
          style={styles.editBtn}
        />
        <NatyamButton
          text="View Enrolled Courses"
          variant="outline"
          onPress={() => navigation.navigate('Courses')}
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
    marginBottom: SPACING.lg,
  },
  detailsCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailRowLast: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    maxWidth: '58%',
    textAlign: 'right',
  },
  editBtn: {
    marginBottom: SPACING.sm,
  },
});
