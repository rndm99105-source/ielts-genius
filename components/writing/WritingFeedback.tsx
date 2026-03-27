import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

interface WritingFeedbackData {
  taskAchievement: number;
  coherenceCohesion: number;
  lexicalResource: number;
  grammaticalRange: number;
  overall: number;
  feedback: string;
  improvements: string[];
  goodPoints: string[];
}

interface WritingFeedbackProps {
  feedback: WritingFeedbackData;
}

const CRITERIA = [
  { key: 'taskAchievement', label: 'Task Achievement' },
  { key: 'coherenceCohesion', label: 'Coherence & Cohesion' },
  { key: 'lexicalResource', label: 'Lexical Resource' },
  { key: 'grammaticalRange', label: 'Grammatical Range' },
] as const;

function CriteriaRow({ label, score }: { label: string; score: number }) {
  const color = score >= 7 ? '#16A085' : score >= 5 ? '#E67E22' : '#C0392B';
  return (
    <View style={styles.criteriaRow}>
      <Text style={styles.criteriaLabel}>{label}</Text>
      <View style={styles.criteriaRight}>
        <View style={styles.barWrap}>
          <View style={[styles.barFill, { width: `${(score / 9) * 100}%`, backgroundColor: color }]} />
        </View>
        <Text style={[styles.criteriaScore, { color }]}>{score}</Text>
      </View>
    </View>
  );
}

export function WritingFeedback({ feedback }: WritingFeedbackProps) {
  const overallColor =
    feedback.overall >= 7 ? '#16A085' : feedback.overall >= 5 ? '#E67E22' : '#C0392B';

  return (
    <View style={styles.container}>
      <View style={styles.overallRow}>
        <View style={styles.scoreCircle}>
          <Text style={[styles.scoreNum, { color: overallColor }]}>{feedback.overall}</Text>
          <Text style={styles.scoreMax}>/9</Text>
        </View>
        <View style={styles.overallInfo}>
          <Text style={styles.overallTitle}>Band Score Estimate</Text>
          <Text style={styles.overallDesc}>
            {feedback.overall >= 7 ? 'Excellent work! University-level proficiency.' :
             feedback.overall >= 5 ? 'Good effort. Keep practising for higher bands.' :
             'Needs improvement. Focus on the key areas below.'}
          </Text>
        </View>
      </View>

      <View style={styles.criteriaCard}>
        <Text style={styles.sectionTitle}>Marking Criteria</Text>
        {CRITERIA.map((c) => (
          <CriteriaRow key={c.key} label={c.label} score={(feedback as any)[c.key]} />
        ))}
      </View>

      <View style={styles.feedbackCard}>
        <Text style={styles.sectionTitle}>Detailed Feedback</Text>
        <Text style={styles.feedbackText}>{feedback.feedback}</Text>
      </View>

      {feedback.goodPoints?.length > 0 && (
        <View style={[styles.listCard, { borderColor: '#E8F6F3' }]}>
          <View style={styles.listHeader}>
            <Ionicons name="checkmark-circle" size={16} color="#16A085" />
            <Text style={[styles.listTitle, { color: '#16A085' }]}>What You Did Well</Text>
          </View>
          {feedback.goodPoints.map((pt, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: '#16A085' }]} />
              <Text style={styles.listItemText}>{pt}</Text>
            </View>
          ))}
        </View>
      )}

      {feedback.improvements?.length > 0 && (
        <View style={[styles.listCard, { borderColor: '#FEF5E7' }]}>
          <View style={styles.listHeader}>
            <Ionicons name="trending-up" size={16} color={colors.accent} />
            <Text style={[styles.listTitle, { color: colors.accent }]}>Key Improvements</Text>
          </View>
          {feedback.improvements.map((pt, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: colors.accent }]} />
              <Text style={styles.listItemText}>{pt}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  overallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.primaryTint,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  scoreCircle: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...shadows.xs,
  },
  scoreNum: { fontSize: 42, fontWeight: '700', lineHeight: 50 },
  scoreMax: { ...typography.h4, color: colors.textSecondary },
  overallInfo: { flex: 1 },
  overallTitle: { ...typography.h4, color: colors.primary, marginBottom: 4 },
  overallDesc: { ...typography.caption, color: colors.textSecondary, lineHeight: 20 },
  criteriaCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  sectionTitle: { ...typography.captionBold, color: colors.textSecondary, marginBottom: spacing.xs },
  criteriaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  criteriaLabel: { ...typography.small, color: colors.text, width: 130 },
  criteriaRight: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  barWrap: {
    flex: 1,
    height: 8,
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: borderRadius.full },
  criteriaScore: { ...typography.captionBold, width: 24, textAlign: 'right' },
  feedbackCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  feedbackText: { ...typography.body, color: colors.text, lineHeight: 24 },
  listCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
  },
  listHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.sm },
  listTitle: { ...typography.captionBold },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginBottom: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  listItemText: { ...typography.caption, color: colors.text, flex: 1 },
});
