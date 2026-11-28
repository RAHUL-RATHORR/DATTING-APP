import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette, MaxContentWidth } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function ProfileScreen() {
  const router = useRouter();
  const {
    userProfile,
    isVip,
    vipTier,
    voiceEnabled,
    setVoiceEnabled,
    notificationsEnabled,
    setNotificationsEnabled,
    themeMode,
    toggleTheme,
    resetMemory,
    logout,
    deleteAccount,
  } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const handleResetMemory = () => {
    Alert.alert(
      '⚠️ Reset Companion Memory?',
      'This will erase all past conversation history and reset companions to their initial state. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetMemory();
            Alert.alert('Memory Cleared', 'All companion chat history has been reset.');
          },
        },
      ]
    );
  };

  const handleEncryptionInfo = () => {
    Alert.alert(
      '🔐 256-Bit Local Encryption',
      'Your AI companion conversations, voice memos, and memories are secured locally on your device storage. We never share or monetize your private chats.',
      [{ text: 'Got it' }]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out?',
      'You are about to log out of your AI Virtual Companion demo session. User-specific demo data will be cleared.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            logout();
            Alert.alert('Logged Out', 'You have been safely signed out.');
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      '🛑 Delete Account?',
      'This will permanently clear your local demo profile, preferences, and companion history.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteAccount();
            Alert.alert('Account Deleted', 'Your local account and data have been cleared.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
          <Pressable
            onPress={() => router.push('/edit-profile' as any)}
            style={[
              styles.editProfileBtn,
              { backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight },
            ]}>
            <Ionicons
              name="pencil"
              size={16}
              color={CompanionPalette.softPinkAccent}
            />
            <Text style={styles.editProfileBtnText}>Edit</Text>
          </Pressable>
        </View>

        {/* User Card */}
        <Pressable
          onPress={() => router.push('/edit-profile' as any)}
          style={[
            styles.userCard,
            {
              backgroundColor: isDark ? '#181420' : '#FFFFFF',
              borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
            },
          ]}>
          <View style={styles.userCardTopRow}>
            <View style={styles.avatarRing}>
              <Image
                source={{ uri: userProfile.avatarUrl }}
                style={styles.avatarImg}
                contentFit="cover"
              />
              {isVip && (
                <View style={styles.vipBadge}>
                  <Ionicons name="diamond" size={11} color="#FFFFFF" />
                </View>
              )}
            </View>

            <View style={styles.userInfo}>
              <View style={styles.userNameRow}>
                <Text style={[styles.userName, { color: colors.text }]}>
                  {userProfile.name}
                </Text>
                {isVip ? (
                  <View style={styles.vipTag}>
                    <Text style={styles.vipTagText}>VIP</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.userHandle, { color: CompanionPalette.softPinkAccent }]}>
                {userProfile.username}
              </Text>
              <Text
                style={[styles.userStatus, { color: colors.textSecondary }]}
                numberOfLines={2}>
                {userProfile.bio}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textSecondary}
            />
          </View>

          {/* Relationship Goal & Interests Preview */}
          <View
            style={[
              styles.profileMetaSection,
              { borderTopColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
            ]}>
            <View style={styles.goalRow}>
              <Ionicons
                name="heart-circle-outline"
                size={16}
                color={CompanionPalette.softPinkAccent}
              />
              <Text style={[styles.goalLabel, { color: colors.textSecondary }]}>
                Goal:{' '}
                <Text style={{ color: colors.text, fontWeight: '600' }}>
                  {userProfile.relationshipGoal}
                </Text>
              </Text>
            </View>

            {userProfile.interests?.length > 0 && (
              <View style={styles.interestsWrap}>
                {userProfile.interests.map((interest, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.interestPill,
                      {
                        backgroundColor: isDark
                          ? '#221D2C'
                          : CompanionPalette.lavenderLight,
                        borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.interestText,
                        {
                          color: isDark
                            ? CompanionPalette.lavenderMedium
                            : CompanionPalette.lavenderAccent,
                        },
                      ]}>
                      {interest}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </Pressable>

        {/* VIP Membership Banner */}
        <Pressable
          onPress={() => router.push('/vip' as any)}
          style={styles.vipBanner}>
          <View style={styles.vipContent}>
            <View style={styles.vipHeaderRow}>
              <View style={styles.vipIconCircle}>
                <Ionicons name="diamond" size={18} color="#FFFFFF" />
              </View>
              <Text style={styles.vipTitle}>
                {isVip ? `AI Companion VIP (${vipTier || 'Active'})` : 'AI Companion VIP Pass'}
              </Text>
            </View>
            <Text style={styles.vipSubtitle}>
              {isVip
                ? 'Your unlimited VIP pass is currently active. Enjoy deep companion memory and voice notes.'
                : 'Unlimited voice notes, ultra-fast responses, and deep personality memory.'}
            </Text>
          </View>
          <View style={styles.vipButton}>
            <Text style={styles.vipButtonText}>
              {isVip ? 'Manage VIP Pass' : 'Upgrade to VIP ✨'}
            </Text>
          </View>
        </Pressable>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            COMPANION PREFERENCES
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: isDark ? '#181420' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            {/* Realistic Voice Mode */}
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: CompanionPalette.lavenderLight },
                  ]}>
                  <Ionicons
                    name="mic"
                    size={18}
                    color={CompanionPalette.lavenderAccent}
                  />
                </View>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Realistic Voice Mode
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Listen to natural companion voice notes
                  </Text>
                </View>
              </View>
              <Switch
                value={voiceEnabled}
                onValueChange={setVoiceEnabled}
                trackColor={{ false: '#71717A', true: CompanionPalette.softPinkAccent }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View
              style={[
                styles.divider,
                { backgroundColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
              ]}
            />

            {/* Companion Notifications */}
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: CompanionPalette.softPinkLight },
                  ]}>
                  <Ionicons
                    name="notifications"
                    size={18}
                    color={CompanionPalette.softPinkAccent}
                  />
                </View>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Companion Check-ins
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Receive cute daily morning/evening messages
                  </Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#71717A', true: CompanionPalette.softPinkAccent }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View
              style={[
                styles.divider,
                { backgroundColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
              ]}
            />

            {/* Dark Mode Toggle */}
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: isDark ? '#2D2338' : '#F4F4F5' },
                  ]}>
                  <Ionicons
                    name={isDark ? 'moon' : 'sunny'}
                    size={18}
                    color={isDark ? CompanionPalette.lavenderAccent : '#EAB308'}
                  />
                </View>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Dark Theme
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    {isDark ? 'Obsidian & lavender night mode' : 'Soft pink & crisp white mode'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#71717A', true: CompanionPalette.softPinkAccent }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* Security & Boundaries Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            SAFETY & PRIVACY
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: isDark ? '#181420' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            {/* Privacy & Safety Navigation */}
            <Pressable
              onPress={() => router.push('/privacy' as any)}
              style={styles.clickableSettingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: CompanionPalette.lavenderLight },
                  ]}>
                  <Ionicons
                    name="shield-checkmark"
                    size={18}
                    color={CompanionPalette.lavenderAccent}
                  />
                </View>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Privacy, Encryption & Safety
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Manage local storage, blocked list & data
                  </Text>
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>

            <View
              style={[
                styles.divider,
                { backgroundColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
              ]}
            />

            {/* Encryption Info */}
            <Pressable
              onPress={handleEncryptionInfo}
              style={styles.clickableSettingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: CompanionPalette.softPinkLight },
                  ]}>
                  <Ionicons
                    name="lock-closed"
                    size={18}
                    color={CompanionPalette.softPinkAccent}
                  />
                </View>
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  Chat Encryption Details
                </Text>
              </View>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={colors.textSecondary}
              />
            </Pressable>

            <View
              style={[
                styles.divider,
                { backgroundColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
              ]}
            />

            {/* Reset Memory */}
            <Pressable
              onPress={handleResetMemory}
              style={styles.clickableSettingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: '#FEE2E2' },
                  ]}>
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color="#DC2626"
                  />
                </View>
                <Text style={[styles.settingLabel, { color: '#EF4444' }]}>
                  Reset All AI Memory & History
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>
        </View>

        {/* Account Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            ACCOUNT
          </Text>

          <View
            style={[
              styles.settingsCard,
              {
                backgroundColor: isDark ? '#181420' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Pressable onPress={handleLogout} style={styles.clickableSettingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight },
                  ]}>
                  <Ionicons
                    name="log-out-outline"
                    size={18}
                    color={colors.text}
                  />
                </View>
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  Log Out
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>

            <View
              style={[
                styles.divider,
                { backgroundColor: isDark ? '#2E2738' : CompanionPalette.borderLight },
              ]}
            />

            <Pressable onPress={handleDeleteAccount} style={styles.clickableSettingRow}>
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.settingIconWrapper,
                    { backgroundColor: '#FEE2E2' },
                  ]}>
                  <Ionicons name="close-circle-outline" size={18} color="#DC2626" />
                </View>
                <Text style={[styles.settingLabel, { color: '#EF4444' }]}>
                  Delete Account
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>
        </View>

        {/* Version Footnote */}
        <Text style={[styles.versionText, { color: colors.textSecondary }]}>
          AI Virtual Companion v1.1.0 • Premium Discovery
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  editProfileBtnText: {
    color: CompanionPalette.softPinkAccent,
    fontSize: 13,
    fontWeight: '700',
  },
  userCard: {
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 16,
    gap: 14,
  },
  userCardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: CompanionPalette.softPinkAccent,
    position: 'relative',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  vipBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: CompanionPalette.softPinkAccent,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
  },
  vipTag: {
    backgroundColor: CompanionPalette.softPinkAccent,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  vipTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  userHandle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  userStatus: {
    fontSize: 12,
    lineHeight: 16,
  },
  profileMetaSection: {
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 10,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  goalLabel: {
    fontSize: 12,
    flex: 1,
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  interestPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  interestText: {
    fontSize: 11,
    fontWeight: '600',
  },
  vipBanner: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 18,
    backgroundColor: '#381A3F',
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: CompanionPalette.softPinkAccent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  vipContent: {
    marginBottom: 14,
  },
  vipHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  vipIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vipTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  vipSubtitle: {
    color: CompanionPalette.softPink,
    fontSize: 13,
    lineHeight: 18,
  },
  vipButton: {
    backgroundColor: CompanionPalette.softPinkAccent,
    borderRadius: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  vipButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  settingsCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  clickableSettingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingTextCol: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  settingSub: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 10,
  },
});
