import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CompanionActionsModal } from '@/components/CompanionActionsModal';
import { Colors, CompanionPalette, MaxContentWidth } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

const WAVE_HEIGHTS = [12, 20, 14, 26, 18, 22, 14];
const DEMO_VOICE_DURATION_MS = 4500;

export default function CompanionDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    companions,
    likedCompanions,
    toggleLike,
    blockedCompanionIds,
    unblockCompanion,
    themeMode,
  } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const companion = companions.find((c) => c.id === id);
  const isBlocked = companion ? blockedCompanionIds.includes(companion.id) : false;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [actionsModalVisible, setActionsModalVisible] = useState(false);

  const waveAnim = useRef(new Animated.Value(0)).current;
  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [id]);

  useEffect(() => {
    if (isPlayingVoice) {
      const loopAnim = Animated.loop(
        Animated.sequence([
          Animated.timing(waveAnim, {
            toValue: 1,
            duration: 380,
            useNativeDriver: true,
          }),
          Animated.timing(waveAnim, {
            toValue: 0,
            duration: 380,
            useNativeDriver: true,
          }),
        ])
      );
      loopAnim.start();

      voiceTimerRef.current = setTimeout(() => {
        setIsPlayingVoice(false);
      }, DEMO_VOICE_DURATION_MS);

      return () => {
        loopAnim.stop();
        if (voiceTimerRef.current) {
          clearTimeout(voiceTimerRef.current);
          voiceTimerRef.current = null;
        }
      };
    } else {
      waveAnim.setValue(0);
      if (voiceTimerRef.current) {
        clearTimeout(voiceTimerRef.current);
        voiceTimerRef.current = null;
      }
    }
  }, [isPlayingVoice, waveAnim]);

  if (!companion || isBlocked) {
    return (
      <View
        style={[
          styles.fallbackContainer,
          { backgroundColor: colors.background, paddingTop: insets.top },
        ]}>
        <View
          style={[
            styles.fallbackIconCircle,
            { backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight },
          ]}>
          <Ionicons
            name={isBlocked ? 'ban-outline' : 'person-outline'}
            size={36}
            color={CompanionPalette.softPinkAccent}
          />
        </View>
        <Text style={[styles.fallbackTitle, { color: colors.text }]}>
          {isBlocked && companion ? `${companion.name} is Blocked` : 'Companion Not Found'}
        </Text>
        <Text style={[styles.fallbackSubtitle, { color: colors.textSecondary }]}>
          {isBlocked
            ? 'You have blocked this companion. Unblock them here or in Privacy & Safety to resume viewing.'
            : 'This companion profile could not be located.'}
        </Text>
        <View style={styles.fallbackButtonsRow}>
          {isBlocked && companion && (
            <Pressable
              onPress={() => unblockCompanion(companion.id)}
              style={styles.fallbackPrimaryBtn}>
              <Text style={styles.fallbackPrimaryText}>Unblock {companion.name}</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => router.back()}
            style={[
              styles.fallbackSecondaryBtn,
              {
                backgroundColor: isDark ? '#1F1A28' : CompanionPalette.lavenderLight,
              },
            ]}>
            <Text style={[styles.fallbackSecondaryText, { color: colors.text }]}>
              Go Back
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const isLiked = !!likedCompanions[companion.id];
  const images = companion.galleryUrls?.length ? companion.galleryUrls : [companion.avatarUrl];
  const activeImage = images[selectedImageIndex] || companion.avatarUrl;

  const toggleVoicePreview = () => {
    setIsPlayingVoice((prev) => !prev);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 100 + Math.max(insets.bottom, 16) },
        ]}>
        {/* Hero Image Container */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: activeImage }}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />

          {/* Top Floating Navigation Bar */}
          <View style={[styles.topNav, { paddingTop: Math.max(insets.top + 8, 16) }]}>
            <Pressable onPress={() => router.back()} style={styles.circleButton}>
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </Pressable>

            <View style={styles.topRightActions}>
              <Pressable
                onPress={() => toggleLike(companion.id)}
                style={[
                  styles.circleButton,
                  isLiked && { backgroundColor: CompanionPalette.softPinkAccent },
                ]}>
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={22}
                  color="#FFFFFF"
                />
              </Pressable>

              <Pressable
                onPress={() => setActionsModalVisible(true)}
                style={styles.circleButton}>
                <Ionicons name="ellipsis-horizontal" size={22} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>

          {/* Floating Image Badges */}
          <View style={styles.heroBadges}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: companion.isOnline
                    ? 'rgba(16, 185, 129, 0.9)'
                    : 'rgba(113, 113, 122, 0.9)',
                },
              ]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusBadgeText}>
                {companion.isOnline ? 'Online Now' : 'Resting'}
              </Text>
            </View>

            <View style={styles.matchBadge}>
              <Ionicons name="sparkles" size={14} color="#FFFFFF" />
              <Text style={styles.matchBadgeText}>{companion.matchRate}% Match</Text>
            </View>
          </View>
        </View>

        <View style={styles.bodyWrapper}>
          {/* Gallery Thumbnails (same character crops only) */}
          {images.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbnailsScroll}>
              {images.map((img, idx) => (
                <Pressable
                  key={idx}
                  onPress={() => setSelectedImageIndex(idx)}
                  style={[
                    styles.thumbnailWrapper,
                    selectedImageIndex === idx && {
                      borderColor: CompanionPalette.softPinkAccent,
                      borderWidth: 2,
                    },
                  ]}>
                  <Image
                    source={{ uri: img }}
                    style={styles.thumbnailImg}
                    contentFit="cover"
                  />
                </Pressable>
              ))}
            </ScrollView>
          )}

          {/* Main Details Body */}
          <View style={styles.detailsBody}>
            {/* Name & Role */}
            <View style={styles.titleSection}>
              <View style={styles.nameRow}>
                <Text style={[styles.nameText, { color: colors.text }]}>
                  {companion.name}, <Text style={styles.ageText}>{companion.age}</Text>
                </Text>
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color={CompanionPalette.softPinkAccent}
                />
              </View>
              <Text style={[styles.roleText, { color: CompanionPalette.softPinkAccent }]}>
                {companion.role}
              </Text>
              <Text style={[styles.taglineText, { color: colors.textSecondary }]}>
                {companion.tagline}
              </Text>
            </View>

            {/* Simulated Demo Voice Preview Player */}
            <View
              style={[
                styles.voiceCard,
                {
                  backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                  borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                },
              ]}>
              <Pressable onPress={toggleVoicePreview} style={styles.voicePlayBtn}>
                <Ionicons
                  name={isPlayingVoice ? 'pause' : 'play'}
                  size={20}
                  color="#FFFFFF"
                />
              </Pressable>
              <View style={styles.voiceInfo}>
                <View style={styles.voiceTitleRow}>
                  <Text style={[styles.voiceTitle, { color: colors.text }]}>
                    {companion.voiceStyle}
                  </Text>
                  <View style={styles.demoTag}>
                    <Text style={styles.demoTagText}>DEMO</Text>
                  </View>
                </View>
                <Text style={[styles.voiceSubtitle, { color: colors.textSecondary }]}>
                  {isPlayingVoice
                    ? 'Playing simulated voice greeting (4.5s)...'
                    : 'Tap to preview simulated voice style'}
                </Text>
              </View>
              <View style={styles.soundWaveRow}>
                {WAVE_HEIGHTS.map((height, i) => {
                  const scaleY = isPlayingVoice
                    ? waveAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: i % 2 === 0 ? [0.45, 1.0] : [1.0, 0.45],
                      })
                    : 1;
                  return (
                    <Animated.View
                      key={i}
                      style={[
                        styles.soundWaveBar,
                        {
                          height: isPlayingVoice ? height : 8,
                          backgroundColor: isPlayingVoice
                            ? CompanionPalette.softPinkAccent
                            : colors.textSecondary,
                          transform: [{ scaleY }],
                        },
                      ]}
                    />
                  );
                })}
              </View>
            </View>

            {/* Greeting Prompt Quote */}
            <View
              style={[
                styles.quoteBox,
                {
                  backgroundColor: isDark ? '#221929' : CompanionPalette.softPinkLight,
                  borderColor: isDark ? '#3D2444' : CompanionPalette.softPink,
                },
              ]}>
              <Ionicons
                name="chatbubble-ellipses"
                size={18}
                color={CompanionPalette.softPinkAccent}
                style={{ marginTop: 2 }}
              />
              <Text
                style={[
                  styles.quoteText,
                  { color: isDark ? CompanionPalette.softPink : '#831843' },
                ]}>
                &ldquo;{companion.greetingPrompt}&rdquo;
              </Text>
            </View>

            {/* About Biography */}
            <View style={styles.section}>
              <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
                ABOUT ME
              </Text>
              <Text style={[styles.bioBody, { color: colors.text }]}>
                {companion.bio}
              </Text>
            </View>

            {/* Conversation Style */}
            <View style={styles.section}>
              <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
                CONVERSATION STYLE
              </Text>
              <View
                style={[
                  styles.styleCard,
                  {
                    backgroundColor: isDark ? '#1C1724' : '#FFFFFF',
                    borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                  },
                ]}>
                <Ionicons
                  name="sparkles"
                  size={18}
                  color={CompanionPalette.lavenderAccent}
                />
                <Text style={[styles.styleText, { color: colors.text }]}>
                  {companion.conversationStyle}
                </Text>
              </View>
            </View>

            {/* Interests & Passions */}
            <View style={styles.section}>
              <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
                INTERESTS & PASSIONS
              </Text>
              <View style={styles.tagsContainer}>
                {companion.interests.map((interest, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.tagBadge,
                      {
                        backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight,
                        borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.tagText,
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
            </View>

            {/* Hobbies */}
            {companion.hobbies && (
              <View style={styles.section}>
                <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
                  FAVORITE ACTIVITIES
                </Text>
                <View style={styles.tagsContainer}>
                  {companion.hobbies.map((hobby, idx) => (
                    <View
                      key={idx}
                      style={[
                        styles.tagBadge,
                        {
                          backgroundColor: isDark ? '#1E1926' : CompanionPalette.softPinkLight,
                          borderColor: isDark ? '#3D2444' : CompanionPalette.softPink,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.tagText,
                          { color: isDark ? CompanionPalette.softPink : '#9D174D' },
                        ]}>
                        ✦ {hobby}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Safe-area Aware Floating Bottom Action Bar */}
      <View
        style={[
          styles.bottomActionBar,
          {
            backgroundColor: isDark ? '#14101A' : '#FFFFFF',
            borderTopColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}>
        <Pressable
          onPress={() => toggleLike(companion.id)}
          style={[
            styles.bottomLikeBtn,
            {
              backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight,
              borderColor: isDark ? '#3D2444' : CompanionPalette.softPink,
            },
          ]}>
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={24}
            color={isLiked ? CompanionPalette.softPinkAccent : colors.textSecondary}
          />
        </Pressable>

        <Pressable
          onPress={() => router.push(`/chat/${companion.id}` as any)}
          style={styles.bottomChatBtn}>
          <Ionicons name="chatbubbles" size={20} color="#FFFFFF" />
          <Text style={styles.bottomChatBtnText}>Start Chatting</Text>
        </Pressable>
      </View>

      {/* Report / Block Menu Modal */}
      <CompanionActionsModal
        visible={actionsModalVisible}
        companion={companion}
        onClose={() => setActionsModalVisible(false)}
        onBlocked={() => router.replace('/' as Href)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  bodyWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  heroContainer: {
    width: '100%',
    height: 440,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  topNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 13, 19, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  heroBadges: {
    position: 'absolute',
    bottom: 16,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: CompanionPalette.softPinkAccent,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  matchBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  thumbnailsScroll: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  thumbnailWrapper: {
    width: 64,
    height: 64,
    borderRadius: 14,
    overflow: 'hidden',
  },
  thumbnailImg: {
    width: '100%',
    height: '100%',
  },
  detailsBody: {
    paddingHorizontal: 20,
    gap: 20,
    paddingTop: 10,
  },
  titleSection: {
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nameText: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  ageText: {
    fontWeight: '400',
  },
  roleText: {
    fontSize: 16,
    fontWeight: '600',
  },
  taglineText: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  voiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    gap: 12,
  },
  voicePlayBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: CompanionPalette.lavenderAccent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceInfo: {
    flex: 1,
  },
  voiceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  voiceTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  demoTag: {
    backgroundColor: 'rgba(139, 92, 246, 0.16)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  demoTagText: {
    color: CompanionPalette.lavenderAccent,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  voiceSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  soundWaveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 30,
  },
  soundWaveBar: {
    width: 3,
    borderRadius: 2,
  },
  quoteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  quoteText: {
    flex: 1,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
    fontWeight: '500',
  },
  section: {
    gap: 8,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  bioBody: {
    fontSize: 15,
    lineHeight: 22,
  },
  styleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  styleText: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },
  bottomActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  bottomLikeBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomChatBtn: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  bottomChatBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  fallbackContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  fallbackIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  fallbackTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  fallbackSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  fallbackButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  fallbackPrimaryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: CompanionPalette.softPinkAccent,
  },
  fallbackPrimaryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  fallbackSecondaryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  fallbackSecondaryText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
