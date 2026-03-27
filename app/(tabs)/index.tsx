import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { blink } from '@/lib/blink';
import { HeroCard } from '@/components/home/HeroCard';
import { QuickActions } from '@/components/home/QuickActions';
import { ProgressSection } from '@/components/home/ProgressSection';
import { VocabCard } from '@/components/home/VocabCard';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const RECENT_ACTIVITY = [
  { id: '1', icon: 'mic-circle', color: '#1B4F8A', title: 'Speaking Part 2', sub: 'Band 6.5 estimated', time: '2h ago' },
  { id: '2', icon: 'create-circle', color: '#16A085', title: 'Task 2 Essay', sub: '280 words • Submitted', time: 'Yesterday' },
  { id: '3', icon: 'book', color: '#E67E22', title: 'Grammar: Articles', sub: 'Completed lesson', time: '2d ago' },
];

export default function HomeScreen() {
  const { data: vocabData, isLoading: vocabLoading } = useQuery({
    queryKey: ['daily-vocab'],
    queryFn: async () => {
      const result = await blink.db.vocabularyWords.list({ limit: 1 });
      return Array.isArray(result) ? result[0] : null;
    },
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning! 👋</Text>
            <Text style={styles.appTitle}>IELTS Genius</Text>
          </View>
          <View style={styles.bandBadge}>
            <Text style={styles.bandLabel}>Band</Text>
            <Text style={styles.bandScore}>6.5</Text>
          </View>
        </View>

        <HeroCard
          targetBand={7.0}
          streak={12}
          todayGoal="Complete 2 Speaking Practice sessions"
          todayProgress={45}
        />

        <Text style={styles.sectionHeading}>Quick Actions</Text>
        <QuickActions />

        <Text style={styles.sectionHeading}>Skills Overview</Text>
        <ProgressSection />

        <VocabCard word={vocabData ?? null} isLoading={vocabLoading} />

        {/* Recent Activity */}
        <View style={styles.activitySection}>
          <View style={styles.activityHeader}>
            <Text style={styles.sectionHeading2}>Recent Activity</Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>
          {RECENT_ACTIVITY.map((item) => (
            <View key={item.id} style={styles.activityCard}>
              <Ionicons name={item.icon as any} size={36} color={item.color} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activitySub}>{item.sub}</Text>
              </View>
              <Text style={styles.activityTime}>{item.time}</Text>
            </View>
          ))}
        </View>

        {/* Band Score Estimator */}
        <View style={styles.estimatorCard}>
          <View style={styles.estimatorHeader}>
            <Ionicons name="analytics-outline" size={20} color={colors.primary} />
            <Text style={styles.estimatorTitle}>Band Score Estimator</Text>
          </View>
          <Text style={styles.estimatorScore}>6.5</Text>
          <Text style={styles.estimatorHint}>Based on your recent practice sessions</Text>
          <View style={styles.estimatorBar}>
            <View style={[styles.estimatorFill, { width: '72%' }]} />
          </View>
          <View style={styles.estimatorRange}>
            <Text style={styles.rangeText}>Band 4</Text>
            <Text style={styles.rangeText}>Band 9</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: spacing.xxl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  greeting: { ...typography.caption, color: colors.textSecondary },
  appTitle: { ...typography.h2, color: colors.primary, fontWeight: '700' },
  bandBadge: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignItems: 'center',
  },
  bandLabel: { ...typography.tiny, color: 'rgba(255,255,255,0.8)' },
  bandScore: { ...typography.h3, color: colors.white, fontWeight: '700' },
  sectionHeading: {
    ...typography.captionBold,
    color: colors.textSecondary,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  activitySection: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionHeading2: {
    ...typography.captionBold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  seeAll: { ...typography.caption, color: colors.primary },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activityInfo: { flex: 1 },
  activityTitle: { ...typography.captionBold, color: colors.text },
  activitySub: { ...typography.small, color: colors.textSecondary },
  activityTime: { ...typography.tiny, color: colors.textTertiary },
  estimatorCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  estimatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  estimatorTitle: { ...typography.h4, color: colors.text },
  estimatorScore: { ...typography.display, color: colors.primary, fontWeight: '700', marginBottom: 2 },
  estimatorHint: { ...typography.small, color: colors.textSecondary, marginBottom: spacing.md },
  estimatorBar: {
    height: 8,
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: 4,
  },
  estimatorFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
  },
  estimatorRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: { ...typography.tiny, color: colors.textTertiary },
});
