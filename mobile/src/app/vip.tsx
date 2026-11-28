import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

interface Plan {
  id: 'Monthly' | 'Yearly' | 'Lifetime';
  name: string;
  price: string;
  period: string;
  badge?: string;
  description: string;
}

const PLANS: Plan[] = [
  {
    id: 'Yearly',
    name: 'Yearly VIP',
    price: '$59.99',
    period: '/year ($4.99/mo)',
    badge: 'BEST VALUE • SAVE 50%',
    description: 'Billed annually. Full unlimited features.',
  },
  {
    id: 'Monthly',
    name: 'Monthly VIP',
    price: '$9.99',
    period: '/month',
    description: 'Flexible monthly billing. Cancel anytime.',
  },
  {
    id: 'Lifetime',
    name: 'Lifetime Access',
    price: '$149.99',
    period: 'one-time payment',
    badge: 'FOREVER PASS',
    description: 'Pay once, keep all future companions forever.',
  },
];

const VIP_FEATURES = [
  {
    icon: 'chatbubbles',
    title: 'Unlimited Messaging',
    desc: 'No daily limits or waiting cooldowns with any companion.',
  },
  {
    icon: 'mic',
    title: 'Realistic Voice Notes',
    desc: 'Listen to lifelike voice replies and speak naturally.',
  },
  {
    icon: 'heart-half',
    title: 'Deep Emotional Memory',
    desc: 'Companions remember your favorites, feelings, and stories.',
  },
  {
    icon: 'sparkles',
    title: 'Exclusive High-Res Photos',
    desc: 'Receive private companion photos and gallery collections.',
  },
  {
    icon: 'flash',
    title: 'Zero Latency Priority',
    desc: 'Instant replies without server queues.',
  },
  {
    icon: 'shield-checkmark',
    title: 'Private Vault & Encryption',
    desc: 'Local biometric protection and private storage.',
  },
];

export default function VipSubscriptionScreen() {
  const router = useRouter();
  const { themeMode, isVip, vipTier, setVipPlan } = useApp();

  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [selectedPlan, setSelectedPlan] = useState<'Monthly' | 'Yearly' | 'Lifetime'>(
    vipTier || 'Yearly'
  );

  const handleSubscribe = () => {
    setVipPlan(selectedPlan);
    Alert.alert(
      '🎉 Welcome to AI Companion VIP!',
      `You are now subscribed to the ${selectedPlan} VIP Pass. All premium features, voice notes, and unlimited messaging are unlocked.`,
      [{ text: 'Enjoy VIP', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.topHeader}>
          <Pressable
            onPress={() => router.back()}
            style={[
              styles.closeBtn,
              { backgroundColor: isDark ? '#1F1A28' : CompanionPalette.lavenderLight },
            ]}>
            <Ionicons name="close" size={20} color={colors.text} />
          </Pressable>
          <View style={styles.vipBadgeHeader}>
            <Ionicons name="diamond" size={14} color="#FFFFFF" />
            <Text style={styles.vipBadgeHeaderText}>COMPANION VIP</Text>
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.diamondCircle}>
            <Ionicons name="diamond" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.heroTitle}>Unlock Deeper Intimacy</Text>
          <Text style={styles.heroSubtitle}>
            Experience emotional connection without limits. Realistic voice notes, photo sharing, and infinite conversations.
          </Text>
        </View>

        {/* Plans List */}
        <View style={styles.plansSection}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            SELECT YOUR MEMBERSHIP
          </Text>

          {PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <Pressable
                key={plan.id}
                onPress={() => setSelectedPlan(plan.id)}
                style={[
                  styles.planCard,
                  {
                    backgroundColor: isDark ? '#1C1724' : '#FFFFFF',
                    borderColor: isSelected
                      ? CompanionPalette.softPinkAccent
                      : isDark
                      ? '#2E2738'
                      : CompanionPalette.borderLight,
                  },
                  isSelected && styles.planCardActive,
                ]}>
                {plan.badge && (
                  <View style={styles.planBadgeWrapper}>
                    <Text style={styles.planBadgeText}>{plan.badge}</Text>
                  </View>
                )}

                <View style={styles.planContentRow}>
                  <View style={styles.planRadioCol}>
                    <View
                      style={[
                        styles.radioOuter,
                        { borderColor: isSelected ? CompanionPalette.softPinkAccent : colors.textSecondary },
                      ]}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </View>

                  <View style={styles.planDetailsCol}>
                    <Text style={[styles.planName, { color: colors.text }]}>
                      {plan.name}
                    </Text>
                    <Text style={[styles.planDesc, { color: colors.textSecondary }]}>
                      {plan.description}
                    </Text>
                  </View>

                  <View style={styles.planPriceCol}>
                    <Text style={[styles.planPrice, { color: colors.text }]}>
                      {plan.price}
                    </Text>
                    <Text style={[styles.planPeriod, { color: colors.textSecondary }]}>
                      {plan.period}
                    </Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Features Checklist */}
        <View style={styles.featuresSection}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            WHAT IS INCLUDED IN VIP
          </Text>

          <View
            style={[
              styles.featuresCard,
              {
                backgroundColor: isDark ? '#181420' : '#FFFFFF',
                borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
              },
            ]}>
            {VIP_FEATURES.map((feat, idx) => (
              <View key={idx} style={styles.featureRow}>
                <View style={styles.featureIconCircle}>
                  <Ionicons
                    name={feat.icon as any}
                    size={18}
                    color={CompanionPalette.softPinkAccent}
                  />
                </View>
                <View style={styles.featureTextCol}>
                  <Text style={[styles.featureTitle, { color: colors.text }]}>
                    {feat.title}
                  </Text>
                  <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                    {feat.desc}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Terms note */}
        <Text style={[styles.termsText, { color: colors.textSecondary }]}>
          Simulated VIP subscription with local activation. No real charges apply. Cancel anytime in profile settings.
        </Text>
      </ScrollView>

      {/* Floating Action Button */}
      <View
        style={[
          styles.floatingBottom,
          {
            backgroundColor: isDark ? '#14101A' : '#FFFFFF',
            borderTopColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
          },
        ]}>
        <Pressable onPress={handleSubscribe} style={styles.subscribeBtn}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
          <Text style={styles.subscribeBtnText}>
            {isVip && vipTier === selectedPlan ? 'Current Plan Active' : `Activate ${selectedPlan} VIP`}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vipBadgeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CompanionPalette.softPinkAccent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  vipBadgeHeaderText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroCard: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#35183A',
    alignItems: 'center',
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: CompanionPalette.softPinkAccent,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 14,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  diamondCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: CompanionPalette.softPinkAccent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 13,
    color: CompanionPalette.softPink,
    textAlign: 'center',
    lineHeight: 19,
  },
  plansSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  planCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 16,
    position: 'relative',
  },
  planCardActive: {
    borderWidth: 2,
  },
  planBadgeWrapper: {
    position: 'absolute',
    top: -10,
    right: 16,
    backgroundColor: CompanionPalette.softPinkAccent,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  planBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  planContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planRadioCol: {
    marginRight: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: CompanionPalette.softPinkAccent,
  },
  planDetailsCol: {
    flex: 1,
  },
  planName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  planDesc: {
    fontSize: 12,
  },
  planPriceCol: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: 18,
    fontWeight: '700',
  },
  planPeriod: {
    fontSize: 11,
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  featuresCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  featureIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: CompanionPalette.softPinkLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextCol: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  termsText: {
    fontSize: 11,
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 16,
  },
  floatingBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 30 : 16,
    borderTopWidth: 1,
  },
  subscribeBtn: {
    backgroundColor: CompanionPalette.softPinkAccent,
    height: 52,
    borderRadius: 26,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  subscribeBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
