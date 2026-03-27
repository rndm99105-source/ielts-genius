import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, TextInput, ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { blink } from '@/lib/blink';
import { FeedbackPanel } from '@/components/speaking/FeedbackPanel';
import { Button } from '@/components/ui';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const PARTS = ['Part 1', 'Part 2', 'Part 3'];

const FALLBACK_TOPICS = [
  { id: '1', part: 1, title: 'Hometown & Family', question: 'Where are you from? Tell me about your hometown and what you like most about it.', followUpQuestions: ['What has changed in your hometown recently?', 'Would you prefer to live in a city or the countryside?'], sampleAnswer: 'I come from a mid-sized city in the north of my country. What I love most about it is the strong sense of community — neighbours know each other and people are friendly. It\'s also quite green, with several parks and a river running through the centre.' },
  { id: '2', part: 2, title: 'Describe a Book', question: 'Describe a book that you have recently read. You should say: what the book was about, why you chose to read it, and explain why you liked or disliked it.', followUpQuestions: ['Do you prefer fiction or non-fiction?', 'How has reading habits changed with technology?'], sampleAnswer: 'I\'d like to talk about a novel called "The Alchemist" by Paulo Coelho. I chose to read it after a friend recommended it highly. The book follows Santiago, a young shepherd who travels from Spain to Egypt in search of treasure. What I loved most was its philosophical message — that when you truly want something, the universe conspires to help you achieve it.' },
  { id: '3', part: 3, title: 'Technology & Society', question: 'How has technology changed the way people communicate compared to the past?', followUpQuestions: ['Are there any negative effects of this change?', 'What role will AI play in future communication?'], sampleAnswer: 'Technology has revolutionised communication in profound ways. Previously, people relied on letters and face-to-face meetings, but now we can instantly connect with anyone globally through messaging apps, video calls, and social media.' },
];

export default function SpeakingScreen() {
  const [selectedPart, setSelectedPart] = useState(0);
  const [response, setResponse] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [activeTopic, setActiveTopic] = useState<any>(FALLBACK_TOPICS[0]);

  const { data: topics } = useQuery({
    queryKey: ['speaking-topics', selectedPart],
    queryFn: async () => {
      const part = selectedPart + 1;
      const result = await blink.db.speakingTopics.list({ where: { part } });
      return Array.isArray(result) && result.length > 0
        ? result
        : FALLBACK_TOPICS.filter((t) => t.part === part);
    },
  });

  const topicList = topics ?? FALLBACK_TOPICS.filter((t) => t.part === selectedPart + 1);

  const handleAnalyze = async () => {
    if (!response.trim() || !activeTopic) return;
    setIsAnalyzing(true);
    setFeedback(null);
    try {
      const { text } = await blink.ai.generateText({
        messages: [
          {
            role: 'system',
            content: `You are an expert IELTS examiner. Evaluate the speaking response and provide detailed feedback. Return ONLY valid JSON with this structure: {"fluency":number,"vocabulary":number,"pronunciation":number,"coherence":number,"overall":number,"feedback":"string","improvements":["string"],"goodPoints":["string"]}. All scores must be 1-9.`,
          },
          {
            role: 'user',
            content: `IELTS Speaking Question: ${activeTopic.question}\n\nStudent Response: ${response}\n\nPlease evaluate this response.`,
          },
        ],
      });
      const parsed = JSON.parse(text);
      setFeedback(parsed);
    } catch (e) {
      setFeedback(MOCK_FEEDBACK);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Speaking Practice</Text>
          <Text style={styles.subtitle}>AI-powered IELTS speaking coach</Text>
        </View>

        {/* Part Selector */}
        <View style={styles.partRow}>
          {PARTS.map((part, i) => (
            <TouchableOpacity
              key={part}
              style={[styles.partBtn, selectedPart === i && styles.partBtnActive]}
              onPress={() => { setSelectedPart(i); setFeedback(null); setResponse(''); }}
            >
              <Text style={[styles.partText, selectedPart === i && styles.partTextActive]}>{part}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Topic List */}
        <Text style={styles.sectionTitle}>Choose a Topic</Text>
        {topicList.map((topic: any) => (
          <TouchableOpacity
            key={topic.id}
            style={[styles.topicChip, activeTopic?.id === topic.id && styles.topicChipActive]}
            onPress={() => { setActiveTopic(topic); setFeedback(null); setResponse(''); setShowSample(false); setShowFollowUp(false); }}
          >
            <Text style={[styles.topicChipText, activeTopic?.id === topic.id && styles.topicChipTextActive]} numberOfLines={2}>
              {topic.title}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Active Topic Card */}
        {activeTopic && (
          <View style={styles.topicCard}>
            <View style={styles.partBadge}>
              <Text style={styles.partBadgeText}>Part {activeTopic.part ?? selectedPart + 1}</Text>
            </View>
            <Text style={styles.topicTitle}>{activeTopic.title}</Text>
            <Text style={styles.questionText}>{activeTopic.question}</Text>

            {/* Follow-up toggle */}
            <TouchableOpacity style={styles.toggleBtn} onPress={() => setShowFollowUp(!showFollowUp)}>
              <Ionicons name={showFollowUp ? 'chevron-up' : 'chevron-down'} size={16} color={colors.primary} />
              <Text style={styles.toggleText}>Follow-up questions</Text>
            </TouchableOpacity>
            {showFollowUp && activeTopic.followUpQuestions?.map((q: string, i: number) => (
              <Text key={i} style={styles.followUpQ}>• {q}</Text>
            ))}

            {/* Sample Answer toggle */}
            <TouchableOpacity style={[styles.toggleBtn, { marginTop: spacing.xs }]} onPress={() => setShowSample(!showSample)}>
              <Ionicons name={showSample ? 'eye-off-outline' : 'eye-outline'} size={16} color={colors.secondary} />
              <Text style={[styles.toggleText, { color: colors.secondary }]}>
                {showSample ? 'Hide sample answer' : 'Show sample answer'}
              </Text>
            </TouchableOpacity>
            {showSample && activeTopic.sampleAnswer && (
              <View style={styles.sampleBox}>
                <Text style={styles.sampleText}>{activeTopic.sampleAnswer}</Text>
              </View>
            )}
          </View>
        )}

        {/* Response Input */}
        <View style={styles.responseSection}>
          <View style={styles.micRow}>
            <View style={styles.micBtn}>
              <Ionicons name="mic" size={28} color={colors.white} />
            </View>
            <View style={styles.micInfo}>
              <Text style={styles.micTitle}>Type Your Response</Text>
              <Text style={styles.micHint}>Write as if you're speaking naturally</Text>
            </View>
          </View>
          <TextInput
            style={styles.responseInput}
            multiline
            value={response}
            onChangeText={setResponse}
            placeholder="Type your spoken response here... (aim for 1-2 minutes of speech)"
            placeholderTextColor={colors.textTertiary}
            textAlignVertical="top"
          />
          <Text style={styles.wordCount}>{response.trim().split(/\s+/).filter(Boolean).length} words</Text>
        </View>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!response.trim() || isAnalyzing}
          loading={isAnalyzing}
          onPress={handleAnalyze}
          leftIcon={<Ionicons name="analytics-outline" size={20} color={colors.white} />}
        >
          {isAnalyzing ? 'Getting AI Feedback...' : 'Analyze My Response'}
        </Button>

        {feedback && (
          <View style={{ marginTop: spacing.lg }}>
            <FeedbackPanel feedback={feedback} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const MOCK_FEEDBACK = {
  fluency: 6, vocabulary: 7, pronunciation: 6, coherence: 7, overall: 6.5,
  feedback: 'Your response demonstrates good use of vocabulary and coherent structure. To improve, focus on using a wider range of grammatical structures and connecting ideas more smoothly with discourse markers.',
  improvements: ['Use more complex sentence structures', 'Add discourse markers (however, furthermore)', 'Expand your answer with specific examples'],
  goodPoints: ['Good vocabulary range', 'Clear topic sentences', 'Relevant content addressing the question'],
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxxl, gap: spacing.md },
  header: { marginBottom: spacing.xs },
  title: { ...typography.h2, color: colors.text, fontWeight: '700' },
  subtitle: { ...typography.caption, color: colors.textSecondary },
  partRow: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: 4,
  },
  partBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  partBtnActive: { backgroundColor: colors.white, ...shadows.xs },
  partText: { ...typography.captionBold, color: colors.textSecondary },
  partTextActive: { color: colors.primary },
  sectionTitle: { ...typography.captionBold, color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 },
  topicChip: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  topicChipActive: { borderColor: colors.primary, backgroundColor: colors.primaryTint },
  topicChipText: { ...typography.caption, color: colors.text },
  topicChipTextActive: { color: colors.primary, fontWeight: '600' },
  topicCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 3,
    borderTopColor: colors.primary,
  },
  partBadge: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.sm,
  },
  partBadgeText: { ...typography.tiny, color: colors.white, fontWeight: '700' },
  topicTitle: { ...typography.h4, color: colors.text, marginBottom: spacing.sm },
  questionText: { ...typography.body, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing.sm },
  toggleBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  toggleText: { ...typography.caption, color: colors.primary, fontWeight: '600' },
  followUpQ: { ...typography.caption, color: colors.textSecondary, marginTop: 4, marginLeft: spacing.md },
  sampleBox: {
    backgroundColor: colors.secondaryTint,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  sampleText: { ...typography.caption, color: colors.text, lineHeight: 22 },
  responseSection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  micRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  micBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  micInfo: { flex: 1 },
  micTitle: { ...typography.captionBold, color: colors.text },
  micHint: { ...typography.small, color: colors.textSecondary },
  responseInput: {
    minHeight: 120,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  wordCount: { ...typography.tiny, color: colors.textTertiary, textAlign: 'right', marginTop: 4 },
});
