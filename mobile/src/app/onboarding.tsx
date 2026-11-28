import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

interface OnboardingSlide {
  id: string;
  badge: string;
  heading: string;
  description: string;
  imageUrls: string[];
  gradientTheme: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    badge: '✦ PERSONALITIES',
    heading: 'Meet Your AI Companions',
    description: 'Discover unique personalities and find someone to talk to, laugh with, and share thoughts anytime.',
    imageUrls: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80',
    ],
    gradientTheme: '#331B39',
  },
  {
    id: '2',
    badge: '✦ REALISTIC VOICE & CHAT',
    heading: 'Conversations That Feel Personal',
    description: 'Enjoy meaningful conversations with characters that match your interests, memories, and emotional mood.',
    imageUrls: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80',
    ],
    gradientTheme: '#221935',
  },
  {
    id: '3',
    badge: '✦ PRIVATE & ENCRYPTED',
    heading: 'Your Space, Your Connection',
    description: 'Explore, chat, and create memorable moments in your own private space secured with local encryption.',
    imageUrls: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=700&q=80',
    ],
    gradientTheme: '#1F1E38',
  },
];

export default function OnboardingScreen() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const { themeMode, completeOnboarding } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);

  // Adaptive visual height keeps normal phones at 380 while avoiding clipping on compact screens
  const visualCardHeight = Math.min(380, Math.max(220, Math.round(screenHeight * 0.42)));

  const handleFinish = () => {
    completeOnboarding();
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    } else {
      handleFinish();
    }
  };

  const syncIndexFromOffset = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (screenWidth <= 0) return;
    const newIdx = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    const boundedIdx = Math.max(0, Math.min(SLIDES.length - 1, newIdx));
    if (boundedIdx !== currentIndex) {
      setCurrentIndex(boundedIdx);
    }
  };

  const renderSlide = ({ item }: { item: OnboardingSlide }) => (
    <ScrollView
      style={{ width: screenWidth }}
      contentContainerStyle={styles.slideScrollContent}
      showsVerticalScrollIndicator={false}
      bounces={false}>
      {/* Visual Collage Card */}
      <View
        style={[
          styles.visualCard,
          { backgroundColor: item.gradientTheme, height: visualCardHeight },
        ]}>
        <View style={styles.imagesRow}>
          <View style={[styles.imageCardWrapper, styles.imageCardLeft]}>
            <Image
              source={{ uri: item.imageUrls[0] }}
              style={styles.portraitImg}
              contentFit="cover"
            />
          </View>
          <View style={[styles.imageCardWrapper, styles.imageCardRight]}>
            <Image
              source={{ uri: item.imageUrls[1] }}
              style={styles.portraitImg}
              contentFit="cover"
            />
          </View>
        </View>

        <View style={styles.badgeWrapper}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      </View>

      {/* Typography Description */}
      <View style={styles.textContainer}>
        <Text style={[styles.heading, { color: colors.text }]}>
          {item.heading}
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {item.description}
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header with Skip */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Ionicons
            name="heart"
            size={18}
            color={CompanionPalette.softPinkAccent}
          />
          <Text style={[styles.logoText, { color: colors.text }]}>AI Companion</Text>
        </View>

        {currentIndex < SLIDES.length - 1 ? (
          <Pressable onPress={handleFinish} style={styles.skipBtn}>
            <Text style={[styles.skipText, { color: colors.textSecondary }]}>
              Skip
            </Text>
          </Pressable>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {/* Swipeable Carousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderSlide}
        getItemLayout={(_, index) => ({
          length: screenWidth,
          offset: screenWidth * index,
          index,
        })}
        onScroll={syncIndexFromOffset}
        scrollEventThrottle={32}
        onMomentumScrollEnd={syncIndexFromOffset}
      />

      {/* Bottom Navigation & Indicator Controls */}
      <View style={styles.bottomControls}>
        {/* Pagination Dots */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                currentIndex === idx
                  ? [styles.activeDot, { backgroundColor: CompanionPalette.softPinkAccent }]
                  : { backgroundColor: isDark ? '#2E2738' : CompanionPalette.lavenderMedium },
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        {currentIndex === SLIDES.length - 1 ? (
          <Pressable onPress={handleFinish} style={styles.getStartedBtn}>
            <Text style={styles.getStartedBtnText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </Pressable>
        ) : (
          <Pressable onPress={handleNext} style={styles.nextBtn}>
            <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
  },
  skipBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  slideScrollContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
  visualCard: {
    width: '100%',
    maxWidth: 460,
    borderRadius: 28,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: CompanionPalette.softPinkAccent,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.22,
        shadowRadius: 20,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  imagesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  imageCardWrapper: {
    width: '54%',
    height: '88%',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    position: 'absolute',
  },
  imageCardLeft: {
    left: '8%',
    transform: [{ rotate: '-6deg' }],
  },
  imageCardRight: {
    right: '8%',
    transform: [{ rotate: '6deg' }],
  },
  portraitImg: {
    width: '100%',
    height: '100%',
  },
  badgeWrapper: {
    position: 'absolute',
    bottom: 18,
    backgroundColor: 'rgba(15, 13, 19, 0.75)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  textContainer: {
    marginTop: 24,
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 10,
  },
  heading: {
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 24,
  },
  nextBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStartedBtn: {
    height: 52,
    paddingHorizontal: 24,
    borderRadius: 26,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  getStartedBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
