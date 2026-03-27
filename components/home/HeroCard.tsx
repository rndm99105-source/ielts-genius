import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '@/constants/design';

interface HeroCardProps {
  targetBand: number;
  streak: number;
  todayGoal: string;
  todayProgress: number;
}

export function HeroCard({ targetBand, streak, todayGoal, todayProgress }: HeroCardProps) {
  return (
    <LinearGradient
      colors={['#1B4F8A', '#0F3460']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.label}>Today's Goal</Text>
          <Text style={styles.goalText}>{todayGoal}</Text>
        </View>
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={18} color="#F39C12" />
          <Text style={styles.streakNum}>{streak}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
        </View>
      </View>

      <View style={styles.progressRow}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${todayProgress}%` }]} />
        </View>
        <Text style={styles.progressText}>{todayProgress}%</Text>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.bandPill}>
          <Ionicons name="ribbon-outline" size={14} color={colors.accentLight} />
          <Text style={styles.bandText}>Target: Band {targetBand.toFixed(1)}</Text>
        </View>
        <Text style={styles.hintText}>Keep going! 🎯</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  label: {
    ...typography.small,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
  },
  goalText: {
    ...typography.h4,
    color: colors.white,
    maxWidth: 200,
  },
  streakBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    minWidth: 68,
  },
  streakNum: {
    ...typography.h3,
    color: colors.white,
  },
  streakLabel: {
    ...typography.tiny,
    color: 'rgba(255,255,255,0.7)',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1ABC9C',
    borderRadius: borderRadius.full,
  },
  progressText: {
    ...typography.small,
    color: colors.white,
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bandPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  bandText: {
    ...typography.small,
    color: colors.white,
    fontWeight: '600',
  },
  hintText: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.8)',
  },
});
