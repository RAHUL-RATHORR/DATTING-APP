import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function SplashScreen() {
  const { setHasSeenSplash, themeMode } = useApp();
  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const textFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let isMounted = true;

    // Start smooth fade-in and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished && isMounted) {
        Animated.timing(textFadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      }
    });

    // Mark splash complete; Stack.Protected handles navigation cleanly without race conditions
    const timer = setTimeout(() => {
      if (isMounted) {
        setHasSeenSplash(true);
      }
    }, 2000);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [fadeAnim, scaleAnim, setHasSeenSplash, textFadeAnim]);

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0F0D13' : CompanionPalette.softPinkLight },
      ]}>
      {/* Background Glow Circles */}
      <View
        style={[
          styles.glowCircleTop,
          {
            backgroundColor: isDark
              ? 'rgba(236, 72, 153, 0.18)'
              : 'rgba(244, 114, 182, 0.22)',
          },
        ]}
      />
      <View
        style={[
          styles.glowCircleBottom,
          {
            backgroundColor: isDark
              ? 'rgba(139, 92, 246, 0.16)'
              : 'rgba(196, 181, 253, 0.35)',
          },
        ]}
      />

      <View style={styles.centerWrapper}>
        <Animated.View
          style={[
            styles.contentContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}>
          {/* Animated App Icon */}
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: isDark
                  ? 'rgba(252, 231, 243, 0.12)'
                  : 'rgba(255, 255, 255, 0.85)',
              },
            ]}>
            <View style={styles.iconInner}>
              <Ionicons
                name="heart"
                size={56}
                color={CompanionPalette.softPinkAccent}
              />
            </View>
            <View
              style={[
                styles.sparkleBadge,
                { borderColor: isDark ? '#0F0D13' : '#FFFFFF' },
              ]}>
              <Ionicons name="sparkles" size={16} color="#FFFFFF" />
            </View>
          </View>

          {/* Title & Tagline */}
          <Animated.View style={[styles.textWrapper, { opacity: textFadeAnim }]}>
            <Text style={[styles.title, { color: colors.text }]}>AI Companion</Text>
            <Text
              style={[
                styles.subtitle,
                {
                  color: isDark
                    ? CompanionPalette.softPink
                    : CompanionPalette.softPinkAccent,
                },
              ]}>
              Intimate Virtual Connections
            </Text>
          </Animated.View>
        </Animated.View>
      </View>

      {/* Bottom Loading / Brand Footer */}
      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View
            style={[
              styles.dot,
              {
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.25)'
                  : CompanionPalette.lavenderMedium,
              },
            ]}
          />
          <View
            style={[
              styles.dot,
              {
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.25)'
                  : CompanionPalette.lavenderMedium,
              },
            ]}
          />
        </View>
        <Text
          style={[
            styles.footerText,
            {
              color: isDark ? 'rgba(255, 255, 255, 0.45)' : colors.textSecondary,
            },
          ]}>
          Crafted with warmth & elegance
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowCircleTop: {
    position: 'absolute',
    top: -120,
    right: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  glowCircleBottom: {
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  contentContainer: {
    alignItems: 'center',
    gap: 20,
  },
  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: 'rgba(244, 114, 182, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: CompanionPalette.softPinkAccent,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  iconInner: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparkleBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: CompanionPalette.softPinkAccent,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  textWrapper: {
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  footer: {
    paddingBottom: 24,
    alignItems: 'center',
    gap: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: CompanionPalette.softPinkAccent,
    width: 18,
  },
  footerText: {
    fontSize: 12,
    letterSpacing: 0.3,
  },
});
