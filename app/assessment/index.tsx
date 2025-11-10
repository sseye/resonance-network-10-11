import React, { useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import tw from 'twrnc';
import {
  Activity,
  Book,
  Brain,
  Briefcase,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  Crown,
  GraduationCap,
  Heart,
  Home,
  Palette,
  RefreshCcw,
  Sparkles,
  Star,
  Users,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react-native';

import { Button, GlassPanel } from '@/components/ui';
import {
  ASSESSMENT_CATEGORY_META,
  ASSESSMENT_CATEGORY_ORDER,
  type AssessmentCategoryMeta,
} from '@/src/features/assessment/constants';
import type { AssessmentCategory } from '@/src/types';
import { useAssessmentStore } from '@/src/stores/useAssessmentStore';

const CATEGORY_ICON_MAP: Record<
  AssessmentCategoryMeta['icon'],
  LucideIcon
> = {
  heart: Heart,
  coins: Coins,
  sparkles: Sparkles,
  brain: Brain,
  users: Users,
  palette: Palette,
  briefcase: Briefcase,
  compass: Compass,
  activity: Activity,
  home: Home,
  book: Book,
  crown: Crown,
  clock: Clock,
  graduationCap: GraduationCap,
  star: Star,
};

export default function AssessmentOverviewScreen() {
  const insets = useSafeAreaInsets();
  const progress = useAssessmentStore((state) => state.progress);
  const fetchAssessments = useAssessmentStore(
    (state) => state.fetchAssessments
  );
  const loading = useAssessmentStore((state) => state.loading);
  const setCurrentCategory = useAssessmentStore(
    (state) => state.setCurrentCategory
  );

  useEffect(() => {
    fetchAssessments();
  }, [fetchAssessments]);

  const totalCategories = ASSESSMENT_CATEGORY_ORDER.length;
  const completedCategories = ASSESSMENT_CATEGORY_ORDER.filter(
    (category) => progress[category]?.completed
  ).length;
  const answeredQuestions = ASSESSMENT_CATEGORY_ORDER.reduce(
    (sum, category) => sum + (progress[category]?.answers_count ?? 0),
    0
  );
  const totalQuestions = ASSESSMENT_CATEGORY_ORDER.reduce(
    (sum, category) => sum + (progress[category]?.total_questions ?? 0),
    0
  );
  const percentComplete =
    totalQuestions > 0
      ? Math.round((answeredQuestions / totalQuestions) * 100)
      : 0;
  const nextCategory =
    ASSESSMENT_CATEGORY_ORDER.find(
      (category) => !progress[category]?.completed
    ) ?? ASSESSMENT_CATEGORY_ORDER[0];

  const handleCategoryPress = (category: AssessmentCategory) => {
    setCurrentCategory(category);
    router.push({
      pathname: '/assessment/[category]',
      params: { category },
    });
  };

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#040b1f', '#0b1f3a']}
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={['rgba(125,211,252,0.25)', 'transparent']}
        style={[styles.orb, { top: -60, left: -60 }]}
      />
      <LinearGradient
        colors={['rgba(244,114,182,0.2)', 'transparent']}
        style={[styles.orb, { bottom: 40, right: -80 }]}
      />

      <ScrollView
        style={tw`flex-1`}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['rgba(15,23,42,0.95)', 'rgba(22,63,128,0.75)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 20 }]}
        >
          <View style={tw`flex-row items-center justify-between mb-6`}>
            <View style={tw`flex-1`}>
              <Text style={tw`text-white/70 text-sm uppercase tracking-widest`}>
                Resonance Assessment Journey
              </Text>
              <Text style={tw`text-white text-3xl font-bold mt-1`}>
                Track your resonance map
              </Text>
              <Text style={tw`text-white/60 mt-2`}>
                Gain deeper insights to unlock meaningful matches.
              </Text>
            </View>
            <TouchableOpacity
              onPress={fetchAssessments}
              style={tw`w-11 h-11 rounded-full bg-white/15 items-center justify-center ml-4`}
            >
              <RefreshCcw color="#ffffff" size={20} />
            </TouchableOpacity>
          </View>

          <GlassPanel tint="dark">
            <View style={tw`flex-row items-center justify-between`}>
              <View>
                <Text style={tw`text-white/70 text-sm`}>
                  Completed categories
                </Text>
                <Text style={tw`text-white text-4xl font-bold`}>
                  {completedCategories} / {totalCategories}
                </Text>
              </View>
              <View style={tw`items-end`}>
                <Text style={tw`text-white/50 text-xs uppercase`}>
                  Progress
                </Text>
                <Text style={tw`text-white font-semibold text-lg`}>
                  {percentComplete}%
                </Text>
              </View>
            </View>
            <View style={tw`h-2 rounded-full bg-white/15 overflow-hidden mt-4`}>
              <View
                style={[
                  tw`h-full rounded-full`,
                  { width: `${percentComplete}%`, backgroundColor: '#a5b4fc' },
                ]}
              />
            </View>
            <View style={tw`flex-row items-center justify-between mt-3`}>
              <Text style={tw`text-white/60 text-xs`}>
                {answeredQuestions} / {totalQuestions} answers saved
              </Text>
              <Button
                variant="outline"
                onPress={() => handleCategoryPress(nextCategory)}
                className="border-white/40"
              >
                <Text style={tw`text-white font-semibold text-sm`}>
                  Resume {ASSESSMENT_CATEGORY_META[nextCategory].title}
                </Text>
              </Button>
            </View>
          </GlassPanel>
        </LinearGradient>

        <View style={tw`px-6 mt-6`}>
          {ASSESSMENT_CATEGORY_ORDER.map((category) => {
            const meta = ASSESSMENT_CATEGORY_META[category];
            const Icon = CATEGORY_ICON_MAP[meta.icon];
            const categoryProgress = progress[category];
            const answered = categoryProgress?.answers_count ?? 0;
            const total = categoryProgress?.total_questions ?? 0;
            const percent =
              total > 0 ? Math.round((answered / total) * 100) : 0;

            let statusLabel = 'Not started';
            let badgeStyle = styles.badgeNeutral;

            if (categoryProgress?.completed) {
              statusLabel = 'Complete';
              badgeStyle = styles.badgeComplete;
            } else if (answered > 0) {
              statusLabel = 'In progress';
              badgeStyle = styles.badgeProgress;
            }

            return (
              <TouchableOpacity
                key={category}
                onPress={() => handleCategoryPress(category)}
                activeOpacity={0.85}
                style={tw`mb-4`}
              >
                <GlassPanel tint="dark">
                  <View style={tw`flex-row items-center mb-3`}>
                    <View
                      style={[
                        styles.iconBadge,
                        { backgroundColor: `${meta.gradient[0]}30` },
                      ]}
                    >
                      <Icon color="#ffffff" size={20} />
                    </View>

                    <View style={tw`flex-1`}>
                      <View style={tw`flex-row items-center justify-between`}>
                        <Text style={tw`text-white text-base font-semibold`}>
                          {meta.title}
                        </Text>
                        <View style={badgeStyle}>
                          <Text style={tw`text-[10px] text-white uppercase`}>
                            {statusLabel}
                          </Text>
                        </View>
                      </View>
                      <Text style={tw`text-white/60 text-sm`}>
                        {meta.subtitle}
                      </Text>
                    </View>

                    <ChevronRight color="rgba(255,255,255,0.6)" size={18} />
                  </View>

                  <View style={tw`mb-3`}>
                    <View style={tw`flex-row justify-between mb-1`}>
                      <Text style={tw`text-white/60 text-xs`}>
                        {answered} of {total} answered
                      </Text>
                      <Text style={tw`text-white/40 text-xs`}>{percent}%</Text>
                    </View>
                    <View style={tw`h-1.5 rounded-full bg-white/10 overflow-hidden`}>
                      <View
                        style={[
                          tw`h-full rounded-full`,
                          { width: `${percent}%`, backgroundColor: meta.gradient[0] },
                        ]}
                      />
                    </View>
                  </View>

                  <View style={tw`flex-row flex-wrap gap-2`}>
                    {meta.traits.map((trait) => (
                      <View
                        key={trait}
                        style={tw`px-2 py-1 rounded-full bg-white/10`}
                      >
                        <Text style={tw`text-[11px] text-white/70`}>
                          {trait}
                        </Text>
                      </View>
                    ))}
                  </View>
                </GlassPanel>
              </TouchableOpacity>
            );
          })}

          <View style={tw`mt-6`}>
            <GlassPanel tint="dark">
              <Text style={tw`text-white text-lg font-semibold mb-2`}>
                Why finish the journey?
              </Text>
              <Text style={tw`text-white/70 text-sm leading-6 mb-4`}>
                Completing all categories sharpens compatibility scores, unlocks matches faster, and
                reveals deeper insights about your network.
              </Text>
              <Button onPress={() => router.push('/assessment')}>
                <Text style={tw`text-white font-semibold`}>
                  Continue Assessment
                </Text>
              </Button>
            </GlassPanel>
          </View>
        </View>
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
    paddingBottom: 32,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  orb: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  badgeNeutral: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  badgeProgress: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(251,191,36,0.35)',
  },
  badgeComplete: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(16,185,129,0.4)',
  },
});
