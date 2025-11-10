import React, { useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import tw from 'twrnc';

import { GlassPanel, Button } from '@/components/ui';
import { useMatchStore } from '@/src/stores/useMatchStore';
import { useAssessmentStore } from '@/src/stores/useAssessmentStore';
import { compatibilityTone } from '@/src/features/matching/mockData';

export default function MatchDetailScreen() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const matches = useMatchStore((state) => state.matches);
  const fetchMatches = useMatchStore((state) => state.fetchMatches);
  const acceptMatch = useMatchStore((state) => state.acceptMatch);
  const rejectMatch = useMatchStore((state) => state.rejectMatch);
  const progress = useAssessmentStore((state) => state.progress);

  useEffect(() => {
    if (matches.length > 0 || !matchId) {
      return;
    }
    fetchMatches();
  }, [matches.length, fetchMatches, matchId]);

  const matchProfile = useMemo(
    () => matches.find((item) => item.match.id === matchId),
    [matches, matchId]
  );

  const percentComplete = useMemo(() => {
    const categories = Object.values(progress || {});
    const total = categories.reduce(
      (sum, category) => sum + (category?.total_questions ?? 0),
      0
    );
    const answered = categories.reduce(
      (sum, category) => sum + (category?.answers_count ?? 0),
      0
    );
    return total > 0 ? Math.round((answered / total) * 100) : 0;
  }, [progress]);

  const categoryBreakdown = useMemo(() => {
    const scores = Object.entries(matchProfile?.match.category_scores ?? {});
    if (!scores.length) return [];
    return scores
      .map(([key, score]) => ({
        key,
        label: formatCategoryLabel(key),
        score: typeof score === 'number' ? score : Number(score) || 0,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [matchProfile]);

  const featureUnlocks = useMemo(() => {
    return [
      {
        id: 'starterMatches',
        label: 'Starter matches',
        requirement: '20% assessment completion',
        unlocked: percentComplete >= 20,
      },
      {
        id: 'deepMatches',
        label: 'Deep-match tiers',
        requirement: '50% completion for richer pools',
        unlocked: percentComplete >= 50,
      },
      {
        id: 'voiceNotes',
        label: 'Voice notes',
        requirement: 'Exchange 6+ meaningful messages',
        unlocked: false,
      },
      {
        id: 'network',
        label: 'Add to network',
        requirement: 'Chat unlock + acceptance',
        unlocked: matchProfile?.match.status === 'accepted',
      },
      {
        id: 'groupChats',
        label: 'Group chats & events',
        requirement: 'Grow a strong local network',
        unlocked: false,
      },
    ];
  }, [percentComplete, matchProfile?.match.status]);

  if (!matchProfile) {
    return (
      <View style={[styles.screen, tw`items-center justify-center px-6`]}>
        <LinearGradient
          colors={['#030712', '#050816', '#0f172a']}
          style={StyleSheet.absoluteFill}
        />
        <Text style={tw`text-white/70 text-lg text-center`}>
          Match not found. Return to the list to refresh.
        </Text>
      </View>
    );
  }

  const tone = compatibilityTone(matchProfile.match.compatibility_score);

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(147,197,253,0.25)', 'transparent']}
        style={[styles.orb, { top: -80, right: -90 }]}
      />

      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 py-10`}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={tw`w-10 h-10 rounded-full bg-white/10 border border-white/20 items-center justify-center mb-6`}
        >
          <ArrowLeft size={20} color="#ffffff" />
        </TouchableOpacity>

        <GlassPanel tint="dark" containerClassName="mb-5">
          <View style={tw`items-center`}>
            {matchProfile.profile.photo_url ? (
              <Image
                source={{ uri: matchProfile.profile.photo_url }}
                style={styles.avatar}
              />
            ) : (
              <View style={styles.avatarFallback}>
                <Text style={tw`text-3xl text-white font-semibold`}>
                  {matchProfile.profile.name?.charAt(0) ?? '?'}
                </Text>
              </View>
            )}
            <Text style={tw`text-2xl font-bold text-white mt-4`}>
              {matchProfile.profile.name}
            </Text>
            <Text style={tw`text-white/70`}>
              {matchProfile.profile.location_name || 'Location hidden'}
            </Text>
            <View
              style={[
                styles.scoreBadge,
                { backgroundColor: `${tone.color}30` },
              ]}
            >
              <Text style={tw`text-white text-sm font-semibold`}>
                {matchProfile.match.compatibility_score}% · {tone.label}
              </Text>
            </View>
          </View>
        </GlassPanel>

        <GlassPanel tint="dark" containerClassName="mb-5">
          <Text style={tw`text-sm text-white/60 uppercase tracking-widest mb-2`}>
            Resonance Insights
          </Text>
          {matchProfile.insights?.map((insight) => (
            <View key={insight} style={tw`flex-row items-center mb-3`}>
              <View style={styles.dot} />
              <Text style={tw`text-white/75 text-base flex-1 ml-3 leading-6`}>
                {insight}
              </Text>
            </View>
          ))}
          {!matchProfile.insights?.length && (
            <Text style={tw`text-white/60 text-sm`}>
              Complete more categories to unlock richer insights.
            </Text>
          )}
        </GlassPanel>

        <GlassPanel tint="dark" containerClassName="mb-5">
          <Text style={tw`text-sm text-white/60 uppercase tracking-widest mb-2`}>
            Compatibility Preview
          </Text>
          {categoryBreakdown.length > 0 ? (
            categoryBreakdown.map((item) => (
              <CategoryScoreRow key={item.key} label={item.label} score={item.score} />
            ))
          ) : (
            <Text style={tw`text-sm text-white/70 leading-6`}>
              Trait breakdowns and category heatmaps will appear once both of you make more assessment progress.
            </Text>
          )}
        </GlassPanel>

        <GlassPanel tint="dark" containerClassName="mb-6">
          <Text style={tw`text-sm text-white/60 uppercase tracking-widest mb-2`}>
            Unlock Path
          </Text>
          {featureUnlocks.map((feature) => (
            <View key={feature.id} style={tw`flex-row items-center mb-3`}>
              <View
                style={[
                  styles.unlockDot,
                  { backgroundColor: feature.unlocked ? '#4ade80' : 'rgba(255,255,255,0.18)' },
                ]}
              />
              <View style={tw`flex-1 ml-3`}>
                <Text style={tw`text-white font-semibold`}>
                  {feature.label}
                </Text>
                <Text style={tw`text-white/60 text-sm`}>
                  {feature.unlocked ? 'Unlocked' : feature.requirement}
                </Text>
              </View>
            </View>
          ))}
          <Text style={tw`text-white/50 text-xs mt-2`}>
            Assessment progress: {percentComplete}%
          </Text>
        </GlassPanel>

        <View style={tw`flex-row gap-3 mb-3`}>
          <Button
            variant="outline"
            onPress={() => rejectMatch(matchProfile.match.id)}
            style={tw`flex-1`}
          >
            Pass
          </Button>
          <Button
            onPress={() => router.push(`/chat/${matchProfile.match.id}`)}
            style={tw`flex-1`}
          >
            Chat
          </Button>
        </View>
        <Button onPress={() => acceptMatch(matchProfile.match.id)} className="mt-2">
          Save Match
        </Button>
      </ScrollView>
    </View>
  );
}

type CategoryScoreProps = {
  label: string;
  score: number;
};

function CategoryScoreRow({ label, score }: CategoryScoreProps) {
  return (
    <View style={tw`mb-3`}>
      <View style={tw`flex-row justify-between items-center mb-1`}>
        <Text style={tw`text-white font-medium`}>
          {label}
        </Text>
        <Text style={tw`text-white/70 text-sm`}>
          {score}%
        </Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${Math.min(score, 100)}%` }]} />
      </View>
    </View>
  );
}

function formatCategoryLabel(value: string) {
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#030712',
  },
  orb: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 40,
  },
  avatarFallback: {
    width: 120,
    height: 120,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreBadge: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(147,197,253,0.2)',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#c4b5fd',
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'rgba(59,130,246,0.9)',
  },
  unlockDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
