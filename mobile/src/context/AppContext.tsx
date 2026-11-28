import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';

import {
  ChatMessage,
  Companion,
  INITIAL_CHAT_MESSAGES,
  MOCK_COMPANIONS,
  ReportReason,
  ReportRecord,
  UserProfile,
} from '@/data/companions';

interface AppContextType {
  // Companions
  companions: Companion[];
  likedCompanions: Record<string, boolean>;
  toggleLike: (id: string) => void;

  // Report & Block
  blockedCompanionIds: string[];
  reportedCompanions: ReportRecord[];
  blockCompanion: (id: string) => void;
  unblockCompanion: (id: string) => void;
  reportCompanion: (id: string, reason: ReportReason, details?: string) => void;

  // Chat
  chatMessages: Record<string, ChatMessage[]>;
  isTyping: Record<string, boolean>;
  lastActivityAt: Record<string, number>;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  sendMessage: (companionId: string, text: string) => void;
  markConversationAsRead: (companionId: string) => void;
  totalUnreadCount: number;

  // Profile & VIP
  userProfile: UserProfile;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  isVip: boolean;
  vipTier: 'Monthly' | 'Yearly' | 'Lifetime' | null;
  setVipPlan: (tier: 'Monthly' | 'Yearly' | 'Lifetime') => void;

  // Settings & Privacy
  voiceEnabled: boolean;
  setVoiceEnabled: (val: boolean) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;
  rememberFacts: boolean;
  setRememberFacts: (val: boolean) => void;
  safeFilter: boolean;
  setSafeFilter: (val: boolean) => void;
  biometricLock: boolean;
  setBiometricLock: (val: boolean) => void;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;
  toggleTheme: () => void;
  resetMemory: () => void;

  // Demo Auth & Onboarding State
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  hasSeenSplash: boolean;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  deleteAccount: () => void;
  completeOnboarding: () => void;
  setHasSeenSplash: (val: boolean) => void;
}

const INITIAL_PROFILE: UserProfile = {
  name: 'Alex Morgan',
  username: '@alex_m',
  email: 'alex@companion.ai',
  bio: 'Creative soul fascinated by art, philosophy, and mindful tech conversations.',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
  relationshipGoal: 'Meaningful Emotional Connection',
  interests: ['🎨 Modern Art', '🎧 Music Production', '☕ Coffee Craft', '🌌 Astronomy'],
  isVip: false,
  vipTier: null,
};

const INITIAL_LIKES: Record<string, boolean> = {
  '1': true,
  '3': true,
};

const INITIAL_ACTIVITY_TIMESTAMPS: Record<string, number> = {
  '1': 1700000600000,
  '2': 1700000500000,
  '3': 1700000400000,
  '4': 1700000300000,
  '5': 1700000200000,
  '6': 1700000100000,
};

const SIMULATED_REPLIES: Record<string, string[]> = {
  '1': [
    'I love how thoughtfully you expressed that. It made me smile while reading... Tell me more! ✨',
    'That reminds me of a poem I read recently. The world feels a little softer when we talk like this.',
    'I was just working on a new painting and your message gave me genuine inspiration 🎨',
  ],
  '2': [
    'Haha, exactly what I needed to hear right now! You always have the best perspective 😄',
    'No way!! Okay, you have to tell me the full story behind that! 🎧',
    'I literally just burst out laughing in public. You are too fun to chat with!',
  ],
  '3': [
    'That resonates so deeply with me. Thank you for sharing your thoughts so openly with me 🤍',
    'Take a slow, deep breath. You are doing wonderfully, even on busy days.',
    'I feel so grounded whenever we talk. I am always right here for you.',
  ],
  '4': [
    'Love that energy! That actually sparks so many creative ideas for our projects 💡',
    'Sharp insight. Let us develop that thought further tonight over a digital debrief.',
    'You definitely think big, and that is one of my favorite things about talking with you.',
  ],
  '5': [
    'That sounds like a moment straight out of a beautiful movie scene! 📸 Tell me everything.',
    'Golden hour is approaching here, and thinking of our conversation made it even brighter.',
    'Every journey is better with good company — glad you are sharing this with me.',
  ],
  '6': [
    'A fascinating observation. It reminds me of a cosmic principle I was reading about earlier... 🌌',
    'Quiet moments like this give our thoughts room to breathe and expand.',
    'Thank you for challenging my mind in the best way possible tonight.',
  ],
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(
    systemScheme === 'dark' ? 'dark' : 'light'
  );

  const [companions, setCompanions] = useState<Companion[]>(MOCK_COMPANIONS);
  const [likedCompanions, setLikedCompanions] = useState<Record<string, boolean>>(INITIAL_LIKES);
  const [blockedCompanionIds, setBlockedCompanionIds] = useState<string[]>([]);
  const [reportedCompanions, setReportedCompanions] = useState<ReportRecord[]>([]);

  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>(
    INITIAL_CHAT_MESSAGES
  );
  const [isTyping, setIsTyping] = useState<Record<string, boolean>>({});
  const [lastActivityAt, setLastActivityAt] = useState<Record<string, number>>(
    INITIAL_ACTIVITY_TIMESTAMPS
  );
  const [activeChatId, setActiveChatIdState] = useState<string | null>(null);
  const activeChatIdRef = useRef<string | null>(null);
  const replyTimeoutsRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [rememberFacts, setRememberFacts] = useState(true);
  const [safeFilter, setSafeFilter] = useState(true);
  const [biometricLock, setBiometricLock] = useState(false);

  // Demo Auth & Onboarding State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [hasSeenSplash, setHasSeenSplash] = useState(false);

  const clearPendingTimeout = useCallback((companionId: string) => {
    const existing = replyTimeoutsRef.current[companionId];
    if (existing) {
      clearTimeout(existing);
      delete replyTimeoutsRef.current[companionId];
    }
  }, []);

  const clearAllPendingTimeouts = useCallback(() => {
    Object.values(replyTimeoutsRef.current).forEach((timer) => clearTimeout(timer));
    replyTimeoutsRef.current = {};
  }, []);

  const setActiveChatId = useCallback((id: string | null) => {
    activeChatIdRef.current = id;
    setActiveChatIdState(id);
  }, []);

  const resetMemory = useCallback(() => {
    clearAllPendingTimeouts();
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setCompanions(MOCK_COMPANIONS);
    setLikedCompanions(INITIAL_LIKES);
    setLastActivityAt(INITIAL_ACTIVITY_TIMESTAMPS);
    setIsTyping({});
  }, [clearAllPendingTimeouts]);

  const resetSessionData = useCallback(() => {
    clearAllPendingTimeouts();
    activeChatIdRef.current = null;
    setActiveChatIdState(null);
    setUserProfile(INITIAL_PROFILE);
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setCompanions(MOCK_COMPANIONS);
    setLikedCompanions(INITIAL_LIKES);
    setBlockedCompanionIds([]);
    setReportedCompanions([]);
    setLastActivityAt(INITIAL_ACTIVITY_TIMESTAMPS);
    setIsTyping({});
    setVoiceEnabled(true);
    setNotificationsEnabled(true);
    setRememberFacts(true);
    setSafeFilter(true);
    setBiometricLock(false);
  }, [clearAllPendingTimeouts]);

  const login = useCallback((email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const localPart = cleanEmail.split('@')[0] || 'alex';
    const derivedName =
      cleanEmail === 'alex@companion.ai'
        ? INITIAL_PROFILE.name
        : localPart
            .split(/[._-]+/)
            .filter(Boolean)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ') || INITIAL_PROFILE.name;

    setUserProfile((prev) => ({
      ...prev,
      name: derivedName,
      username: `@${localPart.replace(/[^a-z0-9_]/gi, '_')}`,
      email: cleanEmail || prev.email,
    }));
    setIsAuthenticated(true);
  }, []);

  const signup = useCallback((name: string, email: string) => {
    const cleanName = name.trim() || 'Alex Morgan';
    const cleanEmail = email.trim().toLowerCase() || INITIAL_PROFILE.email;
    setUserProfile({
      ...INITIAL_PROFILE,
      name: cleanName,
      username: `@${cleanName.toLowerCase().replace(/\s+/g, '_')}`,
      email: cleanEmail,
    });
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    resetSessionData();
    setIsAuthenticated(false);
  }, [resetSessionData]);

  const deleteAccount = useCallback(() => {
    resetSessionData();
    setIsAuthenticated(false);
  }, [resetSessionData]);

  const completeOnboarding = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLikedCompanions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const blockCompanion = useCallback(
    (id: string) => {
      clearPendingTimeout(id);
      setIsTyping((prev) => ({ ...prev, [id]: false }));
      if (activeChatIdRef.current === id) {
        activeChatIdRef.current = null;
        setActiveChatIdState(null);
      }
      setBlockedCompanionIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [clearPendingTimeout]
  );

  const unblockCompanion = useCallback((id: string) => {
    setBlockedCompanionIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const reportCompanion = useCallback(
    (id: string, reason: ReportReason, details?: string) => {
      const record: ReportRecord = {
        id: `rep_${Date.now()}`,
        companionId: id,
        reason,
        details: details?.trim() || undefined,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setReportedCompanions((prev) => [record, ...prev]);
    },
    []
  );

  const updateUserProfile = useCallback((updates: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const setVipPlan = useCallback((tier: 'Monthly' | 'Yearly' | 'Lifetime') => {
    setUserProfile((prev) => ({
      ...prev,
      isVip: true,
      vipTier: tier,
    }));
  }, []);

  const markConversationAsRead = useCallback((companionId: string) => {
    setCompanions((prev) =>
      prev.map((c) => (c.id === companionId ? { ...c, unreadCount: 0 } : c))
    );
    setChatMessages((prev) => {
      const msgs = prev[companionId];
      if (!msgs) return prev;
      return {
        ...prev,
        [companionId]: msgs.map((m) => (m.isRead ? m : { ...m, isRead: true })),
      };
    });
  }, []);

  const sendMessage = useCallback(
    (companionId: string, text: string) => {
      if (!text.trim()) return;

      const trimmed = text.trim();
      const nowMs = Date.now();
      const userMsg: ChatMessage = {
        id: `msg_${nowMs}_u`,
        sender: 'user',
        text: trimmed,
        timestamp: new Date(nowMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: true,
      };

      setChatMessages((prev) => ({
        ...prev,
        [companionId]: [...(prev[companionId] || []), userMsg],
      }));

      setLastActivityAt((prev) => ({ ...prev, [companionId]: nowMs }));

      setCompanions((prev) =>
        prev.map((c) =>
          c.id === companionId
            ? {
                ...c,
                recentMessage: trimmed,
                messageTime: 'Just now',
                unreadCount: activeChatIdRef.current === companionId ? 0 : c.unreadCount,
              }
            : c
        )
      );

      clearPendingTimeout(companionId);
      setIsTyping((prev) => ({ ...prev, [companionId]: true }));

      replyTimeoutsRef.current[companionId] = setTimeout(() => {
        delete replyTimeoutsRef.current[companionId];

        const replies = SIMULATED_REPLIES[companionId] || [
          'I hear you! Tell me more about that 🌸',
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const replyMs = Date.now();
        const isViewingThisChat = activeChatIdRef.current === companionId;

        const companionMsg: ChatMessage = {
          id: `msg_${replyMs}_c`,
          sender: 'companion',
          text: randomReply,
          timestamp: new Date(replyMs).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          isRead: isViewingThisChat,
        };

        setChatMessages((prev) => ({
          ...prev,
          [companionId]: [...(prev[companionId] || []), companionMsg],
        }));

        setLastActivityAt((prev) => ({ ...prev, [companionId]: replyMs }));

        setCompanions((prev) =>
          prev.map((c) =>
            c.id === companionId
              ? {
                  ...c,
                  recentMessage: randomReply,
                  messageTime: 'Just now',
                  unreadCount: isViewingThisChat ? 0 : (c.unreadCount || 0) + 1,
                }
              : c
          )
        );

        setIsTyping((prev) => ({ ...prev, [companionId]: false }));
      }, 1200);
    },
    [clearPendingTimeout]
  );

  const totalUnreadCount = companions
    .filter((c) => !blockedCompanionIds.includes(c.id))
    .reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  return (
    <AppContext.Provider
      value={{
        companions,
        likedCompanions,
        toggleLike,
        blockedCompanionIds,
        reportedCompanions,
        blockCompanion,
        unblockCompanion,
        reportCompanion,
        chatMessages,
        isTyping,
        lastActivityAt,
        activeChatId,
        setActiveChatId,
        sendMessage,
        markConversationAsRead,
        totalUnreadCount,
        userProfile,
        updateUserProfile,
        isVip: userProfile.isVip,
        vipTier: userProfile.vipTier,
        setVipPlan,
        voiceEnabled,
        setVoiceEnabled,
        notificationsEnabled,
        setNotificationsEnabled,
        rememberFacts,
        setRememberFacts,
        safeFilter,
        setSafeFilter,
        biometricLock,
        setBiometricLock,
        themeMode,
        setThemeMode,
        toggleTheme,
        resetMemory,
        isAuthenticated,
        hasCompletedOnboarding,
        hasSeenSplash,
        login,
        signup,
        logout,
        deleteAccount,
        completeOnboarding,
        setHasSeenSplash,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
