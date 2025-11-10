import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Users, Sparkles } from 'lucide-react-native';
import { router } from 'expo-router';
import tw from 'twrnc';

import { Button, GlassPanel } from '../components/ui';

export default function WelcomeScreen() {
  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(79,70,229,0.35)', 'transparent']}
        style={[styles.orb, { top: -80, right: -80 }]}
      />
      <LinearGradient
        colors={['rgba(236,72,153,0.3)', 'transparent']}
        style={[styles.orb, { bottom: -60, left: -80 }]}
      />

      <ScrollView
        contentContainerStyle={tw`flex-1 px-6 py-12 justify-between`}
        showsVerticalScrollIndicator={false}
      >
        <View style={tw`items-center mt-16`}>
          <LinearGradient
            colors={['#fcd34d', '#fb7185']}
            style={tw`w-20 h-20 rounded-full items-center justify-center mb-6 shadow-lg`}
          >
            <Heart size={40} color="#ffffff" />
          </LinearGradient>

          <Text style={tw`text-4xl font-bold text-white text-center mb-3`}>
            Resonance Network
          </Text>

          <Text style={tw`text-lg text-white/80 text-center max-w-sm`}>
            Find your people through authentic connection
          </Text>
        </View>

        <View style={tw`gap-6 my-8`}>
          <FeatureCard
            icon={<Sparkles size={24} color="#ffffff" />}
            title="Deep Understanding"
            description="Personalized assessments reveal your values, pace, and relational style."
          />

          <FeatureCard
            icon={<Users size={24} color="#ffffff" />}
            title="Smart Matching"
            description="Compatibility scores focus on what truly matters, not performative profiles."
          />

          <FeatureCard
            icon={<Heart size={24} color="#ffffff" />}
            title="Authentic Connection"
            description="Move at your own tempo, with spaces designed for introverts."
          />
        </View>

        <View style={tw`gap-3 mb-8`}>
          <Button onPress={() => router.push('/auth/sign-up')} style={tw`bg-white`}>
            <Text style={tw`text-indigo-600 font-semibold text-base`}>
              Get Started
            </Text>
          </Button>

          <Button variant="ghost" onPress={() => router.push('/auth/sign-in')}>
            <Text style={tw`text-white font-semibold text-base`}>
              Already have an account? Sign In
            </Text>
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
        <GlassPanel tint="dark" containerClassName="mb-6">
      <View style={tw`flex-row gap-4 items-center`}>
        <View style={tw`w-12 h-12 rounded-2xl bg-white/10 items-center justify-center`}>
          {icon}
        </View>
        <View style={tw`flex-1`}>
          <Text style={tw`text-lg font-semibold text-white mb-1`}>
            {title}
          </Text>
          <Text style={tw`text-sm text-white/75`}>
            {description}
          </Text>
        </View>
      </View>
    </GlassPanel>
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
