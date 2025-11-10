import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Brain, Target, Sparkles, Clock } from 'lucide-react-native';
import tw from 'twrnc';

import { Button, GlassPanel } from '../../components/ui';

const assessmentFeatures = [
  {
    icon: Brain,
    title: '15 Life Categories',
    description: 'Explore facets of your personality, values, and rhythms.',
  },
  {
    icon: Target,
    title: '150 Questions',
    description: 'Each category has 10 thoughtful prompts designed by experts.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Insights',
    description: 'Unlock a detailed resonance report tailored to you.',
  },
  {
    icon: Clock,
    title: '20–30 Minutes',
    description: 'Take your time. You can pause and resume whenever you like.',
  },
];

const categories = [
  'Love & Relationships',
  'Money & Values',
  'Purpose & Flow',
  'Mind & Emotion',
  'Social Energy',
  'Creativity',
  'Work Style',
  'Spirituality',
  'Physical Wellbeing',
  'Home & Environment',
  'Intellect',
  'Leadership',
  'Time Management',
  'Learning',
  'Legacy',
];

export default function AssessmentIntroScreen() {
  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(147,197,253,0.25)', 'transparent']}
        style={[styles.orb, { top: -70, right: -70 }]}
      />
      <LinearGradient
        colors={['rgba(248,113,113,0.25)', 'transparent']}
        style={[styles.orb, { bottom: -80, left: -60 }]}
      />

      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 py-12`}
        showsVerticalScrollIndicator={false}
      >
        <GlassPanel tint="dark" containerClassName="mb-6">
          <Text style={tw`text-xs uppercase tracking-widest text-white/60`}>
            Assessment
          </Text>
          <Text style={tw`text-3xl font-bold text-white mt-2 mb-2`}>
            Discover Yourself
          </Text>
          <Text style={tw`text-base text-white/75 leading-6`}>
            Take our comprehensive assessment to understand your personality and find people who
            truly resonate with you.
          </Text>
        </GlassPanel>

        <View style={tw`gap-4 mb-6`}>
          {assessmentFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <GlassPanel
                key={feature.title}
                tint="dark"
                containerClassName="mb-2"
              >
                <View style={tw`flex-row gap-4 items-center`}>
                  <View style={tw`w-12 h-12 rounded-2xl bg-white/10 items-center justify-center`}>
                    <Icon size={24} color="#a5b4fc" />
                  </View>
                  <View style={tw`flex-1`}>
                    <Text style={tw`text-base font-semibold text-white mb-1`}>
                      {feature.title}
                    </Text>
                    <Text style={tw`text-sm text-white/75`}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              </GlassPanel>
            );
          })}
        </View>

        <GlassPanel tint="dark" containerClassName="mb-6">
          <Text style={tw`text-sm font-semibold text-white mb-2`}>
            Why This Matters
          </Text>
          <Text style={tw`text-sm text-white/75 leading-6`}>
            The assessment helps us understand who you are at a deeper level, so we can connect you
            with people who share your values, interests, and outlook on life. The more authentic
            your answers, the better your matches will be.
          </Text>
        </GlassPanel>

        <GlassPanel tint="dark" containerClassName="mb-8">
          <Text style={tw`text-base font-semibold text-white mb-3`}>
            What You'll Explore
          </Text>
          <View style={tw`flex-row flex-wrap gap-2`}>
            {categories.map((category) => (
              <View
                key={category}
                style={tw`px-3 py-1.5 bg-white/10 rounded-full`}
              >
                <Text style={tw`text-xs text-white/75`}>
                  {category}
                </Text>
              </View>
            ))}
          </View>
        </GlassPanel>

        <View style={tw`gap-3`}>
          <Button onPress={() => router.push('/onboarding/profile-setup')}>
            <Text style={tw`text-white font-semibold text-base`}>
              Continue
            </Text>
          </Button>

          <Button variant="outline" onPress={() => router.push('/assessment')}>
            <Text style={tw`text-white font-semibold text-base`}>
              Start Assessment Now
            </Text>
          </Button>

          <Button variant="ghost" onPress={() => router.push('/(tabs)')}>
            <Text style={tw`text-white/70 font-semibold text-base`}>
              I'll Do This Later
            </Text>
          </Button>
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
  orb: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
  },
});
