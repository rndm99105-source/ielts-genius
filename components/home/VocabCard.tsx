import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

interface VocabWord {
  word?: string;
  definition?: string;
  example?: string;
  synonyms?: string;
  partOfSpeech?: string;
}

interface VocabCardProps {
  word: VocabWord | null;
  isLoading: boolean;
}

const FALLBACK: VocabWord = {
  word: 'Meticulous',
  partOfSpeech: 'adjective',
  definition: 'Showing great attention to detail or being very careful and precise.',
  example: 'She was meticulous in her preparation for the IELTS exam.',
  synonyms: 'careful, precise, thorough, scrupulous',
};

export function VocabCard({ word, isLoading }: VocabCardProps) {
  const display = word ?? FALLBACK;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="book" size={18} color={colors.primary} />
          <Text style={styles.sectionTitle}>Daily Vocabulary</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Word of the Day</Text>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator color={colors.primary} style={{ padding: spacing.lg }} />
      ) : (
        <View style={styles.body}>
          <View style={styles.wordRow}>
            <Text style={styles.word}>{display.word}</Text>
            {display.partOfSpeech && (
              <Text style={styles.pos}>{display.partOfSpeech}</Text>
            )}
          </View>
          <Text style={styles.definition}>{display.definition}</Text>
          {display.example && (
            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>Example:</Text>
              <Text style={styles.exampleText}>"{display.example}"</Text>
            </View>
          )}
          {display.synonyms && (
            <View style={styles.synonymRow}>
              <Text style={styles.synonymLabel}>Synonyms: </Text>
              <Text style={styles.synonymText}>{display.synonyms}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.primaryTint,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primaryTint,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    ...typography.captionBold,
    color: colors.primary,
  },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: {
    ...typography.tiny,
    color: colors.white,
    fontWeight: '600',
  },
  body: {
    padding: spacing.md,
  },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  word: {
    ...typography.h3,
    color: colors.primary,
  },
  pos: {
    ...typography.caption,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  definition: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  exampleBox: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  exampleLabel: {
    ...typography.smallBold,
    color: colors.secondary,
    marginBottom: 2,
  },
  exampleText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  synonymRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  synonymLabel: {
    ...typography.smallBold,
    color: colors.textSecondary,
  },
  synonymText: {
    ...typography.small,
    color: colors.accent,
    flex: 1,
  },
});
