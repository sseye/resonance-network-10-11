import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import tw from 'twrnc';

import type { MatchProfile } from '@/src/types';
import { GlassPanel } from '../ui/GlassPanel';
import { compatibilityTone } from '@/src/features/matching/mockData';

interface MatchCardProps {
  match: MatchProfile;
  onPress?: () => void;
  footer?: React.ReactNode;
}

export function MatchCard({ match, onPress, footer }: MatchCardProps) {
  const tone = compatibilityTone(match.match.compatibility_score);

  const CardWrapper = onPress ? TouchableOpacity : View;

  return (
    <CardWrapper activeOpacity={0.85} onPress={onPress}>
      <GlassPanel tint="dark" containerClassName="mb-3">
        <View style={tw`flex-row items-center mb-4`}>
          <Image
            source={{ uri: match.profile.photo_url }}
            style={styles.avatar}
          />
          <View style={tw`flex-1`}>
            <Text style={tw`text-white text-lg font-semibold`}>
              {match.profile.name}
            </Text>
            <Text style={tw`text-white/60 text-sm`}>
              {match.profile.location_name || 'Distance hidden'}
            </Text>
          </View>
          <View style={[styles.scoreBadge, { backgroundColor: `${tone.color}30` }]}>
            <Text style={tw`text-white text-xs font-semibold`}>
              {match.match.compatibility_score}%
            </Text>
          </View>
        </View>

        <Text style={tw`text-white/60 text-xs uppercase tracking-widest mb-2`}>
          {tone.label}
        </Text>

        {match.insights?.slice(0, 2).map((insight) => (
          <View key={insight} style={tw`flex-row items-center mb-2`}>
            <View style={styles.dot} />
            <Text style={tw`text-white/70 text-sm flex-1 ml-2`}>
              {insight}
            </Text>
          </View>
        ))}

        {footer}
      </GlassPanel>
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    marginRight: 16,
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
});
