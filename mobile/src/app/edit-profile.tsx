import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette, MaxContentWidth } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PRESET_AVATARS } from '@/data/companions';

const GOAL_OPTIONS = [
  'Meaningful Emotional Connection',
  'Casual Conversations & Banter',
  'Creative Collaborator & Muse',
  'Mindfulness & Daily Debrief',
];

const AVAILABLE_INTERESTS = [
  '🎨 Modern Art',
  '🎧 Indie Music',
  '☕ Coffee Craft',
  '🌌 Astronomy',
  '📖 Classical Books',
  '🌿 Hiking Trails',
  '💻 Tech & Coding',
  '🎬 Cinema Critique',
  '🍲 Cooking',
];

export default function EditProfileScreen() {
  const router = useRouter();
  const { userProfile, updateUserProfile, themeMode } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [avatarUrl, setAvatarUrl] = useState(userProfile.avatarUrl);
  const [name, setName] = useState(userProfile.name);
  const [username, setUsername] = useState(userProfile.username);
  const [bio, setBio] = useState(userProfile.bio);
  const [relationshipGoal, setRelationshipGoal] = useState(userProfile.relationshipGoal);
  const [interests, setInterests] = useState<string[]>(userProfile.interests || []);
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests((prev) => prev.filter((i) => i !== interest));
    } else {
      setInterests((prev) => [...prev, interest]);
    }
  };

  const handleSelectPresetAvatar = (url: string) => {
    setAvatarUrl(url);
    updateUserProfile({ avatarUrl: url });
    setAvatarModalVisible(false);
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter your display name.');
      return;
    }
    updateUserProfile({
      avatarUrl,
      name: name.trim(),
      username: username.trim(),
      bio: bio.trim(),
      relationshipGoal,
      interests,
    });
    Alert.alert('Profile Saved', 'Your profile preferences have been updated.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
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
          <Pressable onPress={() => router.back()} style={styles.headerBtn}>
            <Text style={[styles.headerBtnText, { color: colors.textSecondary }]}>
              Cancel
            </Text>
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>
          <Pressable onPress={handleSave} style={styles.headerBtn}>
            <Text
              style={[
                styles.headerBtnText,
                { color: CompanionPalette.softPinkAccent, fontWeight: '700' },
              ]}>
              Save
            </Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {/* Avatar Section (fully clickable) */}
            <View style={styles.avatarSection}>
              <Pressable
                onPress={() => setAvatarModalVisible(true)}
                style={styles.avatarPressable}>
                <View style={styles.avatarWrapper}>
                  <Image
                    source={{ uri: avatarUrl }}
                    style={styles.avatarImg}
                    contentFit="cover"
                  />
                  <View style={styles.cameraBadge}>
                    <Ionicons name="camera" size={16} color="#FFFFFF" />
                  </View>
                </View>
                <Text
                  style={[
                    styles.changePhotoText,
                    { color: CompanionPalette.softPinkAccent },
                  ]}>
                  Change Avatar
                </Text>
              </Pressable>
            </View>

            {/* Inputs */}
            <View style={styles.formSection}>
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  DISPLAY NAME
                </Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor={CompanionPalette.subtleGray}
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                      borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  USERNAME
                </Text>
                <TextInput
                  value={username}
                  onChangeText={setUsername}
                  placeholder="@username"
                  placeholderTextColor={CompanionPalette.subtleGray}
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                      borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  ABOUT YOU / BIO
                </Text>
                <TextInput
                  value={bio}
                  onChangeText={setBio}
                  placeholder="Tell your companion what makes you unique..."
                  placeholderTextColor={CompanionPalette.subtleGray}
                  multiline
                  numberOfLines={3}
                  style={[
                    styles.textArea,
                    {
                      backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                      borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              {/* Relationship Goal */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  WHAT ARE YOU LOOKING FOR?
                </Text>
                <View style={styles.goalChips}>
                  {GOAL_OPTIONS.map((goal) => {
                    const isSelected = relationshipGoal === goal;
                    return (
                      <Pressable
                        key={goal}
                        onPress={() => setRelationshipGoal(goal)}
                        style={[
                          styles.goalChip,
                          isSelected
                            ? {
                                backgroundColor: CompanionPalette.softPinkAccent,
                                borderColor: CompanionPalette.softPinkAccent,
                              }
                            : {
                                backgroundColor: isDark
                                  ? '#1C1724'
                                  : CompanionPalette.lavenderLight,
                                borderColor: isDark
                                  ? '#2E2738'
                                  : CompanionPalette.borderLight,
                              },
                        ]}>
                        <Text
                          style={[
                            styles.goalText,
                            { color: isSelected ? '#FFFFFF' : colors.text },
                            isSelected && { fontWeight: '700' },
                          ]}>
                          {goal}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Interests selection */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
                  YOUR FAVORITE TOPICS
                </Text>
                <View style={styles.interestChips}>
                  {AVAILABLE_INTERESTS.map((interest) => {
                    const isSelected = interests.includes(interest);
                    return (
                      <Pressable
                        key={interest}
                        onPress={() => toggleInterest(interest)}
                        style={[
                          styles.interestChip,
                          isSelected
                            ? {
                                backgroundColor: isDark
                                  ? '#2D1F2D'
                                  : CompanionPalette.softPinkLight,
                                borderColor: CompanionPalette.softPinkAccent,
                              }
                            : {
                                backgroundColor: isDark
                                  ? '#1C1724'
                                  : CompanionPalette.lavenderLight,
                                borderColor: isDark
                                  ? '#2E2738'
                                  : CompanionPalette.borderLight,
                              },
                        ]}>
                        <Text
                          style={[
                            styles.interestText,
                            {
                              color: isSelected
                                ? CompanionPalette.softPinkAccent
                                : colors.textSecondary,
                              fontWeight: isSelected ? '700' : '500',
                            },
                          ]}>
                          {interest}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>

      {/* Preset Avatar Picker Modal */}
      <Modal
        visible={avatarModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAvatarModalVisible(false)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setAvatarModalVisible(false)}>
          <Pressable
            style={[
              styles.modalCard,
              {
                backgroundColor: isDark ? '#181420' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}
            onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Choose Preset Avatar
              </Text>
              <Pressable
                onPress={() => setAvatarModalVisible(false)}
                style={styles.modalCloseBtn}>
                <Ionicons name="close" size={20} color={colors.textSecondary} />
              </Pressable>
            </View>

            <Text style={[styles.modalSubtitle, { color: colors.textSecondary }]}>
              Tap an avatar below to apply it immediately.
            </Text>

            <View style={styles.avatarGrid}>
              {PRESET_AVATARS.map((preset) => {
                const isSelected = avatarUrl === preset.url;
                return (
                  <Pressable
                    key={preset.id}
                    onPress={() => handleSelectPresetAvatar(preset.url)}
                    style={styles.presetItem}>
                    <View
                      style={[
                        styles.presetRing,
                        isSelected
                          ? {
                              borderColor: CompanionPalette.softPinkAccent,
                              borderWidth: 3,
                            }
                          : {
                              borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                              borderWidth: 1.5,
                            },
                      ]}>
                      <Image
                        source={{ uri: preset.url }}
                        style={styles.presetImg}
                        contentFit="cover"
                      />
                      {isSelected && (
                        <View style={styles.presetCheckBadge}>
                          <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                        </View>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.presetLabel,
                        {
                          color: isSelected
                            ? CompanionPalette.softPinkAccent
                            : colors.textSecondary,
                          fontWeight: isSelected ? '700' : '500',
                        },
                      ]}>
                      {preset.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerBtn: {
    paddingVertical: 4,
  },
  headerBtnText: {
    fontSize: 15,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatarPressable: {
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  avatarImg: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: CompanionPalette.softPinkAccent,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: CompanionPalette.softPinkAccent,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '700',
  },
  formSection: {
    paddingHorizontal: 20,
    gap: 18,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  textInput: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  textArea: {
    minHeight: 80,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  goalChips: {
    gap: 8,
  },
  goalChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  goalText: {
    fontSize: 13,
  },
  interestChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1,
  },
  interestText: {
    fontSize: 12,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 13, 19, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalSubtitle: {
    fontSize: 13,
    marginBottom: 18,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  presetItem: {
    width: '31%',
    alignItems: 'center',
    gap: 6,
  },
  presetRing: {
    width: 78,
    height: 78,
    borderRadius: 39,
    padding: 2,
    position: 'relative',
  },
  presetImg: {
    width: '100%',
    height: '100%',
    borderRadius: 36,
  },
  presetCheckBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  presetLabel: {
    fontSize: 12,
  },
});
