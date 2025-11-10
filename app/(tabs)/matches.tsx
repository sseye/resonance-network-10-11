import React, { useMemo, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAssessmentStore } from '@/src/stores/useAssessmentStore';
import { useMatchStore } from '@/src/stores/useMatchStore';
import { MATCH_STATUS_LABELS } from '@/src/types';
import { Button, GlassPanel, MatchCard } from '@/components/ui';
import tw from 'twrnc';

export default function MatchesScreen() {
  const insets = useSafeAreaInsets();
  const progress = useAssessmentStore((state) => state.progress);
  const matches = useMatchStore((state) => state.matches);
  const loading = useMatchStore((state) => state.loading);
  const error = useMatchStore((state) => state.error);
  const fetchMatches = useMatchStore((state) => state.fetchMatches);
  const rejectMatch = useMatchStore((state) => state.rejectMatch);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted'>('all');

  const percentComplete = useMemo(() => {
    const items = Object.values(progress || {});
    const total = items.reduce((sum, category) => sum + (category?.total_questions ?? 0), 0);
    const answered = items.reduce((sum, category) => sum + (category?.answers_count ?? 0), 0);
    return total > 0 ? Math.round((answered / total) * 100) : 0;
  }, [progress]);

  const matchesUnlocked = percentComplete >= 20;

  const tierLabel = useMemo(() => {
    if (percentComplete >= 75) return 'Unlocking deep-match tiers';
    if (percentComplete >= 50) return 'More depth unlocks richer pools';
    if (percentComplete >= 20) return 'Starter matches unlocked';
    return 'Complete 20% to unlock starter matches';
  }, [percentComplete]);

  useEffect(() => {
    if (!matchesUnlocked || matches.length > 0) {
      return;
    }
    fetchMatches();
  }, [matchesUnlocked, matches.length, fetchMatches]);

  const filteredMatches = useMemo(() => {
    if (statusFilter === 'all') return matches;
    return matches.filter((item) => item.match.status === statusFilter);
  }, [matches, statusFilter]);

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(147,197,253,0.25)', 'transparent']}
        style={[styles.orb, { top: -80, right: -100 }]}
      />

      <ScrollView
        style={tw`flex-1`}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text style={tw`text-white/70 text-xs uppercase tracking-widest`}>
            Compatibility Preview
          </Text>
          <Text style={tw`text-white text-3xl font-bold mt-2`}>
            Matches
          </Text>
          <Text style={tw`text-white/60 mt-2`}>
            We’ll unlock full matching once you complete the assessment. Here’s a feel for what’s
            coming.
          </Text>
        </View>

        {!matchesUnlocked ? (
          <View style={tw`px-6 mt-4`}>
            <GlassPanel tint="dark" containerClassName="mb-4">
              <Text style={tw`text-white text-lg font-semibold mb-2`}>
                Keep going to unlock starter matches
              </Text>
              <Text style={tw`text-white/70 text-sm leading-6 mb-4`}>
                Complete at least 20% of your assessment to unlock real-time matches. You’re currently at{' '}
                <Text style={tw`text-white font-semibold`}>{percentComplete}%</Text>.
              </Text>
              <Button onPress={() => router.push('/assessment')}>
                <Text style={tw`text-white font-semibold`}>Back to Assessment</Text>
              </Button>
            </GlassPanel>
          </View>
        ) : (
          <View style={tw`px-6 mt-6 gap-4`}>
            <GlassPanel tint="dark">
              <View style={tw`mb-3`}>
                <Text style={tw`text-white text-base font-semibold`}>
                  Progress toward expanded matches
                </Text>
                <Text style={tw`text-white/60 text-sm`}>
                  {tierLabel}
                </Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min(percentComplete, 100)}%` }]} />
              </View>
              <View style={tw`flex-row justify-between mt-2`}>
                <Text style={tw`text-white/70 text-xs`}>
                  {percentComplete}% complete
                </Text>
                <Text style={tw`text-white/50 text-xs`}>
                  Next unlock at {percentComplete >= 75 ? 'full completion' : percentComplete >= 50 ? '75%' : '50%'}
                </Text>
              </View>
            </GlassPanel>

            {loading && (
              <GlassPanel tint="dark" containerClassName="mb-3">
                <Text style={tw`text-white/60`}>Loading curated matches...</Text>
              </GlassPanel>
            )}

            {!loading && error && (
              <GlassPanel tint="dark" containerClassName="mb-3">
                <Text style={tw`text-white/70 text-sm`}>
                  {error}
                </Text>
              </GlassPanel>
            )}

            <FilterChips
              active={statusFilter}
              onChange={setStatusFilter}
            />

            {filteredMatches.map((match) => (
              <MatchCard
                key={match.match.id}
                match={match}
                onPress={() => router.push(`/matches/${match.match.id}`)}
                footer={
                  <View style={tw`flex-row gap-3 mt-4`}>
                    {match.match.status === 'pending' && (
                      <TouchableOpacity
                        style={tw`flex-1 px-3 py-2 rounded-full bg-white/15 items-center`}
                        onPress={() => rejectMatch(match.match.id)}
                      >
                        <Text style={tw`text-white text-xs font-semibold`}>
                          Pass
                        </Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={tw`flex-1 px-3 py-2 rounded-full bg-indigo-500 items-center`}
                      onPress={() => router.push(`/chat/${match.match.id}`)}
                    >
                      <Text style={tw`text-white text-xs font-semibold`}>
                        Chat
                      </Text>
                    </TouchableOpacity>
                  </View>
                }
              />
            ))}

            {percentComplete >= 60 && (
              <GlassPanel tint="dark" containerClassName="mt-2">
                <Text style={tw`text-white text-lg font-semibold mb-2`}>
                  Ready for deeper insights?
                </Text>
                <Text style={tw`text-white/70 text-sm leading-6 mb-4`}>
                  You’ve unlocked enough assessment signal for compatibility breakdowns. Tap below and we’ll
                  notify you once enhanced reports go live.
                </Text>
                <Button
                  onPress={() =>
                    Alert.alert(
                      'Insights requested',
                      'We’ll prioritize deeper compatibility insights for your matches.'
                    )
                  }
                >
                  <Text style={tw`text-white font-semibold`}>Request Insights</Text>
                </Button>
              </GlassPanel>
            )}

            <SuggestionCarousel matches={matches} />

            <GlassPanel tint="dark" containerClassName="mb-10">
              <Text style={tw`text-white text-lg font-semibold mb-2`}>
                Expand your resonance
              </Text>
              <Text style={tw`text-white/70 text-sm leading-6 mb-4`}>
                Complete a few more categories to unlock richer match tiers, or review your connections in the network hub.
              </Text>
              <View style={tw`flex-row gap-3`}>
                <Button variant="outline" onPress={() => router.push('/assessment')} style={tw`flex-1`}>
                  Continue Assessment
                </Button>
                <Button onPress={() => router.push('/network')} style={tw`flex-1`}>
                  Go to Network
                </Button>
              </View>
            </GlassPanel>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#030712',
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  orb: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
  },
  scoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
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
});

type FilterProps = {
  active: 'all' | 'pending' | 'accepted';
  onChange: (value: 'all' | 'pending' | 'accepted') => void;
};

function FilterChips({ active, onChange }: FilterProps) {
  const chips: FilterProps['active'][] = ['all', 'pending', 'accepted'];
  const labels = {
    all: 'All',
    pending: 'New',
    accepted: 'Connected',
  };

  return (
    <View style={tw`flex-row gap-3`}>
      {chips.map((chip) => (
        <TouchableOpacity
          key={chip}
          onPress={() => onChange(chip)}
          style={[
            tw`px-4 py-2 rounded-full border`,
            active === chip
              ? tw`border-white bg-white/10`
              : tw`border-white/20`,
          ]}
        >
          <Text style={tw`${active === chip ? 'text-white' : 'text-white/70'} text-xs font-semibold`}>
            {labels[chip]}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function SuggestionCarousel({ matches }: { matches: ReturnType<typeof useMatchStore>['matches'] }) {
  const suggestions = matches.slice(0, 3);

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <GlassPanel tint="dark">
      <Text style={tw`text-white text-lg font-semibold mb-3`}>
        Suggested follow-ups
      </Text>
      {suggestions.map((match) => (
        <TouchableOpacity
          key={`suggestion-${match.match.id}`}
          onPress={() => router.push(`/chat/${match.match.id}`)}
          style={tw`flex-row items-center mb-3`}
        >
          <View style={tw`flex-1`}>
            <Text style={tw`text-white font-semibold`}>
              {match.profile.name}
            </Text>
            <Text style={tw`text-white/60 text-xs`}>
              {match.match.status === 'pending' ? 'Waiting to hear from you' : 'Keep the momentum going'}
            </Text>
          </View>
          <Text style={tw`text-indigo-200 text-xs`}>
            Chat
          </Text>
        </TouchableOpacity>
      ))}
    </GlassPanel>
  );
}
