/**
 * Minimal Premium AI Companion Design System
 * 
 * Palette: Soft Pink, Pure White, Lavender, and Elegant Typography
 */

import '@/global.css';

import { Platform } from 'react-native';

/**
 * AI Companion Color Palette
 * Designed for a warm, intimate, minimal, and premium aesthetic.
 */
export const CompanionPalette = {
  // Soft Pink tones
  softPinkLight: '#FFF5F7',
  softPink: '#FCE7F3',
  softPinkMedium: '#F9A8D4',
  softPinkAccent: '#EC4899',

  // Lavender tones
  lavenderLight: '#FAF5FF',
  lavender: '#EDE9FE',
  lavenderMedium: '#C4B5FD',
  lavenderAccent: '#8B5CF6',

  // Premium Neutrals
  pureWhite: '#FFFFFF',
  offWhite: '#FAFAFA',
  charcoal: '#18181B',
  deepGraphite: '#0F0D13',
  subtleGray: '#71717A',
  borderLight: '#F3E8FF',
  borderDark: '#2E2738',
} as const;

export const Colors = {
  light: {
    text: '#18181B',
    background: '#FFFFFF',
    backgroundElement: '#FAF5FF', // Soft lavender tint for cards
    backgroundSelected: '#FCE7F3', // Soft pink highlight
    textSecondary: '#71717A',
    tint: '#EC4899', // Romantic pink accent
    accent: '#8B5CF6', // Lavender accent
    border: '#F3E8FF',
    card: '#FFFFFF',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0F0D13', // Deep obsidian lavender-graphite
    backgroundElement: '#1A1622',
    backgroundSelected: '#2D1F2D',
    textSecondary: '#A1A1AA',
    tint: '#F472B6',
    accent: '#A78BFA',
    border: '#2E2738',
    card: '#181420',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS system serif for elegant premium typography */
    serif: 'ui-serif',
    sans: 'system-ui',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    serif: 'serif',
    sans: 'normal',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    serif: 'Playfair Display, Georgia, serif',
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    rounded: 'system-ui, sans-serif',
    mono: 'ui-monospace, monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 14,
  lg: 20,
  full: 9999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
