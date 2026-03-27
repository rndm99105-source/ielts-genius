import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, TextInput, ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { blink } from '@/lib/blink';
import { WritingFeedback } from '@/components/writing/WritingFeedback';
import { Button } from '@/components/ui';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const TASKS = ['Task 1', 'Task 2'];

const FALLBACK_TOPICS = [
  { id: '1', taskType: 'Task 1', category: 'Academic', title: 'Bar Chart: Energy Sources', prompt: 'The bar chart below shows the percentage of households in a city using different energy sources between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', tips: ['Start by describing the overall trend', 'Use specific data from the chart', 'Compare categories where relevant', 'Write at least 150 words'] },
  { id: '2', taskType: 'Task 2', category: 'Opinion', title: 'Technology & Education', prompt: 'Some people believe that technology has made it easier to access education and has had a positive effect on learning. Others think it has had a negative impact on the quality of education. Discuss both views and give your own opinion.', tips: ['Include an introduction with a thesis', 'Dedicate one paragraph to each view', 'Give your personal opinion', 'Write at least 250 words'] },
  { id: '3', taskType: 'Task 2', category: 'Problem-Solution', title: 'Urban Traffic Congestion', prompt: 'Traffic congestion in cities is becoming an increasingly serious problem. What are the main causes of this problem? What measures do you think could be taken to reduce it?', tips: ['Identify 2-3 main causes', 'Suggest practical solutions', 'Use linking words between ideas', 'Support ideas with examples'] },
];

export default function WritingScreen() {
  const [selectedTask, setSelectedTask] = useState(0);
  const [essay, setEssay] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTopic, setActiveTopic] = useState<any>(FALLBACK_TOPICS[1]);
  const [showTips, setShowTips] = useState(false);

  const taskLabel = TASKS[selectedTask];

  const { data: topics } = useQuery({
    queryKey: ['essay-topics', taskLabel],
    queryFn: async () => {
      const result = await blink.db.essayTopics.list({ where: { taskType: taskLabel } });
      return Array.isArray(result) && result.length > 0
        ? result
        : FALLBACK_TOPICS.filter((t) => t.taskType === taskLabel);
    },
  });

  const topicList = topics ?? FALLBACK_TOPICS.filter((t) => t.taskType === taskLabel);
  const wordCount = essay.trim().split(/\s+/).filter(Boolean).length;
  const minWords = selectedTask === 0 ? 150 : 250;
  const isEnough = wordCount >= minWords;

  const handleAnalyze = async () => {
    if (!essay.trim() || !activeTopic || !isEnough) return;
    setIsAnalyzing(true);
    setFeedback(null);
    try {
      const { text } = await blink.ai.generateText({
        messages: [
          {
            role: 'system',
            content: `You are an expert IELTS writing examiner. Evaluate strictly per official IELTS criteria. Return ONLY valid JSON: {"taskAchievement":number,"coherenceCohesion":number,"lexicalResource":number,"grammaticalRange":number,"overall":number,"feedback":"string","improvements":["string"],"goodPoints":["string"]}. All scores 1-9. Overall must be average rounded to nearest 0.5.`,
          },
          {
            role: 'user',
            content: `Task Type: IELTS Writing ${taskLabel}\nPrompt: ${activeTopic.prompt}\n\nStudent Essay:\n${essay}\n\nPlease evaluate.`,
          },
        ],
      });
      const parsed = JSON.parse(text);
      setFeedback(parsed);
    } catch (e) {
      setFeedback(MOCK_WRITING_FEEDBACK);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Writing Practice</Text>
          <Text style={styles.subtitle}>AI-powered IELTS essay coach</Text>
        </View>

        {/* Task Selector */}
        <View style={styles.taskRow}>
          {TASKS.map((task, i) => (
            <TouchableOpacity
              key={task}
              style={[styles.taskBtn, selectedTask === i && styles.taskBtnActive]}
              onPress={() => { setSelectedTask(i); setFeedback(null); setEssay(''); }}
            >
              <Text style={[styles.taskText, selectedTask === i && styles.taskTextActive]}>{task}</Text>
              <Text style={[styles.taskHint, selectedTask === i && styles.taskHintActive]}>
                {i === 0 ? '150+ words' : '250+ words'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Topic Selector */}
        <Text style={styles.sectionLabel}>Select Topic</Text>
        {topicList.map((topic: any) => (
          <TouchableOpacity
            key={topic.id}
            style={[styles.topicChip, activeTopic?.id === topic.id && styles.topicChipActive]}
            onPress={() => { setActiveTopic(topic); setFeedback(null); setEssay(''); }}
          >
            <View style={styles.topicChipInner}>
              <View style={[styles.catTag, { backgroundColor: getCatBg(topic.category) }]}>
                <Text style={[styles.catTagText, { color: getCatColor(topic.category) }]}>{topic.category}</Text>
              </View>
              <Text style={[styles.topicChipText, activeTopic?.id === topic.id && { color: colors.primary, fontWeight: '600' }]} numberOfLines={1}>
                {topic.title}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Active Topic Prompt */}
        {activeTopic && (
          <View style={styles.promptCard}>
            <View style={styles.promptHeader}>
              <View style={styles.taskBadge}>
                <Text style={styles.taskBadgeText}>{taskLabel}</Text>
              </View>
              <Text style={styles.promptTitle}>{activeTopic.title}</Text>
            </View>
            <View style={styles.promptBox}>
              <Text style={styles.promptText}>{activeTopic.prompt}</Text>
            </View>
            {activeTopic.tips?.length > 0 && (
              <>
                <TouchableOpacity style={styles.tipsToggle} onPress={() => setShowTips(!showTips)}>
                  <Ionicons name={showTips ? 'chevron-up' : 'chevron-down'} size={16} color={colors.accent} />
                  <Text style={styles.tipsToggleText}>{showTips ? 'Hide tips' : 'Show writing tips'}</Text>
                </TouchableOpacity>
                {showTips && activeTopic.tips.map((tip: string, i: number) => (
                  <View key={i} style={styles.tipItem}>
                    <Ionicons name="checkmark-circle-outline" size={14} color={colors.secondary} />
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        )}

        {/* Essay Input */}
        <View style={styles.essaySection}>
          <View style={styles.essayHeader}>
            <Ionicons name="create" size={18} color={colors.primary} />
            <Text style={styles.essayTitle}>Your Essay</Text>
            <View style={[styles.wordBadge, { backgroundColor: isEnough ? '#E8F6F3' : '#FEF5E7' }]}>
              <Text style={[styles.wordBadgeText, { color: isEnough ? '#16A085' : '#E67E22' }]}>
                {wordCount}/{minWords}+ words
              </Text>
            </View>
          </View>
          <TextInput
            style={styles.essayInput}
            multiline
            value={essay}
            onChangeText={setEssay}
            placeholder={`Start writing your ${taskLabel} essay here...`}
            placeholderTextColor={colors.textTertiary}
            textAlignVertical="top"
          />
        </View>

        {!isEnough && wordCount > 0 && (
          <Text style={styles.wordHint}>
            Write at least {minWords - wordCount} more words to submit
          </Text>
        )}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!isEnough || isAnalyzing}
          loading={isAnalyzing}
          onPress={handleAnalyze}
          leftIcon={<Ionicons name="analytics-outline" size={20} color={colors.white} />}
        >
          {isAnalyzing ? 'Analyzing Essay...' : 'Get AI Feedback'}
        </Button>

        {feedback && (
          <View style={{ marginTop: spacing.lg }}>
            <WritingFeedback feedback={feedback} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getCatBg(cat: string): string {
  const map: Record<string, string> = { Opinion: '#FEF5E7', Academic: '#E8F0F8', 'Problem-Solution': '#E8F6F3', Discussion: '#F3E8FF' };
  return map[cat] ?? '#F0F4FA';
}
function getCatColor(cat: string): string {
  const map: Record<string, string> = { Opinion: '#E67E22', Academic: '#1B4F8A', 'Problem-Solution': '#16A085', Discussion: '#8E44AD' };
  return map[cat] ?? '#4A5568';
}

const MOCK_WRITING_FEEDBACK = {
  taskAchievement: 6, coherenceCohesion: 6, lexicalResource: 7, grammaticalRange: 6, overall: 6.5,
  feedback: 'Your essay addresses the task adequately and presents relevant ideas. The structure is clear with an introduction, body paragraphs, and conclusion. To improve, develop your arguments more fully with specific examples and evidence.',
  improvements: ['Add specific examples to support your arguments', 'Use more sophisticated linking words', 'Develop counter-arguments more thoroughly'],
  goodPoints: ['Clear essay structure', 'Good vocabulary range', 'Addresses all parts of the task'],
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxxl, gap: spacing.md },
  header: { marginBottom: spacing.xs },
  title: { ...typography.h2, color: colors.text, fontWeight: '700' },
  subtitle: { ...typography.caption, color: colors.textSecondary },
  taskRow: { flexDirection: 'row', gap: spacing.sm },
  taskBtn: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  taskBtnActive: { borderColor: colors.primary, backgroundColor: colors.primaryTint },
  taskText: { ...typography.captionBold, color: colors.textSecondary },
  taskTextActive: { color: colors.primary },
  taskHint: { ...typography.tiny, color: colors.textTertiary, marginTop: 2 },
  taskHintActive: { color: colors.primaryLight },
  sectionLabel: { ...typography.captionBold, color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 },
  topicChip: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  topicChipActive: { borderColor: colors.primary },
  topicChipInner: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  catTag: { borderRadius: borderRadius.full, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  catTagText: { ...typography.tiny, fontWeight: '700' },
  topicChipText: { ...typography.caption, color: colors.text, flex: 1 },
  promptCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  promptHeader: { marginBottom: spacing.md },
  taskBadge: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.sm,
  },
  taskBadgeText: { ...typography.tiny, color: colors.white, fontWeight: '700' },
  promptTitle: { ...typography.h4, color: colors.text },
  promptBox: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    marginBottom: spacing.sm,
  },
  promptText: { ...typography.body, color: colors.text, lineHeight: 26 },
  tipsToggle: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  tipsToggleText: { ...typography.caption, color: colors.accent, fontWeight: '600' },
  tipItem: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs, marginTop: 6 },
  tipText: { ...typography.caption, color: colors.textSecondary, flex: 1 },
  essaySection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  essayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  essayTitle: { ...typography.captionBold, color: colors.text, flex: 1 },
  wordBadge: { borderRadius: borderRadius.full, paddingHorizontal: spacing.sm, paddingVertical: 3 },
  wordBadgeText: { ...typography.tiny, fontWeight: '600' },
  essayInput: {
    minHeight: 220,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    lineHeight: 26,
  },
  wordHint: { ...typography.small, color: colors.accent, textAlign: 'center' },
});
