import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VocabQuiz } from '@/components/practice/VocabQuiz';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const BAND_HISTORY = [
  { date: 'Jan', score: 5.5 },
  { date: 'Feb', score: 5.5 },
  { date: 'Mar', score: 6.0 },
  { date: 'Apr', score: 6.0 },
  { date: 'May', score: 6.5 },
  { date: 'Jun', score: 6.5 },
];

const STATS = [
  { label: 'Sessions', value: '24', icon: 'calendar', color: '#1B4F8A' },
  { label: 'Avg Band', value: '6.2', icon: 'ribbon', color: '#16A085' },
  { label: 'Day Streak', value: '12', icon: 'flame', color: '#E67E22' },
  { label: 'Words', value: '320', icon: 'book', color: '#8E44AD' },
];

const QUICK_PRACTICES = [
  { id: 'reading', label: 'Reading Questions', icon: 'document-text', color: '#16A085', bg: '#E8F6F3', desc: 'Practice True/False/Not Given' },
  { id: 'listening', label: 'Listening Fill', icon: 'headset', color: '#E67E22', bg: '#FEF5E7', desc: 'Gap-fill exercises' },
];

type Tab = 'stats' | 'quiz';

export default function PracticeScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('quiz');
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const maxScore = Math.max(...BAND_HISTORY.map((b) => b.score));

  const handleQuizUpdate = (correct: boolean) => {
    setQuizScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Practice Tests</Text>
          <Text style={styles.subtitle}>Track your progress & sharpen skills</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {STATS.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={22} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Band Score Tracker */}
        <View style={styles.bandCard}>
          <View style={styles.bandHeader}>
            <Ionicons name="trending-up" size={18} color={colors.primary} />
            <Text style={styles.bandTitle}>Band Score Progress</Text>
          </View>
          <View style={styles.chartWrap}>
            {BAND_HISTORY.map((entry, i) => {
              const pct = ((entry.score - 4) / 5) * 100;
              return (
                <View key={i} style={styles.barItem}>
                  <Text style={styles.barScore}>{entry.score}</Text>
                  <View style={styles.barBg}>
                    <View style={[styles.barValue, { height: `${pct}%`, backgroundColor: getScoreColor(entry.score) }]} />
                  </View>
                  <Text style={styles.barDate}>{entry.date}</Text>
                </View>
              );
            })}
          </View>
          <View style={styles.bandLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#16A085' }]} />
              <Text style={styles.legendText}>Band 7+ (Target)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#E67E22' }]} />
              <Text style={styles.legendText}>Band 5-7</Text>
            </View>
          </View>
        </View>

        {/* Quick Practice Sections */}
        <Text style={styles.sectionLabel}>Quick Practice</Text>
        <View style={styles.quickRow}>
          {QUICK_PRACTICES.map((qp) => (
            <TouchableOpacity key={qp.id} style={styles.quickCard} activeOpacity={0.85}>
              <View style={[styles.quickIcon, { backgroundColor: qp.bg }]}>
                <Ionicons name={qp.icon as any} size={24} color={qp.color} />
              </View>
              <Text style={styles.quickLabel}>{qp.label}</Text>
              <Text style={styles.quickDesc}>{qp.desc}</Text>
              <View style={styles.quickArrow}>
                <Ionicons name="arrow-forward-circle" size={20} color={qp.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'quiz' && styles.tabBtnActive]}
            onPress={() => setActiveTab('quiz')}
          >
            <Ionicons name="help-circle-outline" size={16} color={activeTab === 'quiz' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.tabText, activeTab === 'quiz' && styles.tabTextActive]}>Vocabulary Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'stats' && styles.tabBtnActive]}
            onPress={() => setActiveTab('stats')}
          >
            <Ionicons name="analytics-outline" size={16} color={activeTab === 'stats' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.tabText, activeTab === 'stats' && styles.tabTextActive]}>My Progress</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'quiz' ? (
          <VocabQuiz onScoreUpdate={handleQuizUpdate} />
        ) : (
          <View style={styles.progressSection}>
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>Quiz Performance</Text>
              <Text style={styles.progressScore}>
                {quizScore.total > 0
                  ? `${quizScore.correct}/${quizScore.total} (${Math.round((quizScore.correct / quizScore.total) * 100)}%)`
                  : 'No quizzes yet'}
              </Text>
              <Text style={styles.progressHint}>Take the vocabulary quiz to see your results here!</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getScoreColor(score: number): string {
  if (score >= 7) return '#16A085';
  if (score >= 5.5) return '#E67E22';
  return '#C0392B';
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxxl, gap: spacing.md },
  header: { marginBottom: spacing.xs },
  title: { ...typography.h2, color: colors.text, fontWeight: '700' },
  subtitle: { ...typography.caption, color: colors.textSecondary },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statCard: {
    width: '47.5%',
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: { ...typography.h2, fontWeight: '700' },
  statLabel: { ...typography.tiny, color: colors.textSecondary },
  bandCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  bandTitle: { ...typography.h4, color: colors.text },
  chartWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 110,
    marginBottom: spacing.md,
  },
  barItem: { alignItems: 'center', width: 40 },
  barScore: { ...typography.tiny, color: colors.textSecondary, marginBottom: 4 },
  barBg: {
    width: 28,
    height: 80,
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barValue: { width: '100%', borderRadius: borderRadius.sm },
  barDate: { ...typography.tiny, color: colors.textTertiary, marginTop: 4 },
  bandLegend: { flexDirection: 'row', gap: spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { ...typography.tiny, color: colors.textSecondary },
  sectionLabel: { ...typography.captionBold, color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 },
  quickRow: { flexDirection: 'row', gap: spacing.sm },
  quickCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickLabel: { ...typography.captionBold, color: colors.text, marginBottom: 2 },
  quickDesc: { ...typography.tiny, color: colors.textSecondary, flex: 1 },
  quickArrow: { alignSelf: 'flex-end', marginTop: spacing.sm },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  tabBtnActive: {
    backgroundColor: colors.white,
    ...shadows.xs,
  },
  tabText: { ...typography.captionBold, color: colors.textSecondary },
  tabTextActive: { color: colors.primary },
  progressSection: {},
  progressCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  progressTitle: { ...typography.h4, color: colors.text },
  progressScore: { ...typography.h2, color: colors.primary, fontWeight: '700' },
  progressHint: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
});
