import React, { useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import tw from 'twrnc';
import {
  Heart,
  Brain,
  Users,
  MessageCircle,
  Settings,
  ChevronRight,
  Lock,
} from 'lucide-react-native';

import { Button, GlassPanel } from '@/components/ui';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useAssessmentStore } from '@/src/stores/useAssessmentStore';
import { useMatchStore } from '@/src/stores/useMatchStore';
import type { AssessmentProgress } from '@/src/types';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user, profile, signOut } = useAuthStore();
  const progress = useAssessmentStore((state) => state.progress);
  const fetchAssessments = useAssessmentStore((state) => state.fetchAssessments);
  const matches = useMatchStore((state) => state.matches);
  const fetchMatches = useMatchStore((state) => state.fetchMatches);

  useEffect(() => {
    fetchAssessments();
    fetchMatches();
  }, [fetchAssessments, fetchMatches]);

  const progressStats = useMemo(() => {
    const progressArray = Object.values(progress || {}) as AssessmentProgress[];
    const totalQuestions = progressArray.reduce(
      (sum, category) => sum + (category?.total_questions ?? 0),
      0
    );
    const answeredQuestions = progressArray.reduce(
      (sum, category) => sum + (category?.answers_count ?? 0),
      0
    );
    const completedCategories = progressArray.filter(
      (category) => category?.completed
    ).length;

    const percentComplete =
      totalQuestions > 0
        ? Math.round((answeredQuestions / totalQuestions) * 100)
        : 0;

    return {
      totalQuestions,
      answeredQuestions,
      completedCategories,
      percentComplete,
    };
  }, [progress]);

  const matchesUnlocked = progressStats.percentComplete >= 20;
  const networkUnlocked = progressStats.percentComplete >= 85;
  const eventsUnlocked = progressStats.percentComplete >= 100;

  const matchTierLabel = useMemo(() => {
    const pct = progressStats.percentComplete;
    if (pct >= 75) return 'Deep compatibility matches unlocked';
    if (pct >= 50) return 'Standard match pool unlocked';
    if (pct >= 20) return 'Starter matches unlocked';
    return 'Complete assessments to unlock matches';
  }, [progressStats.percentComplete]);

  const handleSignOut = async () => {
    await signOut();
    router.replace('/welcome');
  };

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#050816', '#080a1a', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={['rgba(79,70,229,0.35)', 'transparent']}
        style={[styles.orb, { top: -80, right: -120, transform: [{ rotate: '25deg' }] }]}
      />
      <LinearGradient
        colors={['rgba(244,114,182,0.3)', 'transparent']}
        style={[styles.orb, { bottom: 140, left: -90 }]}
      />

      <ScrollView
        style={tw`flex-1`}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['rgba(15,23,42,0.95)', 'rgba(23,37,84,0.8)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 20 }]}
        >
          <View style={tw`flex-row items-center justify-between mb-6`}>
            <View style={tw`flex-1`}>
              <Text style={tw`text-white/80 text-sm mb-1`}>Welcome back,</Text>
              <Text style={tw`text-white text-2xl font-bold`}>
                {profile?.name || user?.email?.split('@')[0] || 'Friend'}
              </Text>
            </View>
            <TouchableOpacity
              style={tw`bg-white/15 rounded-full p-2`}
              onPress={handleSignOut}
            >
              <Settings size={22} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => router.push('/onboarding/profile-setup')}>
            <GlassPanel tint="dark" containerClassName="mb-4">
              <View style={tw`flex-row items-center`}>
                {profile?.photo_url ? (
                  <Image
                    source={{ uri: profile.photo_url }}
                    style={tw`w-14 h-14 rounded-full mr-4 bg-white/20`}
                  />
                ) : (
                  <View style={tw`w-14 h-14 rounded-full bg-white/15 items-center justify-center mr-4`}>
                    <Text style={tw`text-white text-xl font-semibold`}>
                      {(profile?.name || user?.email || '?')[0].toUpperCase()}
                    </Text>
                  </View>
                )}
                <View style={tw`flex-1`}>
                  <Text style={tw`text-white font-semibold text-lg`}>
                    {profile?.name || 'Complete your profile'}
                  </Text>
                  <Text style={tw`text-white/70 text-sm`}>
                    {profile?.location_name || 'Add a location to refine matches'}
                  </Text>
                </View>
                <ChevronRight size={18} color="#ffffff" />
              </View>
            </GlassPanel>
          </TouchableOpacity>
        </LinearGradient>

        <View style={tw`px-6 py-6`}>
            {progressStats.totalQuestions > 0 && (
            <GlassPanel tint="dark" containerClassName="mb-5">
              <View style={tw`flex-row items-center justify-between mb-4`}>
                <View>
                  <Text style={tw`text-sm text-white/70`}>
                    Assessment progress
                  </Text>
                  <Text style={tw`text-3xl font-bold text-white`}>
                    {progressStats.percentComplete}%
                  </Text>
                </View>
                <View style={tw`items-end`}>
                  <Text style={tw`text-xs uppercase text-white/40`}>
                    Categories
                  </Text>
                  <Text style={tw`text-base font-semibold text-white`}>
                    {progressStats.completedCategories} / 15
                  </Text>
                </View>
              </View>
              <View style={tw`h-2.5 rounded-full bg-white/15 overflow-hidden mb-3`}>
                <View
                  style={[
                    tw`h-full rounded-full`,
                    { width: `${progressStats.percentComplete}%`, backgroundColor: '#67e8f9' },
                  ]}
                />
              </View>
              <Text style={tw`text-xs text-white/60`}>
                {progressStats.answeredQuestions} of {progressStats.totalQuestions} answers saved
              </Text>
            </GlassPanel>
          )}

          <View style={tw`flex-row items-center justify-between mb-4`}>
            <Text style={tw`text-xl font-semibold text-white`}>Quick Actions</Text>
            <Text style={tw`text-xs uppercase tracking-widest text-white/40`}>
              Stay in flow
            </Text>
          </View>

          <QuickActionCard
            icon={<Brain color="#67e8f9" size={22} />}
            label="Take Assessment"
            description={
              progressStats.percentComplete > 0
                ? `You are ${progressStats.percentComplete}% complete`
                : 'Discover your personality across 15 categories'
            }
            onPress={() => router.push('/assessment')}
          />

          <QuickActionCard
            icon={<Heart color="#fb7185" size={22} />}
            label="Find Matches"
            description={
              matchesUnlocked
                ? `${matchTierLabel}. Complete more categories to expand your pool.`
                : 'Complete 20% of your assessment to unlock matches'
            }
            locked={!matchesUnlocked}
            onPress={() => {
              if (!matchesUnlocked) return;
              router.push('/matches');
            }}
          />

          <QuickActionCard
            icon={<Users color="#7dd3fc" size={22} />}
            label="My Network"
            description={
              networkUnlocked
                ? 'Network tools are almost here'
                : 'Reach 85% completion to unlock your personal network'
            }
            locked={!networkUnlocked}
            onPress={() => {
              if (!networkUnlocked) return;
              Alert.alert('Coming soon', 'Network management will arrive in Phase 5.');
            }}
          />

          <QuickActionCard
            icon={<MessageCircle color="#86efac" size={22} />}
            label="Community & Events"
            description={
              eventsUnlocked
                ? 'Group chats and events are coming soon'
                : 'Grow your local network to access events'
            }
            locked={!eventsUnlocked}
            onPress={() => {
              if (!eventsUnlocked) return;
              Alert.alert('Coming soon', 'Local events unlock is planned after launch.');
            }}
          />
          <GlassPanel tint="dark" containerClassName="mb-4">
            <Text style={tw`text-white text-lg font-semibold mb-3`}>
              Latest Connections
            </Text>
            {matches.slice(0, 2).map((match) => (
              <TouchableOpacity
                key={match.match.id}
                onPress={() => router.push(`/chat/${match.match.id}`)}
                style={tw`mb-3`}
              >
                <View style={tw`flex-row items-center`}>
                  <Image
                    source={{ uri: match.profile.photo_url }}
                    style={styles.previewAvatar}
                  />
                  <View style={tw`flex-1 ml-3`}>
                    <Text style={tw`text-white font-semibold`}>
                      {match.profile.name}
                    </Text>
                    <Text style={tw`text-white/60 text-xs`}>
                      {match.match.status === 'accepted' ? 'Ready to connect' : 'Waiting to chat'}
                    </Text>
                  </View>
                  <Text style={tw`text-indigo-200 text-xs`}>
                    Chat
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
            {matches.length === 0 && (
              <Text style={tw`text-white/60 text-sm`}>
                Once you unlock matches they’ll show up here.
              </Text>
            )}
          </GlassPanel>
        </View>

      </ScrollView>
    </View>
  );
}

type QuickActionCardProps = {
  icon: React.ReactNode;
  label: string;
  description: string;
  locked?: boolean;
  onPress: () => void;
};

function QuickActionCard({
  icon,
  label,
  description,
  locked = false,
  onPress,
}: QuickActionCardProps) {
  return (
    <Animated.View entering={FadeInDown.delay(locked ? 300 : 200).springify()}>
      <TouchableOpacity activeOpacity={locked ? 1 : 0.85} onPress={onPress}>
        <GlassPanel
          tint="dark"
          containerClassName={`mb-3 ${locked ? 'opacity-60' : ''}`}
        >
          <View style={tw`flex-row items-center`}>
            <View style={styles.iconBadge}>{icon}</View>
            <View style={tw`flex-1`}>
              <Text style={tw`text-base font-semibold text-white mb-1`}>
                {label}
              </Text>
              <Text style={tw`text-sm text-white/70`}>{description}</Text>
            </View>
            {locked ? (
              <Lock size={20} color="rgba(255,255,255,0.4)" />
            ) : (
              <ChevronRight size={20} color="rgba(255,255,255,0.7)" />
            )}
          </View>
        </GlassPanel>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050816',
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  orb: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
  },
  iconBadge: {
    borderRadius: 18,
    padding: 10,
    marginRight: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  previewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});
