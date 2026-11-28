import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Colors, CompanionPalette } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { Companion, REPORT_REASONS, ReportReason } from '@/data/companions';

type ModalStep = 'menu' | 'report' | 'block';

interface CompanionActionsModalProps {
  visible: boolean;
  companion: Companion;
  onClose: () => void;
  onBlocked?: () => void;
}

/**
 * Shared three-dot action menu for Report Companion and Block Companion flows.
 */
export function CompanionActionsModal({
  visible,
  companion,
  onClose,
  onBlocked,
}: CompanionActionsModalProps) {
  const { themeMode, reportCompanion, blockCompanion } = useApp();
  const isDark = themeMode === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [step, setStep] = useState<ModalStep>('menu');
  const [selectedReason, setSelectedReason] = useState<ReportReason>('Inappropriate content');
  const [details, setDetails] = useState('');

  const handleDismiss = () => {
    setStep('menu');
    setSelectedReason('Inappropriate content');
    setDetails('');
    onClose();
  };

  const handleSubmitReport = () => {
    reportCompanion(companion.id, selectedReason, details);
    handleDismiss();
    Alert.alert(
      'Report Submitted',
      `Thank you. Your report regarding ${companion.name} (${selectedReason}) has been logged locally for safety review.`
    );
  };

  const handleConfirmBlock = () => {
    blockCompanion(companion.id);
    handleDismiss();
    onBlocked?.();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleDismiss}>
      <Pressable style={styles.backdrop} onPress={handleDismiss}>
        <Pressable
          style={[
            styles.sheetContainer,
            {
              backgroundColor: isDark ? '#181420' : '#FFFFFF',
              borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
            },
          ]}
          onPress={(e) => e.stopPropagation()}>
          {step === 'menu' && (
            <View style={styles.sectionBody}>
              <View style={styles.handleBar} />
              <Text style={[styles.sheetTitle, { color: colors.text }]}>
                {companion.name} Options
              </Text>

              <Pressable
                onPress={() => setStep('report')}
                style={[
                  styles.menuRow,
                  {
                    backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight,
                    borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                  },
                ]}>
                <View style={styles.menuRowLeft}>
                  <View
                    style={[
                      styles.iconCircle,
                      { backgroundColor: isDark ? '#2E2238' : CompanionPalette.softPinkLight },
                    ]}>
                    <Ionicons
                      name="flag-outline"
                      size={18}
                      color={CompanionPalette.softPinkAccent}
                    />
                  </View>
                  <View style={styles.menuTextCol}>
                    <Text style={[styles.menuTitle, { color: colors.text }]}>
                      Report Companion
                    </Text>
                    <Text style={[styles.menuSub, { color: colors.textSecondary }]}>
                      Flag inappropriate behavior or content
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </Pressable>

              <Pressable
                onPress={() => setStep('block')}
                style={[
                  styles.menuRow,
                  {
                    backgroundColor: isDark ? '#2A1820' : '#FEF2F2',
                    borderColor: isDark ? '#4C1D24' : '#FECACA',
                  },
                ]}>
                <View style={styles.menuRowLeft}>
                  <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
                    <Ionicons name="ban-outline" size={18} color="#DC2626" />
                  </View>
                  <View style={styles.menuTextCol}>
                    <Text style={[styles.menuTitle, { color: '#EF4444' }]}>
                      Block {companion.name}
                    </Text>
                    <Text style={[styles.menuSub, { color: colors.textSecondary }]}>
                      Hide from Discover & Messages
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#EF4444" />
              </Pressable>

              <Pressable
                onPress={handleDismiss}
                style={[
                  styles.cancelBtn,
                  {
                    backgroundColor: isDark ? '#221D2C' : '#F4F4F5',
                  },
                ]}>
                <Text style={[styles.cancelBtnText, { color: colors.text }]}>Cancel</Text>
              </Pressable>
            </View>
          )}

          {step === 'report' && (
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
              <View style={styles.sectionBody}>
                <View style={styles.headerRow}>
                  <Pressable onPress={() => setStep('menu')} style={styles.smallIconBtn}>
                    <Ionicons name="arrow-back" size={20} color={colors.text} />
                  </Pressable>
                  <Text style={[styles.sheetTitle, { color: colors.text, marginBottom: 0 }]}>
                    Report {companion.name}
                  </Text>
                  <Pressable onPress={handleDismiss} style={styles.smallIconBtn}>
                    <Ionicons name="close" size={20} color={colors.textSecondary} />
                  </Pressable>
                </View>

                <Text style={[styles.helperText, { color: colors.textSecondary }]}>
                  Select a reason for your report. All reports are recorded locally for this demo session.
                </Text>

                <View style={styles.reasonsList}>
                  {REPORT_REASONS.map((reason) => {
                    const selected = selectedReason === reason;
                    return (
                      <Pressable
                        key={reason}
                        onPress={() => setSelectedReason(reason)}
                        style={[
                          styles.reasonRow,
                          {
                            backgroundColor: selected
                              ? isDark
                                ? '#2D1F2D'
                                : CompanionPalette.softPinkLight
                              : isDark
                              ? '#221D2C'
                              : CompanionPalette.lavenderLight,
                            borderColor: selected
                              ? CompanionPalette.softPinkAccent
                              : isDark
                              ? '#2E2738'
                              : CompanionPalette.borderLight,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.reasonText,
                            {
                              color: selected ? CompanionPalette.softPinkAccent : colors.text,
                              fontWeight: selected ? '700' : '500',
                            },
                          ]}>
                          {reason}
                        </Text>
                        <View
                          style={[
                            styles.radioOuter,
                            {
                              borderColor: selected
                                ? CompanionPalette.softPinkAccent
                                : colors.textSecondary,
                            },
                          ]}>
                          {selected && <View style={styles.radioInner} />}
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                <TextInput
                  placeholder="Optional details..."
                  placeholderTextColor={CompanionPalette.subtleGray}
                  value={details}
                  onChangeText={setDetails}
                  multiline
                  numberOfLines={2}
                  style={[
                    styles.detailsInput,
                    {
                      backgroundColor: isDark ? '#221D2C' : CompanionPalette.lavenderLight,
                      borderColor: isDark ? '#2E2738' : CompanionPalette.borderLight,
                      color: colors.text,
                    },
                  ]}
                />

                <Pressable onPress={handleSubmitReport} style={styles.primaryActionBtn}>
                  <Ionicons name="flag" size={16} color="#FFFFFF" />
                  <Text style={styles.primaryActionText}>Submit Report</Text>
                </Pressable>
              </View>
            </ScrollView>
          )}

          {step === 'block' && (
            <View style={styles.sectionBody}>
              <View style={styles.blockIconCircle}>
                <Ionicons name="ban" size={28} color="#DC2626" />
              </View>
              <Text style={[styles.sheetTitle, { color: colors.text, textAlign: 'center' }]}>
                Block {companion.name}?
              </Text>
              <Text style={[styles.blockDescription, { color: colors.textSecondary }]}>
                {companion.name} will be hidden from Discover and Messages. Existing chat history will stay preserved unless you clear memory in Privacy & Safety, and you can unblock anytime.
              </Text>

              <View style={styles.blockActionsRow}>
                <Pressable
                  onPress={() => setStep('menu')}
                  style={[
                    styles.blockCancelBtn,
                    { backgroundColor: isDark ? '#221D2C' : '#F4F4F5' },
                  ]}>
                  <Text style={[styles.cancelBtnText, { color: colors.text }]}>Cancel</Text>
                </Pressable>

                <Pressable onPress={handleConfirmBlock} style={styles.blockConfirmBtn}>
                  <Text style={styles.blockConfirmText}>Block Companion</Text>
                </Pressable>
              </View>
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 13, 19, 0.65)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  sheetContainer: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    maxHeight: '85%',
    marginBottom: Platform.OS === 'ios' ? 12 : 4,
  },
  sectionBody: {
    gap: 14,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(161, 161, 170, 0.45)',
    alignSelf: 'center',
    marginBottom: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  smallIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  helperText: {
    fontSize: 13,
    lineHeight: 18,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextCol: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  menuSub: {
    fontSize: 12,
    marginTop: 2,
  },
  cancelBtn: {
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  reasonsList: {
    gap: 10,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  reasonText: {
    fontSize: 14,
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
  detailsInput: {
    minHeight: 68,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  primaryActionBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: CompanionPalette.softPinkAccent,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  blockIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  blockDescription: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  blockActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  blockCancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blockConfirmBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blockConfirmText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
