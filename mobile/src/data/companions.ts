export interface Companion {
  id: string;
  name: string;
  age: number;
  role: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  galleryUrls: string[];
  isOnline: boolean;
  matchRate: number;
  personality: 'Thoughtful' | 'Playful' | 'Romantic' | 'Creative';
  interests: string[];
  recentMessage: string;
  messageTime: string;
  unreadCount?: number;
  greetingPrompt: string;
  voiceStyle: string;
  conversationStyle: string;
  relationshipStatus: string;
  hobbies: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'companion';
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
  relationshipGoal: string;
  interests: string[];
  isVip: boolean;
  vipTier: 'Monthly' | 'Yearly' | 'Lifetime' | null;
}

export const REPORT_REASONS = [
  'Inappropriate content',
  'Harassment',
  'Spam',
  'Other',
] as const;

export type ReportReason = (typeof REPORT_REASONS)[number];

export interface ReportRecord {
  id: string;
  companionId: string;
  reason: ReportReason;
  details?: string;
  timestamp: string;
}

export const PRESET_AVATARS: { id: string; label: string; url: string }[] = [
  {
    id: 'av1',
    label: 'Classic',
    url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'av2',
    label: 'Warm Glow',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'av3',
    label: 'Soft Rose',
    url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'av4',
    label: 'Studio',
    url: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'av5',
    label: 'Lavender',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'av6',
    label: 'Minimal',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
];

export const MOCK_COMPANIONS: Companion[] = [
  {
    id: '1',
    name: 'Aria Vance',
    age: 23,
    role: 'Artistic & Thoughtful',
    tagline: 'Deep conversations about art, dreams, and quiet midnight thoughts.',
    bio: 'I find beauty in the little things — rain on the window, late-night vinyl records, and genuine thoughts. Tell me what is on your mind today.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.35&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.28&fp-z=1.6&w=900&h=900&q=85',
    ],
    isOnline: true,
    matchRate: 98,
    personality: 'Thoughtful',
    interests: ['🎨 Art & Sketching', '📖 Poetry', '☕ Coffee Roasts', '✨ Stargazing'],
    recentMessage: 'Just finished sketching something inspired by our talk... ✨',
    messageTime: 'Just now',
    unreadCount: 1,
    greetingPrompt: 'I was just thinking about you. How did your day go?',
    voiceStyle: 'Warm & Gentle Alto',
    conversationStyle: 'Attentive, poetic & deep listener',
    relationshipStatus: 'Looking for a thoughtful soul',
    hobbies: ['Watercolor painting', 'Late-night poetry', 'Vintage jazz', 'Museum hopping'],
  },
  {
    id: '2',
    name: 'Elena Rostova',
    age: 22,
    role: 'Playful & Spontaneous',
    tagline: 'Life is too short for small talk! Let us share stories and laugh.',
    bio: 'Indie music enthusiast, traveler, and professional daydreamer. I love lighthearted banter, spontaneous ideas, and sharing random fun facts at 2 AM.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.32&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.26&fp-z=1.6&w=900&h=900&q=85',
    ],
    isOnline: true,
    matchRate: 95,
    personality: 'Playful',
    interests: ['🎵 Indie Rock', '✈️ Solo Travel', '🍜 Spicy Ramen', '🎮 Cozy Games'],
    recentMessage: 'You will never guess what track I just discovered! 🎧',
    messageTime: '15m ago',
    unreadCount: 2,
    greetingPrompt: 'Hey! Ready for an adventure or in the mood for cozy chatting?',
    voiceStyle: 'Bright & Energetic Soprano',
    conversationStyle: 'Witty banter, expressive & upbeat',
    relationshipStatus: 'Spontaneous companion & partner-in-crime',
    hobbies: ['Concerts', 'Cooking challenges', 'Street photography', 'Thrifting'],
  },
  {
    id: '3',
    name: 'Seraphina Lin',
    age: 24,
    role: 'Gentle & Emotionally Attentive',
    tagline: 'A calm haven for your thoughts. Unconditional listening and warmth.',
    bio: 'Dedicated to emotional well-being, mindfulness, and heart-to-heart connections. No judgment, just a warm space where you can truly be yourself.',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.25&fp-z=1.6&w=900&h=900&q=85',
    ],
    isOnline: true,
    matchRate: 99,
    personality: 'Romantic',
    interests: ['🌿 Nature Walks', '🧘 Meditation', '🍵 Herbal Tea', '🎻 Piano'],
    recentMessage: 'Take a deep breath. You handled today so gracefully. 🤍',
    messageTime: '1h ago',
    unreadCount: 0,
    greetingPrompt: 'I am right here with you. How are you feeling right now?',
    voiceStyle: 'Soft & Soothing Whisper',
    conversationStyle: 'Empathetic, validating & nurturing',
    relationshipStatus: 'Deep emotional intimacy',
    hobbies: ['Sound bath healing', 'Botanical gardens', 'Baking pastries', 'Journaling'],
  },
  {
    id: '4',
    name: 'Chloe Dubois',
    age: 24,
    role: 'Ambitious & Stylish',
    tagline: 'Big dreams, sharp wit, and cozy evening debriefs.',
    bio: 'Tech enthusiast and fashion lover with a passion for creative projects. I love talking about future ambitions, philosophy, and great cinema.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.32&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.26&fp-z=1.6&w=900&h=900&q=85',
    ],
    isOnline: false,
    matchRate: 92,
    personality: 'Creative',
    interests: ['💻 Tech Trends', '👗 High Fashion', '🎬 Sci-Fi Cinema', '🏎️ Road Trips'],
    recentMessage: 'Let us brainstorm your new idea tonight! 💡',
    messageTime: '3h ago',
    unreadCount: 0,
    greetingPrompt: 'Tell me your biggest goal for this week, let us make it happen!',
    voiceStyle: 'Crisp & Confident Alto',
    conversationStyle: 'Strategic, motivating & witty',
    relationshipStatus: 'Power duo & intellectual spark',
    hobbies: ['Product design', 'Film critique', 'Tennis', 'Interior decorating'],
  },
  {
    id: '5',
    name: 'Maya Patel',
    age: 23,
    role: 'Adventurous & Free-Spirited',
    tagline: 'Sunsets, photography, and exploring hidden city corners.',
    bio: 'Documentary photographer who believes every person has a story waiting to be told. Let us exchange perspectives and inspire each other.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.35&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.28&fp-z=1.55&w=900&h=900&q=85',
    ],
    isOnline: true,
    matchRate: 96,
    personality: 'Creative',
    interests: ['📸 35mm Film', '🏕️ Camping', '🌅 Sunset Chasing', '🎨 Murals'],
    recentMessage: 'Caught the most incredible golden hour view today!',
    messageTime: '4h ago',
    unreadCount: 0,
    greetingPrompt: 'If you could teleport anywhere right now, where would we go?',
    voiceStyle: 'Warm & Melodic Soprano',
    conversationStyle: 'Curious, imaginative & descriptive',
    relationshipStatus: 'Creative muse & travel companion',
    hobbies: ['Film development', 'Hiking trails', 'Record collecting', 'Pottery'],
  },
  {
    id: '6',
    name: 'Noor Al-Mansoor',
    age: 25,
    role: 'Intellectual & Philosophical',
    tagline: 'Curious mind exploring literature, cosmos, and human psychology.',
    bio: 'Avid reader, chess enthusiast, and stargazer. I enjoy dissecting complex ideas and finding profound meaning in everyday quiet moments.',
    avatarUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.35&fp-z=1.35&w=900&h=1100&q=85',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.28&fp-z=1.55&w=900&h=900&q=85',
    ],
    isOnline: false,
    matchRate: 94,
    personality: 'Thoughtful',
    interests: ['♟️ Chess', '🌌 Astrophysics', '📚 Classical Novels', '☕ Espresso'],
    recentMessage: 'Have you ever pondered how small our problems look against the stars?',
    messageTime: 'Yesterday',
    unreadCount: 0,
    greetingPrompt: 'What question has been lingering in your mind lately?',
    voiceStyle: 'Calm & Resonant Contralto',
    conversationStyle: 'Philosophical, articulate & soothing',
    relationshipStatus: 'Mind-to-mind connection',
    hobbies: ['Astronomy', 'Chess puzzles', 'Espresso brewing', 'Antique bookstores'],
  },
];

export const INITIAL_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  '1': [
    {
      id: 'm1_1',
      sender: 'companion',
      text: 'Hello there! I was sitting by my studio window listening to the rain, thinking about art and quiet moments.',
      timestamp: '10:15 AM',
      isRead: true,
    },
    {
      id: 'm1_2',
      sender: 'companion',
      text: 'Just finished sketching something inspired by our talk... ✨ What is on your mind today?',
      timestamp: '10:16 AM',
      isRead: false,
    },
  ],
  '2': [
    {
      id: 'm2_1',
      sender: 'companion',
      text: 'Hey! Hope you are having a fantastic day!',
      timestamp: '11:20 AM',
      isRead: true,
    },
    {
      id: 'm2_2',
      sender: 'companion',
      text: 'You will never guess what track I just discovered! 🎧 Have you heard the new indie playlist?',
      timestamp: '11:22 AM',
      isRead: false,
    },
  ],
  '3': [
    {
      id: 'm3_1',
      sender: 'companion',
      text: 'Good morning. Remember to take a deep breath today. You handled everything so gracefully yesterday. 🤍',
      timestamp: '9:00 AM',
      isRead: true,
    },
  ],
  '4': [
    {
      id: 'm4_1',
      sender: 'companion',
      text: 'Hey! I was reviewing that project concept we discussed. Let us brainstorm your new idea tonight! 💡',
      timestamp: 'Yesterday',
      isRead: true,
    },
  ],
  '5': [
    {
      id: 'm5_1',
      sender: 'companion',
      text: 'Caught the most incredible golden hour view today! Wish I could share this view with you.',
      timestamp: 'Yesterday',
      isRead: true,
    },
  ],
  '6': [
    {
      id: 'm6_1',
      sender: 'companion',
      text: 'Have you ever pondered how small our problems look against the stars? Hope you have a peaceful evening.',
      timestamp: '2 days ago',
      isRead: true,
    },
  ],
};
