import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Href, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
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

export default function ChatsScreen() {
  const router = useRouter();
  const {
    companions,
    chatMessages,
    blockedCompanionIds,
    lastActivityAt,
    themeMode,
  } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [searchQuery, setSearchQuery] = useState('');

  const visibleCompanions = companions.filter((c) => !blockedCompanionIds.includes(c.id));

  // Sort conversations by latest message activity descending
  const sortedCompanions = [...visibleCompanions].sort(
    (a, b) => (lastActivityAt[b.id] || 0) - (lastActivityAt[a.id] || 0)
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search by companion name AND message text
  const filteredList = sortedCompanions.filter((c) => {
    if (!normalizedQuery) return true;
    const matchName = c.name.toLowerCase().includes(normalizedQuery);
    const matchRecent = c.recentMessage.toLowerCase().includes(normalizedQuery);
    const thread = chatMessages[c.id] || [];
    const matchThread = thread.some((m) =>
      m.text.toLowerCase().includes(normalizedQuery)
    );
    return matchName || matchRecent || matchThread;
  });

  const activeOnlineCompanions = visibleCompanions.filter((c) => c.isOnline);

  const renderActiveStories = () => {
    if (activeOnlineCompanions.length === 0) return null;
    return (
      <View style={styles.storiesContainer}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          ACTIVE NOW
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesScroll}>
          {activeOnlineCompanions.map((companion) => (
            <Pressable
              key={companion.id}
              onPress={() => router.push(`/chat/${companion.id}` as any)}
              style={styles.storyItem}>
              <View
                style={[
                  styles.storyAvatarRing,
                  {
                    borderColor: CompanionPalette.softPinkAccent,
                  },
                ]}>
                <Image
                  source={{ uri: companion.avatarUrl }}
                  style={styles.storyAvatar}
                  contentFit="cover"
                />
                <View style={styles.onlineDot} />
              </View>
              <Text
                style={[styles.storyName, { color: colors.text }]}
                numberOfLines={1}>
                {companion.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderChatItem = ({ item }: { item: Companion }) => (
    <Pressable
      onPress={() => router.push(`/chat/${item.id}` as any)}
      style={({ pressed }) => [
        styles.chatItem,
        {
          backgroundColor: pressed
            ? isDark
              ? '#1F1A26'
              : CompanionPalette.softPinkLight
            : 'transparent',
          borderBottomColor: isDark ? '#231D2C' : CompanionPalette.borderLight,
        },
      ]}>
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: item.avatarUrl }}
          style={styles.chatAvatar}
          contentFit="cover"
        />
        {item.isOnline && <View style={styles.chatOnlineDot} />}
      </View>

      <View style={styles.chatInfo}>
        <View style={styles.chatNameRow}>
          <Text style={[styles.chatName, { color: colors.text }]}>
            {item.name}
          </Text>
          <Text style={[styles.chatTime, { color: colors.textSecondary }]}>
            {item.messageTime}
          </Text>
        </View>

        <View style={styles.messageRow}>
          <Text
            style={[
              styles.lastMessage,
              {
                color: item.unreadCount ? colors.text : colors.textSecondary,
                fontWeight: item.unreadCount ? '600' : '400',
              },
            ]}
            numberOfLines={1}>
            {item.recentMessage}
          </Text>

          {item.unreadCount ? (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.contentMax}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Messages</Text>
          <Pressable
            onPress={() => router.navigate('/' as Href)}
            style={[
              styles.headerIconBtn,
              { backgroundColor: isDark ? '#1F1A26' : CompanionPalette.softPinkLight },
            ]}>
            <Ionicons
              name="sparkles-outline"
              size={18}
              color={CompanionPalette.softPinkAccent}
            />
          </Pressable>
        </View>

        {/* Search Input */}
        <View style={styles.searchWrapper}>
          <View
            style={[
              styles.searchBar,
              {
                backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Ionicons
              name="search"
              size={18}
              color={CompanionPalette.subtleGray}
            />
            <TextInput
              placeholder="Search names or messages..."
              placeholderTextColor={CompanionPalette.subtleGray}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: colors.text }]}
            />
            {searchQuery ? (
              <Pressable onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
              </Pressable>
            ) : null}
          </View>
        </View>

        <FlatList
          data={filteredList}
          keyExtractor={(item) => item.id}
          renderItem={renderChatItem}
          ListHeaderComponent={renderActiveStories}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={filteredList.length === 0 ? styles.emptyListContent : undefined}
          ListEmptyComponent={
            <View style={styles.emptyStateContainer}>
              <View
                style={[
                  styles.emptyIconCircle,
                  {
                    backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight,
                  },
                ]}>
                <Ionicons
                  name={normalizedQuery ? 'search-outline' : 'chatbubbles-outline'}
                  size={30}
                  color={CompanionPalette.softPinkAccent}
                />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                {normalizedQuery ? 'No Conversations Found' : 'No Active Conversations'}
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                {normalizedQuery
                  ? `No companion names or messages matched "${searchQuery.trim()}".`
                  : 'All active conversations are currently hidden or blocked.'}
              </Text>
              {normalizedQuery ? (
                <Pressable
                  onPress={() => setSearchQuery('')}
                  style={styles.resetSearchBtn}>
                  <Ionicons name="refresh" size={15} color="#FFFFFF" />
                  <Text style={styles.resetSearchText}>Reset Search</Text>
                </Pressable>
              ) : null}
            </View>
          }
        />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchWrapper: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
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
    height: '100%',
  },
  storiesContainer: {
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  storiesScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  storyItem: {
    alignItems: 'center',
    width: 68,
  },
  storyAvatarRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 2.5,
    padding: 2,
    position: 'relative',
  },
  storyAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  storyName: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 14,
  },
  chatAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  chatOnlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  chatInfo: {
    flex: 1,
  },
  chatNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '700',
  },
  chatTime: {
    fontSize: 12,
  },
  messageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 13,
    flex: 1,
    marginRight: 10,
  },
  unreadBadge: {
    backgroundColor: CompanionPalette.softPinkAccent,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyListContent: {
    flexGrow: 1,
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 44,
    gap: 10,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  resetSearchBtn: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: CompanionPalette.softPinkAccent,
  },
  resetSearchText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
