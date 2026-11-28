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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { themeMode } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSendReset = () => {
    setErrorMessage('');
    const emailRegex = /\S+@\S+\.\S+/;
    if (!email.trim() || !emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSent(true);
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Reset Password
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {isSent ? (
            /* Success Confirmation State */
            <View style={styles.successContainer}>
              <View style={styles.successIconOuter}>
                <Ionicons
                  name="mail-unread"
                  size={42}
                  color={CompanionPalette.softPinkAccent}
                />
              </View>
              <Text style={[styles.successTitle, { color: colors.text }]}>
                Reset Link Dispatched
              </Text>
              <Text style={[styles.successSubtitle, { color: colors.textSecondary }]}>
                We sent a simulated password recovery link to{' '}
                <Text style={{ fontWeight: '700', color: colors.text }}>{email}</Text>. Check your inbox to choose a new password.
              </Text>

              <Pressable
                onPress={() => router.replace('/login' as any)}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Back to Log In</Text>
              </Pressable>
            </View>
          ) : (
            /* Input Form State */
            <View>
              <View style={styles.introSection}>
                <View style={styles.iconCircle}>
                  <Ionicons
                    name="key-outline"
                    size={32}
                    color={CompanionPalette.softPinkAccent}
                  />
                </View>
                <Text style={[styles.mainTitle, { color: colors.text }]}>
                  Forgot Password?
                </Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                  Enter the email associated with your account and we will send instructions to reset your password.
                </Text>
              </View>

              {errorMessage ? (
                <View style={styles.errorBanner}>
                  <Ionicons name="alert-circle" size={18} color="#EF4444" />
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  REGISTERED EMAIL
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
                    placeholder="alex@example.com"
                    placeholderTextColor={CompanionPalette.subtleGray}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    style={[styles.textInput, { color: colors.text }]}
                  />
                </View>
              </View>

              <Pressable onPress={handleSendReset} style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Send Reset Link</Text>
                <Ionicons name="paper-plane" size={16} color="#FFFFFF" />
              </Pressable>

              <Pressable
                onPress={() => router.back()}
                style={styles.cancelButton}>
                <Text style={[styles.cancelText, { color: colors.textSecondary }]}>
                  Return to Log In
                </Text>
              </Pressable>
            </View>
          )}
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
    paddingTop: 20,
    paddingBottom: 40,
  },
  introSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: CompanionPalette.softPinkLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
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
  inputGroup: {
    gap: 6,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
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
  actionBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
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
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
  },
  successContainer: {
    alignItems: 'center',
    paddingTop: 40,
    gap: 16,
  },
  successIconOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: CompanionPalette.softPinkLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: CompanionPalette.softPink,
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
});
