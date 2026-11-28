import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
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
import { Companion } from '@/data/companions';

const CATEGORIES = ['✨ All', '🟢 Online', '🎨 Creative', '💖 Romantic', '🧠 Thoughtful'];

export default function DiscoverScreen() {
  const router = useRouter();
  const { companions, likedCompanions, toggleLike, blockedCompanionIds, themeMode } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [activeCategory, setActiveCategory] = useState('✨ All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const visibleCompanions = companions.filter((c) => !blockedCompanionIds.includes(c.id));

  const filteredCompanions = visibleCompanions.filter((c) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.name.toLowerCase().includes(q);
      const matchRole = c.role.toLowerCase().includes(q);
      const matchBio = c.bio.toLowerCase().includes(q);
      const matchInterest = c.interests.some((i) => i.toLowerCase().includes(q));
      if (!matchName && !matchRole && !matchBio && !matchInterest) return false;
    }

    if (activeCategory === '🟢 Online') return c.isOnline;
    if (activeCategory === '🎨 Creative') return c.personality === 'Creative';
    if (activeCategory === '💖 Romantic') return c.personality === 'Romantic';
    if (activeCategory === '🧠 Thoughtful') return c.personality === 'Thoughtful';
    return true;
  });

  const handleResetFilters = () => {
    setActiveCategory('✨ All');
    setSearchQuery('');
    setIsSearchActive(false);
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        <View>
          <View style={styles.brandRow}>
            <Ionicons name="heart" size={16} color={CompanionPalette.softPinkAccent} />
            <Text style={[styles.brandSubtitle, { color: colors.textSecondary }]}>
              AI VIRTUAL COMPANION
            </Text>
          </View>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Find Your Connection
          </Text>
        </View>

        <Pressable
          onPress={() => setIsSearchActive((prev) => !prev)}
          style={[
            styles.iconButton,
            {
              backgroundColor: isSearchActive
                ? CompanionPalette.softPinkAccent
                : isDark
                ? '#1F1A24'
                : CompanionPalette.softPinkLight,
            },
          ]}>
          <Ionicons
            name={isSearchActive ? 'close' : 'search'}
            size={20}
            color={isSearchActive ? '#FFFFFF' : CompanionPalette.softPinkAccent}
          />
        </Pressable>
      </View>

      {/* Expandable Search Input */}
      {isSearchActive && (
        <View style={styles.searchBoxWrapper}>
          <View
            style={[
              styles.searchBox,
              {
                backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Ionicons name="search" size={18} color={CompanionPalette.subtleGray} />
            <TextInput
              placeholder="Search companions, vibes, interests..."
              placeholderTextColor={CompanionPalette.subtleGray}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
              style={[styles.searchInput, { color: colors.text }]}
            />
            {searchQuery ? (
              <Pressable onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
              </Pressable>
            ) : null}
          </View>
        </View>
      )}

      {/* Category Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}>
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => setActiveCategory(category)}
              style={[
                styles.categoryChip,
                isSelected
                  ? {
                      backgroundColor: CompanionPalette.softPinkAccent,
                      borderColor: CompanionPalette.softPinkAccent,
                    }
                  : {
                      backgroundColor: isDark ? '#1A1622' : CompanionPalette.lavenderLight,
                      borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                    },
              ]}>
              <Text
                style={[
                  styles.categoryText,
                  { color: isSelected ? '#FFFFFF' : colors.textSecondary },
                  isSelected && styles.categoryTextActive,
                ]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  const renderCompanionCard = ({ item }: { item: Companion }) => {
    const isLiked = !!likedCompanions[item.id];

    return (
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor: isDark ? '#181420' : '#FFFFFF',
            borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
          },
        ]}>
        {/* Tapping image or body info opens Companion Detail */}
        <Pressable
          onPress={() => router.push(`/companion/${item.id}` as any)}
          style={styles.imageWrapper}>
          <Image
            source={{ uri: item.avatarUrl }}
            style={styles.portraitImage}
            contentFit="cover"
            transition={300}
          />

          {/* Top Badges */}
          <View style={styles.floatingBadgesRow}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: item.isOnline
                    ? 'rgba(16, 185, 129, 0.9)'
                    : 'rgba(113, 113, 122, 0.9)',
                },
              ]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusBadgeText}>
                {item.isOnline ? 'Online' : 'Resting'}
              </Text>
            </View>

            <View style={styles.matchBadge}>
              <Ionicons name="sparkles" size={12} color="#FFFFFF" />
              <Text style={styles.matchBadgeText}>{item.matchRate}% Match</Text>
            </View>
          </View>

          {/* Bottom Card Title Overlay */}
          <View style={styles.imageOverlayGradient}>
            <View style={styles.nameRow}>
              <Text style={styles.companionName}>
                {item.name}, <Text style={styles.companionAge}>{item.age}</Text>
              </Text>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={CompanionPalette.softPinkMedium}
              />
            </View>
            <Text style={styles.companionRole}>{item.role}</Text>
          </View>
        </Pressable>

        {/* Card Details Body */}
        <View style={styles.cardBody}>
          <Pressable
            onPress={() => router.push(`/companion/${item.id}` as any)}
            style={styles.cardInfoTapArea}>
            <Text style={[styles.bioText, { color: colors.textSecondary }]}>
              {item.bio}
            </Text>

            {/* Greeting Prompt Bubble */}
            <View
              style={[
                styles.greetingBubble,
                {
                  backgroundColor: isDark ? '#231B2A' : CompanionPalette.softPinkLight,
                  borderColor: isDark ? '#3C2844' : CompanionPalette.softPink,
                },
              ]}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={16}
                color={CompanionPalette.softPinkAccent}
                style={{ marginTop: 2 }}
              />
              <Text
                style={[
                  styles.greetingText,
                  { color: isDark ? CompanionPalette.softPink : '#831843' },
                ]}>
                &ldquo;{item.greetingPrompt}&rdquo;
              </Text>
            </View>

            {/* Interests Tags */}
            <View style={styles.interestsRow}>
              {item.interests.map((interest, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.interestTag,
                    {
                      backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight,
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
          </Pressable>

          {/* Card Actions */}
          <View style={styles.cardActionsRow}>
            <Pressable
              onPress={() => toggleLike(item.id)}
              style={[
                styles.likeButton,
                {
                  backgroundColor: isDark ? '#221D2C' : CompanionPalette.softPinkLight,
                  borderColor: isDark ? '#3C2844' : CompanionPalette.softPink,
                },
              ]}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={22}
                color={isLiked ? CompanionPalette.softPinkAccent : colors.textSecondary}
              />
            </Pressable>

            <Pressable
              onPress={() => router.push(`/chat/${item.id}` as any)}
              style={styles.chatButton}
              android_ripple={{ color: '#F472B6' }}>
              <Ionicons name="chatbubble" size={16} color="#FFFFFF" />
              <Text style={styles.chatButtonText}>Chat with {item.name}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeContainer, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredCompanions}
        keyExtractor={(item) => item.id}
        renderItem={renderCompanionCard}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View
              style={[
                styles.emptyIconCircle,
                {
                  backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight,
                },
              ]}>
              <Ionicons
                name="search-outline"
                size={32}
                color={CompanionPalette.softPinkAccent}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Companions Found
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              {visibleCompanions.length === 0
                ? 'You have hidden all companions. You can unblock companions in Privacy & Safety.'
                : 'Try searching with another category or keyword.'}
            </Text>
            {(activeCategory !== '✨ All' || searchQuery.trim().length > 0) && (
              <Pressable onPress={handleResetFilters} style={styles.resetFiltersBtn}>
                <Text style={styles.resetFiltersText}>Reset Filters</Text>
              </Pressable>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 30,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  brandSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBoxWrapper: {
    marginBottom: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  categoryScroll: {
    gap: 10,
    paddingRight: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
  },
  categoryTextActive: {
    fontWeight: '700',
  },
  cardContainer: {
    marginHorizontal: 18,
    marginBottom: 24,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#C4B5FD',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.18,
        shadowRadius: 16,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  imageWrapper: {
    width: '100%',
    height: 380,
    position: 'relative',
  },
  portraitImage: {
    width: '100%',
    height: '100%',
  },
  floatingBadgesRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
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
    fontWeight: '600',
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: CompanionPalette.softPinkAccent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  matchBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  imageOverlayGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    backgroundColor: 'rgba(15, 13, 19, 0.75)',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  companionName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  companionAge: {
    fontSize: 22,
    fontWeight: '400',
    color: CompanionPalette.softPink,
  },
  companionRole: {
    fontSize: 13,
    color: CompanionPalette.lavenderLight,
    marginTop: 2,
  },
  cardBody: {
    padding: 18,
    gap: 14,
  },
  cardInfoTapArea: {
    gap: 14,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
  },
  greetingBubble: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  greetingText: {
    flex: 1,
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
    fontWeight: '500',
  },
  interestsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestTag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
  },
  interestText: {
    fontSize: 12,
    fontWeight: '500',
  },
  cardActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  likeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatButton: {
    flex: 1,
    height: 48,
    borderRadius: 24,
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
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 30,
    gap: 10,
  },
  emptyIconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  resetFiltersBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: CompanionPalette.softPinkAccent,
  },
  resetFiltersText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
