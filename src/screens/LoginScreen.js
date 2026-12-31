import React, { useState } from 'react';
import {
  Button,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NatyamButton from '../components/NatyamButton';
import NatyamInput from '../components/NatyamInput';
import { useAppContext } from '../context/AppContext';
import { COLORS, RADIUS, SPACING } from '../theme/theme';
import { showNotice } from '../utils/alerts';

function validateLoginCredentials(emailValue, passwordValue) {
  const trimmedEmail = emailValue.trim();
  const trimmedPassword = passwordValue.trim();

  if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
    return { valid: false, field: 'email', message: 'Please enter a valid email address.' };
  }
  if (trimmedPassword.length < 6) {
    return {
      valid: false,
      field: 'password',
      message: 'Password must be at least 6 characters long.',
    };
  }
  return { valid: true, email: trimmedEmail };
}

export default function LoginScreen({ navigation }) {
  const { student, updateStudentProfile } = useAppContext();
  const [email, setEmail] = useState(student.email);
  const [password, setPassword] = useState('natyam123');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [statusMessage, setStatusMessage] = useState('');

  const handleLogin = () => {
    const result = validateLoginCredentials(email, password);
    if (!result.valid) {
      setErrors({
        email: result.field === 'email' ? result.message : '',
        password: result.field === 'password' ? result.message : '',
      });
      setStatusMessage(result.message);
      showNotice('Validation Error', result.message);
      return;
    }

    setErrors({ email: '', password: '' });
    setStatusMessage('Welcome back to your Natyam studio!');
    updateStudentProfile({ email: result.email });
    navigation.replace('MainTabs');
  };

  const handleDemoFill = () => {
    setEmail('ananya.krishnan@natyam.art');
    setPassword('natyam123');
    setErrors({ email: '', password: '' });
    setStatusMessage('Demo student credentials loaded.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.headerBlock}>
            <Text style={styles.brand}>NATYAM</Text>
            <Text style={styles.kicker}>WELCOME BACK</Text>
            <Text style={styles.heading}>CONTINUE YOUR{'\n'}DANCE JOURNEY</Text>
            <Text style={styles.subtext}>
              Sign in to access your adavu audio tracks, song lyrics, and courses.
            </Text>
          </View>

          <View style={styles.formCard}>
            <NatyamInput
              label="Email ID"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="Enter email address"
              keyboardType="email-address"
              error={errors.email}
            />

            <NatyamInput
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
              }}
              placeholder="Enter password"
              secureTextEntry
              error={errors.password}
            />

            {statusMessage ? <Text style={styles.statusText}>{statusMessage}</Text> : null}

            <NatyamButton text="LOGIN" onPress={handleLogin} style={styles.loginBtn} />

            <View style={styles.nativeButtonWrap}>
              <Button title="Load Demo Credentials" color={COLORS.accent} onPress={handleDemoFill} />
            </View>
          </View>

          <View style={styles.signupFooter}>
            <Text style={styles.noAccount}>Don't have an account?</Text>
            <Pressable onPress={() => navigation.navigate('StudentRegistration')} hitSlop={8}>
              <Text style={styles.signupLink}>Sign Up (Student Registration)</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    justifyContent: 'space-between',
  },
  headerBlock: {
    marginTop: SPACING.md,
  },
  brand: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
    color: COLORS.primary,
  },
  kicker: {
    marginTop: SPACING.lg,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.8,
    color: COLORS.accent,
  },
  heading: {
    marginTop: SPACING.xs,
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 33,
    color: COLORS.primary,
  },
  subtext: {
    marginTop: SPACING.sm,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  formCard: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.primary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  loginBtn: {
    marginTop: SPACING.xs,
  },
  nativeButtonWrap: {
    marginTop: SPACING.md,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  signupFooter: {
    marginTop: SPACING.xl,
    alignItems: 'center',
    gap: 4,
  },
  noAccount: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  signupLink: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
});
