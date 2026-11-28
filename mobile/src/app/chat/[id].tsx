import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CompanionActionsModal } from '@/components/CompanionActionsModal';
import { Colors, CompanionPalette, MaxContentWidth } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { ChatMessage } from '@/data/companions';

const QUICK_PROMPTS = [
  'Tell me about your day 🌸',
  'What are you reading right now? 📖',
  'Send me a sweet thought ✨',
  'What inspires you most? 🎨',
];

export default function IndividualChatScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    companions,
    chatMessages,
    sendMessage,
    isTyping,
    markConversationAsRead,
    setActiveChatId,
    blockedCompanionIds,
    unblockCompanion,
    themeMode,
  } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const companion = companions.find((c) => c.id === id);
  const companionId = companion?.id || '';
  const isBlocked = companion ? blockedCompanionIds.includes(companion.id) : false;

  const messages = companion ? chatMessages[companion.id] || [] : [];
  const typing = companion ? !!isTyping[companion.id] : false;

  const [inputText, setInputText] = useState('');
  const [actionsModalVisible, setActionsModalVisible] = useState(false);
  const flatListRef = useRef<FlatList<ChatMessage>>(null);
  const typingAnim = useRef(new Animated.Value(0)).current;

  // Keep activeChatId synchronized while screen is focused so simulated replies never increment unread count
  useFocusEffect(
    useCallback(() => {
      if (!companionId || isBlocked) return;
      setActiveChatId(companionId);
      markConversationAsRead(companionId);

      return () => {
        setActiveChatId(null);
      };
    }, [companionId, isBlocked, markConversationAsRead, setActiveChatId])
  );

  useEffect(() => {
    if (!typing) {
      typingAnim.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(typingAnim, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(typingAnim, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [typing, typingAnim]);

  useEffect(() => {
    if (!companionId) return;
    const scrollTimer = setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
    return () => clearTimeout(scrollTimer);
  }, [companionId, messages.length, typing]);

  if (!companion || isBlocked) {
    return (
      <SafeAreaView
        edges={['top', 'bottom']}
        style={[styles.fallbackContainer, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.fallbackIconCircle,
            { backgroundColor: isDark ? '#1F1A28' : CompanionPalette.softPinkLight },
          ]}>
          <Ionicons
            name={isBlocked ? 'ban-outline' : 'chatbubbles-outline'}
            size={34}
            color={CompanionPalette.softPinkAccent}
          />
        </View>
        <Text style={[styles.fallbackTitle, { color: colors.text }]}>
          {isBlocked && companion ? `${companion.name} is Blocked` : 'Conversation Unavailable'}
        </Text>
        <Text style={[styles.fallbackSubtitle, { color: colors.textSecondary }]}>
          {isBlocked
            ? 'This conversation is hidden while the companion is blocked. Your chat history remains safely stored.'
            : 'We could not find this companion conversation.'}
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
              { backgroundColor: isDark ? '#1F1A28' : CompanionPalette.lavenderLight },
            ]}>
            <Text style={[styles.fallbackSecondaryText, { color: colors.text }]}>
              Go Back
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(companion.id, inputText);
    setInputText('');
  };

  const handleQuickPrompt = (prompt: string) => {
    sendMessage(companion.id, prompt);
  };

  const handleVoiceCall = () => {
    Alert.alert(
      '🎙️ VIP Voice Call (Demo)',
      `Simulated high-definition AI voice stream with ${companion.name}.\n\nVoice style: ${companion.voiceStyle}.`,
      [{ text: 'End Demo', style: 'cancel' }]
    );
  };

  const handleVideoCall = () => {
    Alert.alert(
      '📹 Live Avatar Session (Demo)',
      `Simulated live avatar video session preview for ${companion.name}.`,
      [{ text: 'Dismiss', style: 'cancel' }]
    );
  };

  const renderMessageItem = ({ item }: { item: ChatMessage }) => {
    const isUser = item.sender === 'user';

    return (
      <View
        style={[
          styles.messageRow,
          isUser ? styles.userMessageRow : styles.companionMessageRow,
        ]}>
        {!isUser && (
          <Image
            source={{ uri: companion.avatarUrl }}
            style={styles.messageAvatar}
            contentFit="cover"
          />
        )}

        <View
          style={[
            styles.bubbleContainer,
            isUser
              ? [styles.userBubble, { backgroundColor: CompanionPalette.softPinkAccent }]
              : [
                  styles.companionBubble,
                  {
                    backgroundColor: isDark ? '#231B2A' : CompanionPalette.lavenderLight,
                    borderColor: isDark ? '#3C2844' : CompanionPalette.borderLight,
                  },
                ],
          ]}>
          <Text
            style={[
              styles.messageText,
              { color: isUser ? '#FFFFFF' : colors.text },
            ]}>
            {item.text}
          </Text>

          <View style={styles.timestampRow}>
            <Text
              style={[
                styles.timestampText,
                { color: isUser ? 'rgba(255, 255, 255, 0.75)' : colors.textSecondary },
              ]}>
              {item.timestamp}
            </Text>
            {isUser && (
              <Ionicons
                name="checkmark-done"
                size={14}
                color="rgba(255, 255, 255, 0.85)"
              />
            )}
          </View>
        </View>
      </View>
    );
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
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </Pressable>

          <Pressable
            onPress={() => router.push(`/companion/${companion.id}` as any)}
            style={styles.headerProfile}>
            <View style={styles.headerAvatarWrapper}>
              <Image
                source={{ uri: companion.avatarUrl }}
                style={styles.headerAvatar}
                contentFit="cover"
              />
              {companion.isOnline && <View style={styles.onlineBadge} />}
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.headerNameRow}>
                <Text
                  style={[styles.headerName, { color: colors.text }]}
                  numberOfLines={1}>
                  {companion.name}
                </Text>
                <Ionicons
                  name="checkmark-circle"
                  size={15}
                  color={CompanionPalette.softPinkAccent}
                />
              </View>
              <Text
                style={[
                  styles.headerStatus,
                  { color: typing ? CompanionPalette.softPinkAccent : colors.textSecondary },
                ]}>
                {typing
                  ? 'Typing thoughts...'
                  : companion.isOnline
                  ? 'Active Now'
                  : 'Resting'}
              </Text>
            </View>
          </Pressable>

          <View style={styles.headerActions}>
            <Pressable onPress={handleVoiceCall} style={styles.actionIconBtn}>
              <Ionicons
                name="call-outline"
                size={20}
                color={CompanionPalette.softPinkAccent}
              />
            </Pressable>
            <Pressable onPress={handleVideoCall} style={styles.actionIconBtn}>
              <Ionicons
                name="videocam-outline"
                size={21}
                color={CompanionPalette.lavenderAccent}
              />
            </Pressable>
            <Pressable
              onPress={() => setActionsModalVisible(true)}
              style={styles.actionIconBtn}>
              <Ionicons
                name="ellipsis-vertical"
                size={19}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>
        </View>

        <KeyboardAvoidingView style={styles.chatArea} behavior="padding">
          {/* Messages List */}
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessageItem}
            contentContainerStyle={styles.messagesList}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              typing ? (
                <View style={[styles.messageRow, styles.companionMessageRow]}>
                  <Image
                    source={{ uri: companion.avatarUrl }}
                    style={styles.messageAvatar}
                    contentFit="cover"
                  />
                  <View
                    style={[
                      styles.typingBubble,
                      {
                        backgroundColor: isDark ? '#231B2A' : CompanionPalette.lavenderLight,
                        borderColor: isDark ? '#3C2844' : CompanionPalette.borderLight,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.typingText,
                        { color: CompanionPalette.softPinkAccent },
                      ]}>
                      {companion.name} is thinking...
                    </Text>
                    <View style={styles.typingDotsRow}>
                      {[0, 1, 2].map((dotIdx) => (
                        <Animated.View
                          key={dotIdx}
                          style={[
                            styles.typingDot,
                            {
                              opacity: typingAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange:
                                  dotIdx === 1 ? [0.35, 1] : [1, 0.35],
                              }),
                            },
                          ]}
                        />
                      ))}
                    </View>
                  </View>
                </View>
              ) : undefined
            }
          />

          {/* Quick Suggestion Prompts */}
          <View style={styles.promptsContainer}>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={QUICK_PROMPTS}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.promptsScroll}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleQuickPrompt(item)}
                  style={[
                    styles.promptChip,
                    {
                      backgroundColor: isDark ? '#221929' : CompanionPalette.softPinkLight,
                      borderColor: isDark ? '#3C2844' : CompanionPalette.softPink,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.promptText,
                      { color: isDark ? CompanionPalette.softPink : '#9D174D' },
                    ]}>
                    {item}
                  </Text>
                </Pressable>
              )}
            />
          </View>

          {/* Bottom Input Bar */}
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: isDark ? '#14101A' : '#FFFFFF',
                borderTopColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            <Pressable
              onPress={() =>
                Alert.alert('Attach Photo (Demo)', 'Photo sharing will be connected in a future milestone.')
              }
              style={styles.mediaButton}>
              <Ionicons
                name="add"
                size={24}
                color={CompanionPalette.softPinkAccent}
              />
            </Pressable>

            <TextInput
              placeholder={`Message ${companion.name}...`}
              placeholderTextColor={CompanionPalette.subtleGray}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSend}
              returnKeyType="send"
              style={[
                styles.textInput,
                {
                  backgroundColor: isDark ? '#1C1724' : CompanionPalette.lavenderLight,
                  borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                  color: colors.text,
                },
              ]}
            />

            {inputText.trim() ? (
              <Pressable
                onPress={handleSend}
                style={[
                  styles.sendButton,
                  { backgroundColor: CompanionPalette.softPinkAccent },
                ]}>
                <Ionicons name="send" size={16} color="#FFFFFF" />
              </Pressable>
            ) : (
              <Pressable
                onPress={() =>
                  Alert.alert(
                    '🎙️ Voice Note (Demo)',
                    `Voice memo recording for ${companion.name} is simulated in this demo.`
                  )
                }
                style={[
                  styles.sendButton,
                  { backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight },
                ]}>
                <Ionicons
                  name="mic"
                  size={18}
                  color={CompanionPalette.lavenderAccent}
                />
              </Pressable>
            )}
          </View>
        </KeyboardAvoidingView>
      </View>

      {/* Report / Block Menu Modal */}
      <CompanionActionsModal
        visible={actionsModalVisible}
        companion={companion}
        onClose={() => setActionsModalVisible(false)}
        onBlocked={() => router.replace('/chats')}
      />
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
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 6,
    marginRight: 4,
  },
  headerProfile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerAvatarWrapper: {
    position: 'relative',
  },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerStatus: {
    fontSize: 12,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 2,
  },
  actionIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatArea: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  userMessageRow: {
    justifyContent: 'flex-end',
  },
  companionMessageRow: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  bubbleContainer: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  companionBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },
  timestampRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  timestampText: {
    fontSize: 11,
  },
  typingBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  typingText: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  typingDotsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: CompanionPalette.softPinkAccent,
  },
  promptsContainer: {
    paddingVertical: 8,
  },
  promptsScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  promptChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  promptText: {
    fontSize: 12,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    gap: 8,
  },
  mediaButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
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
