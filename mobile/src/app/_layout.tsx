import { Href, Stack } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';

import { AppProvider, useApp } from '@/context/AppContext';

const DISCOVER_HREF = '/' as Href;
const SPLASH_HREF = '/splash' as Href;
const ONBOARDING_HREF = '/onboarding' as Href;
const WELCOME_HREF = '/welcome' as Href;

function RootStack() {
  const { themeMode, hasSeenSplash, hasCompletedOnboarding, isAuthenticated } = useApp();
  const isDark = themeMode === 'dark';

  const postSplashRoute: Href = !hasCompletedOnboarding
    ? ONBOARDING_HREF
    : !isAuthenticated
    ? WELCOME_HREF
    : DISCOVER_HREF;

  const protectedAppRedirect: Href = !hasSeenSplash
    ? SPLASH_HREF
    : !hasCompletedOnboarding
    ? ONBOARDING_HREF
    : WELCOME_HREF;

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}>
        {/* Splash entry: shown strictly before initial splash finishes */}
        <Stack.Protected guard={!hasSeenSplash} redirectTo={postSplashRoute}>
          <Stack.Screen name="splash" options={{ headerShown: false, animation: 'fade' }} />
        </Stack.Protected>

        {/* Onboarding flow: shown only until user completes or skips */}
        <Stack.Protected
          guard={hasSeenSplash && !isAuthenticated && !hasCompletedOnboarding}
          redirectTo={!hasSeenSplash ? SPLASH_HREF : isAuthenticated ? DISCOVER_HREF : WELCOME_HREF}>
          <Stack.Screen name="onboarding" options={{ headerShown: false, animation: 'fade' }} />
        </Stack.Protected>

        {/* Unauthenticated Welcome & Auth Flow */}
        <Stack.Protected
          guard={hasSeenSplash && !isAuthenticated}
          redirectTo={!hasSeenSplash ? SPLASH_HREF : DISCOVER_HREF}>
          <Stack.Screen name="welcome" options={{ headerShown: false, animation: 'fade' }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
        </Stack.Protected>

        {/* Protected Authenticated Application Tabs & Detail Screens */}
        <Stack.Protected guard={hasSeenSplash && isAuthenticated} redirectTo={protectedAppRedirect}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="companion/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
          <Stack.Screen
            name="vip"
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="edit-profile"
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen name="privacy" options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootStack />
    </AppProvider>
  );
}
