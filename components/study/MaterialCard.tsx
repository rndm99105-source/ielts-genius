import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const CATEGORY_COLORS: Record<string, { accent: string; bg: string; icon: string }> = {
  listening: { accent: '#E67E22', bg: '#FEF5E7', icon: 'headset' },
  reading: { accent: '#16A085', bg: '#E8F6F3', icon: 'book' },
  grammar: { accent: '#1B4F8A', bg: '#E8F0F8', icon: 'code-slash' },
  vocabulary: { accent: '#8E44AD', bg: '#F3E8FF', icon: 'text' },
  writing: { accent: '#C0392B', bg: '#FDEDEC', icon: 'create' },
  speaking: { accent: '#2874A6', bg: '#EBF5FB', icon: 'mic' },
};

interface MaterialCardProps {
  id: string;
  title: string;
  description?: string;
  category: string;
  difficulty?: string;
  duration?: string;
  bandLevel?: string;
}

export function MaterialCard({ id, title, description, category, difficulty, duration, bandLevel }: MaterialCardProps) {
  const router = useRouter();
  const cat = CATEGORY_COLORS[category?.toLowerCase()] ?? CATEGORY_COLORS.grammar;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/study/${id}` as any)}
      activeOpacity={0.85}
    >
      <View style={[styles.accent, { backgroundColor: cat.accent }]} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={[styles.catBadge, { backgroundColor: cat.bg }]}>
            <Ionicons name={cat.icon as any} size={12} color={cat.accent} />
            <Text style={[styles.catText, { color: cat.accent }]}>
              {category?.charAt(0).toUpperCase() + category?.slice(1)}
            </Text>
          </View>
          {bandLevel && (
            <View style={styles.bandPill}>
              <Text style={styles.bandText}>Band {bandLevel}</Text>
            </View>
          )}
        </View>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        {description && (
          <Text style={styles.desc} numberOfLines={2}>{description}</Text>
        )}
        <View style={styles.footer}>
          {duration && (
            <View style={styles.metaRow}>
              <Ionicons name="time-outline" size={12} color={colors.textTertiary} />
              <Text style={styles.metaText}>{duration}</Text>
            </View>
          )}
          {difficulty && (
            <View style={[styles.diffBadge, { backgroundColor: getDiffBg(difficulty) }]}>
              <Text style={[styles.diffText, { color: getDiffColor(difficulty) }]}>
                {difficulty}
              </Text>
            </View>
          )}
          <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function getDiffBg(d: string): string {
  if (d === 'Easy' || d === 'Beginner') return '#E8F6F3';
  if (d === 'Hard' || d === 'Advanced') return '#FDEDEC';
  return '#FEF5E7';
}

function getDiffColor(d: string): string {
  if (d === 'Easy' || d === 'Beginner') return '#16A085';
  if (d === 'Hard' || d === 'Advanced') return '#C0392B';
  return '#E67E22';
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accent: {
    width: 5,
  },
  body: {
    flex: 1,
    padding: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  catText: {
    ...typography.tiny,
    fontWeight: '600',
  },
  bandPill: {
    backgroundColor: colors.primaryTint,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  bandText: {
    ...typography.tiny,
    color: colors.primary,
    fontWeight: '600',
  },
  title: {
    ...typography.captionBold,
    color: colors.text,
    marginBottom: 4,
  },
  desc: {
    ...typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flex: 1,
  },
  metaText: {
    ...typography.tiny,
    color: colors.textTertiary,
  },
  diffBadge: {
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  diffText: {
    ...typography.tiny,
    fontWeight: '600',
  },
});
