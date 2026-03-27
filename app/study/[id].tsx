import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { blink } from '@/lib/blink';
import { Button } from '@/components/ui';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const CAT_COLORS: Record<string, string> = {
  listening: '#E67E22', reading: '#16A085', grammar: '#1B4F8A', vocabulary: '#8E44AD',
};

export default function StudyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [completed, setCompleted] = useState(false);

  const { data: material, isLoading } = useQuery({
    queryKey: ['study-material', id],
    queryFn: async () => {
      try {
        const result = await blink.db.studyMaterials.get(id!);
        return result;
      } catch {
        return FALLBACK_DETAIL;
      }
    },
    enabled: !!id,
  });

  const item = material ?? FALLBACK_DETAIL;
  const accentColor = CAT_COLORS[item?.category?.toLowerCase()] ?? colors.primary;

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loadCenter}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Back + Title Header */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Study Material</Text>
          <View style={{ width: 38 }} />
        </View>

        {/* Hero */}
        <View style={[styles.hero, { borderTopColor: accentColor }]}>
          <View style={styles.metaRow}>
            <View style={[styles.catBadge, { backgroundColor: `${accentColor}22` }]}>
              <Text style={[styles.catText, { color: accentColor }]}>
                {item?.category?.charAt(0).toUpperCase() + item?.category?.slice(1)}
              </Text>
            </View>
            {item?.bandLevel && (
              <View style={styles.bandPill}>
                <Text style={styles.bandPillText}>Band {item.bandLevel}</Text>
              </View>
            )}
          </View>
          <Text style={styles.heroTitle}>{item?.title}</Text>
          <Text style={styles.heroDesc}>{item?.description}</Text>
          <View style={styles.metaFooter}>
            {item?.duration && (
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.metaItemText}>{item.duration}</Text>
              </View>
            )}
            {item?.difficulty && (
              <View style={styles.metaItem}>
                <Ionicons name="bar-chart-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.metaItemText}>{item.difficulty}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentBox}>
          <Text style={styles.contentText}>
            {item?.content ?? FALLBACK_DETAIL.content}
          </Text>
        </View>

        {/* Key Points */}
        <View style={styles.keyPoints}>
          <Text style={styles.keyTitle}>Key Points</Text>
          {(item?.keyPoints ?? FALLBACK_DETAIL.keyPoints ?? []).map((pt: string, i: number) => (
            <View key={i} style={styles.keyItem}>
              <View style={[styles.keyDot, { backgroundColor: accentColor }]} />
              <Text style={styles.keyText}>{pt}</Text>
            </View>
          ))}
        </View>

        {/* Complete Button */}
        <View style={styles.btnWrap}>
          <Button
            variant={completed ? 'secondary' : 'primary'}
            size="lg"
            fullWidth
            onPress={() => setCompleted(true)}
            leftIcon={
              completed
                ? <Ionicons name="checkmark-circle" size={20} color={colors.white} />
                : <Ionicons name="checkmark-circle-outline" size={20} color={colors.white} />
            }
          >
            {completed ? 'Completed!' : 'Mark as Complete'}
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const FALLBACK_DETAIL = {
  id: '1',
  title: 'IELTS Listening: Multiple Choice Strategies',
  category: 'listening',
  description: 'Master multiple choice questions with proven techniques for IELTS success.',
  difficulty: 'Intermediate',
  duration: '25 min',
  bandLevel: '6-7',
  content: `Multiple choice questions in IELTS Listening require careful attention and strategic thinking. Here are the key approaches:\n\n**Before Listening:**\nRead all options carefully. Underline keywords in both the question and each option. Try to predict possible answers.\n\n**While Listening:**\nFocus on the specific information being tested. Be careful of distractors — the recording may mention words from wrong options. Listen for the complete answer before selecting.\n\n**Common Traps:**\nChanges of mind in the recording often signal the correct answer. Repetition or emphasis usually indicates importance. Paraphrasing is very common — the answer may use different words.`,
  keyPoints: [
    'Always read options before the recording starts',
    'Listen for the complete sentence before answering',
    'Watch for speakers changing their minds',
    'Answers are often paraphrased from the options',
    'Do not select an option just because you hear the same word',
  ],
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  loadCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { paddingBottom: spacing.xxxl },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: { ...typography.captionBold, color: colors.textSecondary },
  hero: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderTopWidth: 4,
    ...shadows.sm,
  },
  metaRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  catBadge: {
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  catText: { ...typography.small, fontWeight: '700' },
  bandPill: {
    backgroundColor: colors.primaryTint,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  bandPillText: { ...typography.small, color: colors.primary, fontWeight: '700' },
  heroTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.sm },
  heroDesc: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.md },
  metaFooter: { flexDirection: 'row', gap: spacing.md },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaItemText: { ...typography.small, color: colors.textSecondary },
  contentBox: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.xs,
  },
  contentText: { ...typography.body, color: colors.text, lineHeight: 26 },
  keyPoints: {
    backgroundColor: colors.primaryTint,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  keyTitle: { ...typography.h4, color: colors.primary, marginBottom: spacing.md },
  keyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  keyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
  },
  keyText: { ...typography.body, color: colors.text, flex: 1 },
  btnWrap: { paddingHorizontal: spacing.md, marginTop: spacing.sm },
});
