import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login, themeMode } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleQuickFill = () => {
    setEmail('alex@companion.ai');
    setPassword('secret123');
    setErrorMessage('');
  };

  const validateAndLogin = () => {
    setErrorMessage('');

    const emailRegex = /\S+@\S+\.\S+/;
    if (!email.trim() || !emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!password || password.length < 4) {
      setErrorMessage('Please enter your password.');
      return;
    }

    // Demo login success; Stack.Protected navigates to /(tabs) cleanly
    login(email);
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Log In</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Welcome Intro */}
          <View style={styles.introSection}>
            <View style={styles.badgeWrapper}>
              <Ionicons
                name="heart"
                size={14}
                color={CompanionPalette.softPinkAccent}
              />
              <Text style={styles.badgeText}>WELCOME BACK</Text>
            </View>
            <Text style={[styles.mainTitle, { color: colors.text }]}>
              Glad to See You Again
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Log in to resume your conversations with your virtual companions.
            </Text>
          </View>

          {/* Quick Demo Fill Pill */}
          <Pressable onPress={handleQuickFill} style={styles.quickFillPill}>
            <Ionicons
              name="sparkles"
              size={14}
              color={CompanionPalette.softPinkAccent}
            />
            <Text style={styles.quickFillText}>
              Tap to auto-fill demo credentials
            </Text>
          </Pressable>

          {/* Error Banner */}
          {errorMessage ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={18} color="#EF4444" />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* Email Address */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                EMAIL ADDRESS
              </Text>
              <View
                style={[
                  styles.inputField,
                  {
                    backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                    borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                  },
                ]}>
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={CompanionPalette.subtleGray}
                />
                <TextInput
                  placeholder="alex@companion.ai"
                  placeholderTextColor={CompanionPalette.subtleGray}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <View style={styles.passwordLabelRow}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  PASSWORD
                </Text>
                <Pressable onPress={() => router.push('/forgot-password' as any)}>
                  <Text style={styles.forgotLink}>Forgot?</Text>
                </Pressable>
              </View>
              <View
                style={[
                  styles.inputField,
                  {
                    backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                    borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                  },
                ]}>
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={CompanionPalette.subtleGray}
                />
                <TextInput
                  placeholder="Enter your password"
                  placeholderTextColor={CompanionPalette.subtleGray}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  style={[styles.textInput, { color: colors.text }]}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={CompanionPalette.subtleGray}
                  />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <Pressable onPress={validateAndLogin} style={styles.submitBtn}>
            <Text style={styles.submitBtnText}>Log In</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </Pressable>

          {/* Demo Note */}
          <Text style={[styles.demoNote, { color: colors.textSecondary }]}>
            ✦ Simulated Demo Login: Accepts any valid email address and demo password.
          </Text>

          {/* Switch to Signup */}
          <View style={styles.switchRow}>
            <Text style={[styles.switchText, { color: colors.textSecondary }]}>
              Don&apos;t have an account?{' '}
            </Text>
            <Pressable onPress={() => router.replace('/signup' as any)}>
              <Text style={styles.switchLink}>Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
  },
  introSection: {
    marginBottom: 16,
  },
  badgeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 10,
  },
  badgeText: {
    color: CompanionPalette.softPinkAccent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  quickFillPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CompanionPalette.softPinkLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CompanionPalette.softPink,
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  quickFillText: {
    color: CompanionPalette.softPinkAccent,
    fontSize: 12,
    fontWeight: '700',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  formContainer: {
    gap: 16,
    marginBottom: 24,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    fontSize: 12,
    fontWeight: '600',
    color: CompanionPalette.softPinkAccent,
  },
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    gap: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    height: '100%',
  },
  submitBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: CompanionPalette.softPinkAccent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  demoNote: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchText: {
    fontSize: 14,
  },
  switchLink: {
    fontSize: 14,
    fontWeight: '700',
    color: CompanionPalette.softPinkAccent,
  },
});
