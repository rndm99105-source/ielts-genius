import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/design';

const ACTIONS = [
  { id: 'speaking', label: 'Speaking\nPractice', icon: 'mic', bg: '#E8F0F8', iconColor: '#1B4F8A', route: '/(tabs)/speaking' },
  { id: 'writing', label: 'Essay\nWriting', icon: 'create', bg: '#E8F6F3', iconColor: '#16A085', route: '/(tabs)/writing' },
  { id: 'study', label: 'Study\nMaterials', icon: 'book', bg: '#FEF5E7', iconColor: '#E67E22', route: '/(tabs)/study' },
  { id: 'practice', label: 'Mock\nTests', icon: 'trophy', bg: '#F3E8FF', iconColor: '#8E44AD', route: '/(tabs)/practice' },
] as const;

export function QuickActions() {
  const router = useRouter();

  return (
    <View style={styles.grid}>
      {ACTIONS.map((action) => (
        <TouchableOpacity
          key={action.id}
          style={styles.card}
          onPress={() => router.push(action.route as any)}
          activeOpacity={0.85}
        >
          <View style={[styles.iconWrapper, { backgroundColor: action.bg }]}>
            <Ionicons name={action.icon as any} size={26} color={action.iconColor} />
          </View>
          <Text style={styles.label}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  card: {
    width: '47.5%',
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    alignItems: 'flex-start',
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.captionBold,
    color: colors.text,
    lineHeight: 18,
  },
});
