import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Heart, Shield, Clock, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import tw from 'twrnc';

import { Button, GlassPanel } from '../../components/ui';

const guidelines = [
  {
    icon: Heart,
    title: 'Authenticity First',
    description:
      'Be yourself. Resonance Network is about genuine connections, not performative networking.',
    color: '#f472b6',
  },
  {
    icon: Shield,
    title: 'Respect & Safety',
    description:
      'Treat others with kindness and respect. Report any behavior that makes you uncomfortable.',
    color: '#60a5fa',
  },
  {
    icon: Clock,
    title: 'Take Your Time',
    description:
      "Connect at your own pace. There's no pressure to respond immediately or meet in person.",
    color: '#34d399',
  },
  {
    icon: Users,
    title: 'Quality Over Quantity',
    description:
      'Focus on meaningful connections with people who truly resonate with you.',
    color: '#a78bfa',
  },
];

export default function GuidelinesScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentGuideline = guidelines[currentIndex];
  const Icon = currentGuideline.icon;

  const handleNext = () => {
    if (currentIndex < guidelines.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      router.push('/onboarding/assessment-intro');
    }
  };

  const handleSkip = () => {
    router.push('/onboarding/assessment-intro');
  };

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(37,99,235,0.25)', 'transparent']}
        style={[styles.orb, { top: -80, left: -70 }]}
      />
      <LinearGradient
        colors={['rgba(236,72,153,0.2)', 'transparent']}
        style={[styles.orb, { bottom: -70, right: -60 }]}
      />

      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 py-12 justify-between`}
        showsVerticalScrollIndicator={false}
      >
        <View style={tw`flex-row gap-2 mb-8`}>
          {guidelines.map((_, index) => (
            <View
              key={index}
              style={[
                tw`flex-1 h-1.5 rounded-full`,
                index === currentIndex
                  ? tw`bg-indigo-400`
                  : index < currentIndex
                  ? tw`bg-indigo-200`
                  : tw`bg-white/15`,
              ]}
            />
          ))}
        </View>

        <GlassPanel tint="dark" containerClassName="mb-6">
          <View style={tw`items-center`}>
            <View
              style={[
                tw`w-24 h-24 rounded-3xl items-center justify-center mb-6`,
                { backgroundColor: `${currentGuideline.color}22` },
              ]}
            >
              <Icon size={48} color="#ffffff" />
            </View>

            <Text style={tw`text-3xl font-bold text-white text-center mb-3`}>
              {currentGuideline.title}
            </Text>
            <Text style={tw`text-base text-white/75 text-center leading-6`}>
              {currentGuideline.description}
            </Text>
          </View>
        </GlassPanel>

        {currentIndex === guidelines.length - 1 && (
          <GlassPanel tint="dark" containerClassName="mb-4">
            <Text style={tw`text-sm text-white font-semibold mb-2`}>
              Remember
            </Text>
            <Text style={tw`text-sm text-white/70 leading-6`}>
              • You can always block or report users{'\n'}
              • Your profile is only visible to matches{'\n'}
              • You control who sees your location{'\n'}
              • Take breaks whenever you need to
            </Text>
          </GlassPanel>
        )}

        <View style={tw`gap-3`}>
          <Button onPress={handleNext}>
            <Text style={tw`text-white font-semibold text-base`}>
              {currentIndex === guidelines.length - 1 ? 'Get Started' : 'Next'}
            </Text>
          </Button>

          {currentIndex < guidelines.length - 1 && (
            <Button variant="ghost" onPress={handleSkip}>
              <Text style={tw`text-white/70 font-semibold text-base`}>
                Skip
              </Text>
            </Button>
          )}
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
