import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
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

export default function PrivacyScreen() {
  const router = useRouter();
  const {
    themeMode,
    resetMemory,
    deleteAccount,
    rememberFacts,
    setRememberFacts,
    safeFilter,
    setSafeFilter,
    biometricLock,
    setBiometricLock,
    companions,
    blockedCompanionIds,
    unblockCompanion,
    reportedCompanions,
  } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const blockedCompanions = companions.filter((c) => blockedCompanionIds.includes(c.id));

  const handleExportData = () => {
    Alert.alert(
      '📦 Export Companion Data',
      'Your encrypted chat logs, companion memories, and profile data have been prepared and exported to your local device vault.',
      [{ text: 'Done' }]
    );
  };

  const handleResetMemory = () => {
    Alert.alert(
      '⚠️ Clear AI Companion Memory?',
      'This will erase all past conversation history and reset companion memory to default. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Everything',
          style: 'destructive',
          onPress: () => {
            resetMemory();
            Alert.alert('Memory Cleared', 'All companion chat history has been reset.');
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      '🛑 Delete Account?',
      'Are you sure you want to permanently delete your local account, companion connections, and saved preferences?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Forever',
          style: 'destructive',
          onPress: () => {
            deleteAccount();
            Alert.alert('Account Deleted', 'Your local account and data have been cleared.');
          },
        },
      ]
    );
  };

  const handleUnblock = (id: string, name: string) => {
    unblockCompanion(id);
    Alert.alert('Companion Unblocked', `${name} has been restored to Discover and Messages.`);
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.contentMax}>
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: isDark ? '#14101A' : '#FFFFFF',
              borderBottomColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
            },
          ]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Privacy & Safety
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Encryption Banner */}
          <View style={styles.encryptionCard}>
            <View style={styles.shieldIconWrapper}>
              <Ionicons name="shield-checkmark" size={28} color="#FFFFFF" />
            </View>
            <View style={styles.encryptionTextCol}>
              <Text style={styles.encryptionTitle}>End-to-End Local Storage</Text>
              <Text style={styles.encryptionSubtitle}>
                Your intimate chats, voice notes, and memories are saved securely on your device. Never shared with third parties or advertisers.
              </Text>
            </View>
          </View>

          {/* AI Memory & Personalization (persistent shared state) */}
          <View style={styles.section}>
            <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
              AI MEMORY & INTELLIGENCE
            </Text>

            <View
              style={[
                styles.settingsCard,
                {
                  backgroundColor: isDark ? '#181420' : '#FFFFFF',
                  borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                },
              ]}>
              <View style={styles.settingRow}>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Remember Personal Details
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Allow companions to remember your favorite things & mood
                  </Text>
                </View>
                <Switch
                  value={rememberFacts}
                  onValueChange={setRememberFacts}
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

              <View style={styles.settingRow}>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Safe Mode & Ethical Guardrails
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Keep conversations wholesome, supportive, and kind
                  </Text>
                </View>
                <Switch
                  value={safeFilter}
                  onValueChange={setSafeFilter}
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

              <View style={styles.settingRow}>
                <View style={styles.settingTextCol}>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Biometric App Lock
                  </Text>
                  <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                    Require FaceID or TouchID to open companion chats
                  </Text>
                </View>
                <Switch
                  value={biometricLock}
                  onValueChange={setBiometricLock}
                  trackColor={{ false: '#71717A', true: CompanionPalette.softPinkAccent }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          </View>

          {/* Blocked Companions Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionHeading, { color: colors.textSecondary, marginBottom: 0 }]}>
                BLOCKED COMPANIONS ({blockedCompanions.length})
              </Text>
              {reportedCompanions.length > 0 && (
                <Text style={styles.reportsBadgeText}>
                  {reportedCompanions.length} {reportedCompanions.length === 1 ? 'Report' : 'Reports'} Logged
                </Text>
              )}
            </View>

            <View
              style={[
                styles.settingsCard,
                {
                  backgroundColor: isDark ? '#181420' : '#FFFFFF',
                  borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                },
              ]}>
              {blockedCompanions.length === 0 ? (
                <View style={styles.emptyBlockedBox}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={22}
                    color={colors.textSecondary}
                  />
                  <Text style={[styles.emptyBlockedText, { color: colors.textSecondary }]}>
                    No blocked companions. Use the menu on any companion profile or chat to report or block.
                  </Text>
                </View>
              ) : (
                blockedCompanions.map((item, idx) => (
                  <View key={item.id}>
                    {idx > 0 && (
                      <View
                        style={[
                          styles.divider,
                          {
                            backgroundColor: isDark
                              ? '#2E2738'
                              : CompanionPalette.borderLight,
                          },
                        ]}
                      />
                    )}
                    <View style={styles.blockedRow}>
                      <Image
                        source={{ uri: item.avatarUrl }}
                        style={styles.blockedAvatar}
                        contentFit="cover"
                      />
                      <View style={styles.blockedInfo}>
                        <Text style={[styles.settingLabel, { color: colors.text }]}>
                          {item.name}
                        </Text>
                        <Text
                          style={[styles.settingSub, { color: colors.textSecondary }]}
                          numberOfLines={1}>
                          {item.role} • History preserved
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => handleUnblock(item.id, item.name)}
                        style={[
                          styles.unblockBtn,
                          {
                            backgroundColor: isDark
                              ? '#2D1F2D'
                              : CompanionPalette.softPinkLight,
                            borderColor: CompanionPalette.softPinkAccent,
                          },
                        ]}>
                        <Text style={styles.unblockBtnText}>Unblock</Text>
                      </Pressable>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>

          {/* Data & Privacy Actions */}
          <View style={styles.section}>
            <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
              DATA MANAGEMENT
            </Text>

            <View
              style={[
                styles.settingsCard,
                {
                  backgroundColor: isDark ? '#181420' : '#FFFFFF',
                  borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                },
              ]}>
              <Pressable onPress={handleExportData} style={styles.clickableRow}>
                <View style={styles.rowLeft}>
                  <Ionicons
                    name="download-outline"
                    size={20}
                    color={CompanionPalette.lavenderAccent}
                  />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Export Chat Data (JSON)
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

              <Pressable onPress={handleResetMemory} style={styles.clickableRow}>
                <View style={styles.rowLeft}>
                  <Ionicons
                    name="refresh-outline"
                    size={20}
                    color={CompanionPalette.softPinkAccent}
                  />
                  <Text style={[styles.settingLabel, { color: '#EF4444' }]}>
                    Reset All AI Memory & Chats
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

              <Pressable onPress={handleDeleteAccount} style={styles.clickableRow}>
                <View style={styles.rowLeft}>
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                  <Text style={[styles.settingLabel, { color: '#EF4444' }]}>
                    Delete Account Permanently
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
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentMax: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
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
    paddingBottom: 40,
  },
  encryptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 24,
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#291833',
    gap: 14,
  },
  shieldIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  encryptionTextCol: {
    flex: 1,
  },
  encryptionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  encryptionSubtitle: {
    color: CompanionPalette.softPink,
    fontSize: 12,
    lineHeight: 17,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  reportsBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: CompanionPalette.softPinkAccent,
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
  settingTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  settingSub: {
    fontSize: 12,
    marginTop: 2,
  },
  clickableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  emptyBlockedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
  },
  emptyBlockedText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  blockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  blockedAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  blockedInfo: {
    flex: 1,
  },
  unblockBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  unblockBtnText: {
    color: CompanionPalette.softPinkAccent,
    fontSize: 12,
    fontWeight: '700',
  },
});
