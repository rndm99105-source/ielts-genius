import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { blink } from '@/lib/blink';
import { MaterialCard } from '@/components/study/MaterialCard';
import { colors, spacing, typography, borderRadius } from '@/constants/design';

const CATEGORIES = ['All', 'Listening', 'Reading', 'Grammar', 'Vocabulary'];

const FALLBACK_MATERIALS = [
  { id: '1', title: 'IELTS Listening: Multiple Choice Strategies', category: 'listening', description: 'Master multiple choice questions with proven techniques.', difficulty: 'Intermediate', duration: '25 min', bandLevel: '6-7' },
  { id: '2', title: 'Academic Reading: Skimming & Scanning', category: 'reading', description: 'Improve your reading speed and comprehension skills.', difficulty: 'Advanced', duration: '30 min', bandLevel: '7-8' },
  { id: '3', title: 'Articles: A, An, The', category: 'grammar', description: 'Understanding when to use definite and indefinite articles.', difficulty: 'Easy', duration: '15 min', bandLevel: '5-6' },
  { id: '4', title: 'Academic Vocabulary: Science & Technology', category: 'vocabulary', description: 'High-frequency academic words for IELTS.', difficulty: 'Intermediate', duration: '20 min', bandLevel: '6-7' },
  { id: '5', title: 'Predicting Answers in Listening', category: 'listening', description: 'Use context clues to predict answers before you hear them.', difficulty: 'Easy', duration: '20 min', bandLevel: '5-6' },
  { id: '6', title: 'Identifying Writer\'s Opinion', category: 'reading', description: 'Distinguish fact from opinion in academic texts.', difficulty: 'Hard', duration: '35 min', bandLevel: '7-9' },
];

export default function StudyScreen() {
  const [activeCategory, setActiveCategory] = useState('All');

  const { data: materials, isLoading } = useQuery({
    queryKey: ['study-materials', activeCategory],
    queryFn: async () => {
      const where = activeCategory !== 'All' ? { category: activeCategory.toLowerCase() } : undefined;
      const result = await blink.db.studyMaterials.list(where ? { where } : undefined);
      return Array.isArray(result) && result.length > 0 ? result : FALLBACK_MATERIALS;
    },
  });

  const filtered = activeCategory === 'All'
    ? (materials ?? FALLBACK_MATERIALS)
    : (materials ?? FALLBACK_MATERIALS).filter(
        (m: any) => m.category?.toLowerCase() === activeCategory.toLowerCase()
      );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Study Materials</Text>
        <Text style={styles.subtitle}>{filtered.length} resources available</Text>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterContent}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.filterChip, activeCategory === cat && styles.filterChipActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.filterText, activeCategory === cat && styles.filterTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {isLoading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading materials...</Text>
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Ionicons name="book-outline" size={48} color={colors.textTertiary} />
          <Text style={styles.emptyText}>No materials found</Text>
          <Text style={styles.emptyHint}>Try a different category</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item: any) => item.id?.toString() ?? Math.random().toString()}
          renderItem={({ item }: { item: any }) => (
            <MaterialCard
              id={item.id}
              title={item.title}
              description={item.description}
              category={item.category}
              difficulty={item.difficulty}
              duration={item.duration}
              bandLevel={item.bandLevel}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: { ...typography.h2, color: colors.text, fontWeight: '700' },
  subtitle: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  filterRow: { maxHeight: 50 },
  filterContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.captionBold,
    color: colors.textSecondary,
  },
  filterTextActive: {
    color: colors.white,
  },
  listContent: { paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  loadingText: { ...typography.caption, color: colors.textSecondary },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  emptyText: { ...typography.h4, color: colors.textSecondary },
  emptyHint: { ...typography.caption, color: colors.textTertiary },
});
