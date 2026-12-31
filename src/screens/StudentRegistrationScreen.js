import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  ActivityIndicator,
  Button,
  Card,
  Checkbox,
  RadioButton,
  TextInput,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/NatyamHeader';
import { useAppContext } from '../context/AppContext';
import { registerStudentApi } from '../services/natyamApi';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showNotice } from '../utils/alerts';

export default function StudentRegistrationScreen({ navigation }) {
  const { student, updateStudentProfile } = useAppContext();

  const [fullName, setFullName] = useState(student.fullName || '');
  const [email, setEmail] = useState(student.email || '');
  const [studentId, setStudentId] = useState(student.studentId || 'NTY-2026-101');
  const [phone, setPhone] = useState(student.phone || '');
  const [batch, setBatch] = useState(student.batch || 'Morning Nritya Batch');
  const [level, setLevel] = useState(student.level || 'Beginner');
  const [pledgeChecked, setPledgeChecked] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async () => {
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      showNotice('Incomplete Details', 'Please enter a valid student name and email address.');
      return;
    }
    if (!pledgeChecked) {
      showNotice(
        'Practice Pledge Required',
        'Please check the Daily Riyaz Pledge checkbox to complete registration.'
      );
      return;
    }

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      studentId: studentId.trim() || 'NTY-2026-101',
      phone: phone.trim() || '+91 98401 23456',
      batch: batch.trim() || 'Morning Nritya Batch',
      level,
      pledgeAccepted: pledgeChecked,
    };

    setIsSubmitting(true);
    const apiResult = await registerStudentApi(payload);
    updateStudentProfile(payload);
    setIsSubmitting(false);

    const syncNote = apiResult.synced
      ? `Synced to server (Ref #${apiResult.remoteId}).`
      : 'Saved locally (offline mode).';

    showNotice('Registration Complete', `Welcome to Natyam, ${payload.fullName}!\n${syncNote}`, () => {
      navigation.replace('MainTabs');
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          title="Student Registration"
          subtitle="Join the Natyam Academy"
          onBack={() => navigation.goBack()}
        />

        <Card style={styles.paperCard} mode="elevated">
          <Card.Title
            title="Dancer Enrollment"
            subtitle="Built with React Native Paper components"
            titleStyle={styles.cardTitle}
            subtitleStyle={styles.cardSubtitle}
          />
          <Card.Content>
            <TextInput
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              mode="outlined"
              style={styles.paperInput}
              outlineColor={COLORS.border}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.paperInput}
              outlineColor={COLORS.border}
              activeOutlineColor={COLORS.primary}
            />

            <View style={styles.rowInputs}>
              <TextInput
                label="Student ID"
                value={studentId}
                onChangeText={setStudentId}
                mode="outlined"
                style={[styles.paperInput, styles.halfInput]}
                outlineColor={COLORS.border}
                activeOutlineColor={COLORS.primary}
              />
              <TextInput
                label="Phone"
                value={phone}
                onChangeText={setPhone}
                mode="outlined"
                keyboardType="phone-pad"
                style={[styles.paperInput, styles.halfInput]}
                outlineColor={COLORS.border}
                activeOutlineColor={COLORS.primary}
              />
            </View>

            <TextInput
              label="Preferred Batch"
              value={batch}
              onChangeText={setBatch}
              mode="outlined"
              style={styles.paperInput}
              outlineColor={COLORS.border}
              activeOutlineColor={COLORS.primary}
            />

            <Text style={styles.sectionLabel}>Select Dance Level</Text>
            <RadioButton.Group onValueChange={(value) => setLevel(value)} value={level}>
              <View style={styles.radioWrap}>
                <RadioButton.Item
                  label="Beginner (Adavu Foundation)"
                  value="Beginner"
                  color={COLORS.primary}
                  labelStyle={styles.radioLabel}
                />
                <RadioButton.Item
                  label="Intermediate (Varnam & Jatis)"
                  value="Intermediate"
                  color={COLORS.primary}
                  labelStyle={styles.radioLabel}
                />
                <RadioButton.Item
                  label="Advanced (Arangetram Prep)"
                  value="Advanced"
                  color={COLORS.primary}
                  labelStyle={styles.radioLabel}
                />
              </View>
            </RadioButton.Group>

            <Checkbox.Item
              label="I commit to 20 minutes of daily Natyam riyaz and studio guidelines."
              status={pledgeChecked ? 'checked' : 'unchecked'}
              onPress={() => setPledgeChecked(!pledgeChecked)}
              color={COLORS.primary}
              labelStyle={styles.checkboxLabel}
              style={styles.checkboxItem}
            />

            {isSubmitting ? (
              <View style={styles.loaderBox}>
                <ActivityIndicator animating size="large" color={COLORS.primary} />
                <Text style={styles.loaderText}>Enrolling student profile...</Text>
              </View>
            ) : null}
          </Card.Content>

          <Card.Actions style={styles.cardActions}>
            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              textColor={COLORS.primary}
              style={styles.actionBtn}
            >
              Back
            </Button>
            <Button
              mode="contained"
              onPress={handleRegister}
              disabled={isSubmitting}
              buttonColor={COLORS.primary}
              textColor={COLORS.textOnPrimary}
              style={styles.actionBtn}
            >
              Register & Enter
            </Button>
          </Card.Actions>
        </Card>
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
  paperCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 18,
  },
  cardSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  paperInput: {
    backgroundColor: COLORS.surfaceLight,
    marginBottom: SPACING.sm,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfInput: {
    flex: 1,
  },
  sectionLabel: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  radioWrap: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  radioLabel: {
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  checkboxItem: {
    paddingHorizontal: 0,
  },
  checkboxLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  loaderBox: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  loaderText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  cardActions: {
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: RADIUS.pill,
  },
});
