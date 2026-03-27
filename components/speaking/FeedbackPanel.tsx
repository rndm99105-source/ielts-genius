import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

interface FeedbackData {
  fluency: number;
  vocabulary: number;
  pronunciation: number;
  coherence: number;
  overall: number;
  feedback: string;
  improvements: string[];
  goodPoints: string[];
}

interface FeedbackPanelProps {
  feedback: FeedbackData;
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  const pct = (score / 9) * 100;
  const color = score >= 7 ? '#16A085' : score >= 5 ? '#E67E22' : '#C0392B';

  return (
    <View style={styles.scoreRow}>
      <Text style={styles.scoreLabel}>{label}</Text>
      <View style={styles.scoreBarWrap}>
        <View style={[styles.scoreBarFill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.scoreNum, { color }]}>{score}/9</Text>
    </View>
  );
}

export function FeedbackPanel({ feedback }: FeedbackPanelProps) {
  const overallColor =
    feedback.overall >= 7 ? '#16A085' : feedback.overall >= 5 ? '#E67E22' : '#C0392B';

  return (
    <View style={styles.container}>
      {/* Overall Score */}
      <View style={styles.overallCard}>
        <Text style={styles.overallLabel}>Overall Band Score</Text>
        <Text style={[styles.overallScore, { color: overallColor }]}>
          {feedback.overall}
        </Text>
        <Text style={styles.overallSub}>out of 9.0</Text>
      </View>

      {/* Criteria Scores */}
      <View style={styles.criteriaBox}>
        <Text style={styles.criteriaTitle}>Detailed Scores</Text>
        <ScoreBar label="Fluency" score={feedback.fluency} />
        <ScoreBar label="Vocabulary" score={feedback.vocabulary} />
        <ScoreBar label="Pronunciation" score={feedback.pronunciation} />
        <ScoreBar label="Coherence" score={feedback.coherence} />
      </View>

      {/* Feedback Text */}
      <View style={styles.feedbackBox}>
        <Text style={styles.feedbackTitle}>Examiner Feedback</Text>
        <Text style={styles.feedbackText}>{feedback.feedback}</Text>
      </View>

      {/* Good Points */}
      {feedback.goodPoints?.length > 0 && (
        <View style={styles.listBox}>
          <View style={styles.listHeader}>
            <Ionicons name="checkmark-circle" size={16} color="#16A085" />
            <Text style={styles.listTitle}>Strengths</Text>
          </View>
          {feedback.goodPoints.map((pt, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: '#16A085' }]} />
              <Text style={styles.listText}>{pt}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Improvements */}
      {feedback.improvements?.length > 0 && (
        <View style={[styles.listBox, { borderColor: '#FEF5E7' }]}>
          <View style={styles.listHeader}>
            <Ionicons name="bulb-outline" size={16} color={colors.accent} />
            <Text style={[styles.listTitle, { color: colors.accent }]}>Improvements</Text>
          </View>
          {feedback.improvements.map((pt, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.dot, { backgroundColor: colors.accent }]} />
              <Text style={styles.listText}>{pt}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  overallCard: {
    backgroundColor: colors.primaryTint,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: `${colors.primary}22`,
  },
  overallLabel: { ...typography.captionBold, color: colors.primary, marginBottom: spacing.xs },
  overallScore: { fontSize: 56, fontWeight: '700', lineHeight: 64 },
  overallSub: { ...typography.caption, color: colors.textSecondary },
  criteriaBox: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  criteriaTitle: { ...typography.captionBold, color: colors.textSecondary, marginBottom: spacing.xs },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  scoreLabel: { ...typography.caption, color: colors.text, width: 100 },
  scoreBarWrap: {
    flex: 1,
    height: 8,
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  scoreNum: { ...typography.captionBold, width: 36, textAlign: 'right' },
  feedbackBox: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  feedbackTitle: { ...typography.captionBold, color: colors.textSecondary, marginBottom: spacing.sm },
  feedbackText: { ...typography.body, color: colors.text, lineHeight: 24 },
  listBox: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.xs,
    borderWidth: 1,
    borderColor: '#E8F6F3',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  listTitle: { ...typography.captionBold, color: '#16A085' },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  listText: { ...typography.caption, color: colors.text, flex: 1 },
});
