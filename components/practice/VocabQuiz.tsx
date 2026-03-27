import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { blink } from '@/lib/blink';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const FALLBACK_WORDS = [
  { id: '1', word: 'Ubiquitous', definition: 'Present, appearing, or found everywhere.', example: 'Mobile phones have become ubiquitous in modern society.', wrongDefs: ['Rarely occurring', 'Related to urban areas', 'Extremely expensive'] },
  { id: '2', word: 'Proliferate', definition: 'To increase rapidly in number; multiply.', example: 'Social media platforms continue to proliferate.', wrongDefs: ['To decrease gradually', 'To become more organised', 'To cause confusion'] },
  { id: '3', word: 'Exacerbate', definition: 'To make a problem worse or more severe.', example: 'The drought was exacerbated by deforestation.', wrongDefs: ['To improve significantly', 'To analyse carefully', 'To remove completely'] },
  { id: '4', word: 'Pragmatic', definition: 'Dealing with things sensibly and realistically.', example: 'We need a pragmatic approach to solving this issue.', wrongDefs: ['Idealistic and impractical', 'Relating to language use', 'Overly emotional'] },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface VocabQuizProps {
  onScoreUpdate: (correct: boolean) => void;
}

export function VocabQuiz({ onScoreUpdate }: VocabQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const { data: words, isLoading } = useQuery({
    queryKey: ['vocab-quiz'],
    queryFn: async () => {
      const result = await blink.db.vocabularyWords.list({ limit: 10 });
      return Array.isArray(result) && result.length >= 2 ? result : FALLBACK_WORDS;
    },
  });

  const wordList = (words && words.length >= 2 ? words : FALLBACK_WORDS) as typeof FALLBACK_WORDS;
  const current = wordList[currentIdx % wordList.length];

  useEffect(() => {
    if (!current) return;
    const wrong = (current as any).wrongDefs ?? ['Wrong answer 1', 'Wrong answer 2', 'Wrong answer 3'];
    const all = shuffle([current.definition, ...wrong.slice(0, 3)]);
    setOptions(all);
    setSelected(null);
  }, [currentIdx, current?.word]);

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const isCorrect = opt === current.definition;
    const newScore = { correct: score.correct + (isCorrect ? 1 : 0), total: score.total + 1 };
    setScore(newScore);
    onScoreUpdate(isCorrect);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % wordList.length);
  };

  if (isLoading) {
    return (
      <View style={styles.loadWrap}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.scoreBar}>
        <Text style={styles.scoreText}>Score: {score.correct}/{score.total}</Text>
        <View style={styles.progressDots}>
          {[...Array(Math.min(5, wordList.length))].map((_, i) => (
            <View key={i} style={[styles.dot, i < score.total % 6 && { backgroundColor: colors.secondary }]} />
          ))}
        </View>
      </View>

      <View style={styles.wordCard}>
        <Text style={styles.wordText}>{current?.word}</Text>
        <Text style={styles.wordPrompt}>Choose the correct definition:</Text>
      </View>

      <View style={styles.optionsWrap}>
        {options.map((opt, i) => {
          let optStyle = styles.option;
          let textStyle = styles.optionText;
          if (selected) {
            if (opt === current.definition) {
              optStyle = { ...styles.option, ...styles.optionCorrect };
              textStyle = { ...styles.optionText, color: '#16A085' };
            } else if (opt === selected) {
              optStyle = { ...styles.option, ...styles.optionWrong };
              textStyle = { ...styles.optionText, color: '#C0392B' };
            }
          }
          return (
            <TouchableOpacity key={i} style={optStyle} onPress={() => handleSelect(opt)} activeOpacity={0.8}>
              <Text style={styles.optionLetter}>{String.fromCharCode(65 + i)}.</Text>
              <Text style={textStyle} numberOfLines={3}>{opt}</Text>
              {selected && opt === current.definition && (
                <Ionicons name="checkmark-circle" size={18} color="#16A085" />
              )}
              {selected && opt === selected && opt !== current.definition && (
                <Ionicons name="close-circle" size={18} color="#C0392B" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {selected && (
        <View style={styles.resultSection}>
          {current.example && (
            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>Example in context:</Text>
              <Text style={styles.exampleText}>"{current.example}"</Text>
            </View>
          )}
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>Next Word</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  loadWrap: { padding: spacing.xl, alignItems: 'center' },
  scoreBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreText: { ...typography.captionBold, color: colors.primary },
  progressDots: { flexDirection: 'row', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.backgroundTertiary },
  wordCard: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.md,
  },
  wordText: { ...typography.h2, color: colors.white, fontWeight: '700', marginBottom: spacing.sm, textAlign: 'center' },
  wordPrompt: { ...typography.caption, color: 'rgba(255,255,255,0.7)' },
  optionsWrap: { gap: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.xs,
  },
  optionCorrect: {
    backgroundColor: '#E8F6F3',
    borderColor: '#16A085',
  },
  optionWrong: {
    backgroundColor: '#FDEDEC',
    borderColor: '#C0392B',
  },
  optionLetter: { ...typography.captionBold, color: colors.primary, width: 20 },
  optionText: { ...typography.caption, color: colors.text, flex: 1 },
  resultSection: { gap: spacing.sm },
  exampleBox: {
    backgroundColor: colors.secondaryTint,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  exampleLabel: { ...typography.smallBold, color: colors.secondary, marginBottom: 4 },
  exampleText: { ...typography.caption, color: colors.text, fontStyle: 'italic' },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.sm,
  },
  nextBtnText: { ...typography.captionBold, color: colors.white },
});
