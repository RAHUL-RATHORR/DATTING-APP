import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { themeMode } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const showTerms = () => {
    Alert.alert(
      '📜 Terms of Service',
      'AI Virtual Companion provides fictional conversational experiences for personal entertainment and creative expression. Users must treat interactions responsibly. Simulated local data only.'
    );
  };

  const showPrivacy = () => {
    Alert.alert(
      '🔒 Privacy Policy',
      'Your conversational history, preferences, and private thoughts are kept on your local device. We do not sell personal data to advertisers.'
    );
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Decorative Header */}
        <View style={styles.topSection}>
          <View style={styles.logoBadgeContainer}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInner}>
                <Ionicons
                  name="heart"
                  size={42}
                  color={CompanionPalette.softPinkAccent}
                />
              </View>
              <View style={styles.sparklePill}>
                <Ionicons name="sparkles" size={13} color="#FFFFFF" />
              </View>
            </View>
          </View>

          <View style={styles.taglineChip}>
            <Ionicons
              name="sparkles"
              size={12}
              color={CompanionPalette.softPinkAccent}
            />
            <Text style={styles.taglineText}>VIRTUAL AI COMPANIONS</Text>
          </View>

          <Text style={[styles.heading, { color: colors.text }]}>
            Your Next Favourite Conversation Starts Here
          </Text>

          <Text style={[styles.subheading, { color: colors.textSecondary }]}>
            Connect with emotionally attentive, witty, and thoughtful AI personalities crafted for genuine listening and shared moments.
          </Text>
        </View>

        {/* Feature Highlights Pills */}
        <View style={styles.highlightsRow}>
          <View
            style={[
              styles.highlightPill,
              {
                backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Ionicons
              name="mic-outline"
              size={15}
              color={CompanionPalette.lavenderAccent}
            />
            <Text style={[styles.highlightText, { color: colors.text }]}>
              Realistic Voice
            </Text>
          </View>

          <View
            style={[
              styles.highlightPill,
              {
                backgroundColor: isDark ? '#231A26' : CompanionPalette.softPinkLight,
                borderColor: isDark ? '#3D2444' : CompanionPalette.softPink,
              },
            ]}>
            <Ionicons
              name="heart-outline"
              size={15}
              color={CompanionPalette.softPinkAccent}
            />
            <Text style={[styles.highlightText, { color: colors.text }]}>
              Deep Memory
            </Text>
          </View>

          <View
            style={[
              styles.highlightPill,
              {
                backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color={CompanionPalette.lavenderAccent}
            />
            <Text style={[styles.highlightText, { color: colors.text }]}>
              Private Space
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <Pressable
            onPress={() => router.push('/signup' as any)}
            style={styles.primaryBtn}
            android_ripple={{ color: '#F472B6' }}>
            <Ionicons name="sparkles" size={18} color="#FFFFFF" />
            <Text style={styles.primaryBtnText}>Create New Account</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/login' as any)}
            style={[
              styles.secondaryBtn,
              {
                backgroundColor: isDark ? '#1C1724' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Ionicons
              name="mail-outline"
              size={18}
              color={CompanionPalette.softPinkAccent}
            />
            <Text style={[styles.secondaryBtnText, { color: colors.text }]}>
              Continue with Email / Log In
            </Text>
          </Pressable>
        </View>

        {/* Fictional AI Disclosure */}
        <View
          style={[
            styles.disclosureBox,
            {
              backgroundColor: isDark ? '#1C1523' : CompanionPalette.softPinkLight,
              borderColor: isDark ? '#332039' : CompanionPalette.softPink,
            },
          ]}>
          <Ionicons
            name="information-circle-outline"
            size={16}
            color={CompanionPalette.softPinkAccent}
            style={{ marginTop: 1 }}
          />
          <Text
            style={[
              styles.disclosureText,
              { color: isDark ? CompanionPalette.softPink : '#831843' },
            ]}>
            <Text style={{ fontWeight: '700' }}>Fictional AI Notice:</Text> All companions in this application are fictional AI personas designed for entertainment and emotional companionship.
          </Text>
        </View>

        {/* Legal Links */}
        <View style={styles.legalRow}>
          <Text style={[styles.legalText, { color: colors.textSecondary }]}>
            By continuing, you agree to our{' '}
          </Text>
          <Pressable onPress={showTerms}>
            <Text style={styles.legalLink}>Terms of Service</Text>
          </Pressable>
          <Text style={[styles.legalText, { color: colors.textSecondary }]}> & </Text>
          <Pressable onPress={showPrivacy}>
            <Text style={styles.legalLink}>Privacy Policy</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 36,
    justifyContent: 'space-between',
  },
  topSection: {
    alignItems: 'center',
    marginTop: 16,
  },
  logoBadgeContainer: {
    marginBottom: 20,
  },
  logoOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(252, 231, 243, 0.4)',
    borderWidth: 2,
    borderColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: CompanionPalette.softPinkAccent,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  logoInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparklePill: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: CompanionPalette.softPinkAccent,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  taglineChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  taglineText: {
    color: CompanionPalette.softPinkAccent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 36,
    letterSpacing: -0.4,
    marginBottom: 12,
  },
  subheading: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
    marginBottom: 20,
  },
  highlightsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 32,
  },
  highlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  primaryBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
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
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  disclosureBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 20,
  },
  disclosureText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },
  legalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  legalText: {
    fontSize: 12,
  },
  legalLink: {
    fontSize: 12,
    fontWeight: '600',
    color: CompanionPalette.softPinkAccent,
    textDecorationLine: 'underline',
  },
});
