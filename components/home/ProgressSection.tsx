import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

interface ProgressItem {
  label: string;
  percent: number;
  color: string;
}

const PROGRESS_DATA: ProgressItem[] = [
  { label: 'Listening', percent: 72, color: '#E67E22' },
  { label: 'Reading', percent: 65, color: '#16A085' },
  { label: 'Writing', percent: 58, color: '#1B4F8A' },
  { label: 'Speaking', percent: 80, color: '#8E44AD' },
];

function CircleProgress({ percent, color, label }: ProgressItem) {
  const SIZE = 64;
  const STROKE = 6;
  const circumference = Math.PI * (SIZE - STROKE);
  const progress = circumference * (1 - percent / 100);

  return (
    <View style={styles.circleWrap}>
      <View style={[styles.circleOuter, { width: SIZE, height: SIZE }]}>
        {/* Background ring */}
        <View style={[styles.circleRing, { borderColor: `${color}22`, borderWidth: STROKE, borderRadius: SIZE / 2 }]} />
        {/* Label in center */}
        <Text style={[styles.circlePercent, { color }]}>{percent}%</Text>
      </View>
      <Text style={styles.circleLabel}>{label}</Text>
    </View>
  );
}

export function ProgressSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skills Progress</Text>
      <View style={styles.row}>
        {PROGRESS_DATA.map((item) => (
          <View key={item.label} style={styles.itemWrap}>
            <View style={[styles.barOuter]}>
              <View
                style={[
                  styles.barFill,
                  { height: `${item.percent}%`, backgroundColor: item.color },
                ]}
              />
            </View>
            <Text style={[styles.pctText, { color: item.color }]}>{item.percent}%</Text>
            <Text style={styles.skillLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    ...typography.h4,
    color: colors.text,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 110,
  },
  itemWrap: {
    alignItems: 'center',
    width: 60,
  },
  barOuter: {
    width: 28,
    height: 80,
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: borderRadius.sm,
  },
  pctText: {
    ...typography.smallBold,
    marginTop: 4,
  },
  skillLabel: {
    ...typography.tiny,
    color: colors.textSecondary,
    marginTop: 2,
  },
  circleWrap: {
    alignItems: 'center',
  },
  circleOuter: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleRing: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  circlePercent: {
    ...typography.smallBold,
  },
  circleLabel: {
    ...typography.tiny,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
