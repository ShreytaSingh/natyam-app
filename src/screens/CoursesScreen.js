import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showNotice } from '../utils/alerts';

export default function CoursesScreen({ navigation }) {
  const { courses, toggleCourseEnrollment } = useAppContext();

  const handleToggle = (course) => {
    toggleCourseEnrollment(course.id);
    showNotice(
      course.enrolled ? 'Unenrolled' : 'Enrolled in Course',
      course.enrolled
        ? `You paused enrollment in ${course.title}.`
        : `You are now enrolled in ${course.title} (${course.schedule}).`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScreenHeader
          title="Courses"
          subtitle="Structured Bharatanatyam curriculum"
          onBack={() => navigation.goBack()}
        />

        {courses.map((course) => {
          const progressPct = Math.round((course.completedModules / course.modules) * 100);
          return (
            <View key={course.id} style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{course.level}</Text>
                </View>
                <Text style={styles.schedule}>{course.schedule}</Text>
              </View>

              <Text style={styles.title}>{course.title}</Text>
              <Text style={styles.instructor}>Guru: {course.instructor}</Text>
              <Text style={styles.desc}>{course.description}</Text>

              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>
                  {course.completedModules} of {course.modules} modules
                </Text>
                <Text style={styles.progressPct}>{progressPct}%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
              </View>

              <Pressable
                onPress={() => handleToggle(course)}
                style={[styles.enrollBtn, course.enrolled && styles.enrolledBtn]}
              >
                <Text style={[styles.enrollText, course.enrolled && styles.enrolledText]}>
                  {course.enrolled ? 'Enrolled • Tap to Leave' : 'Enroll Now'}
                </Text>
              </Pressable>
            </View>
          );
        })}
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
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  levelBadge: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  schedule: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
  },
  instructor: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.accent,
  },
  desc: {
    marginTop: SPACING.xs,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    marginBottom: 4,
  },
  progressText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  progressPct: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  enrollBtn: {
    borderRadius: RADIUS.pill,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  enrolledBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  enrollText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
  },
  enrolledText: {
    color: COLORS.primary,
  },
});
