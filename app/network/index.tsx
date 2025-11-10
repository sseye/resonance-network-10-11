import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import tw from 'twrnc';

import { GlassPanel, Button } from '@/components/ui';
import { MatchCard } from '@/components/match/MatchCard';
import { useMatchStore } from '@/src/stores/useMatchStore';
import { useNetworkStore } from '@/src/stores/useNetworkStore';
import type { MatchProfile, NetworkMember } from '@/src/types';

export default function NetworkScreen() {
  const insets = useSafeAreaInsets();
  const matches = useMatchStore((state) => state.matches);
  const fetchMatches = useMatchStore((state) => state.fetchMatches);
  const connections = useNetworkStore((state) => state.connections);
  const fetchNetwork = useNetworkStore((state) => state.fetchNetwork);
  const removeConnection = useNetworkStore((state) => state.removeFromNetwork);
  const filters = useNetworkStore((state) => state.filters);
  const updateFilters = useNetworkStore((state) => state.updateFilters);
  const [search, setSearch] = useState(filters.search_query ?? '');

  useEffect(() => {
    if (matches.length === 0) {
      fetchMatches();
    }
    fetchNetwork();
  }, [matches.length, fetchMatches, fetchNetwork]);

  const acceptedConnections = useMemo(
    () =>
      connections
        .filter((connection) => {
          if (!search) return true;
          const name = connection.user.name?.toLowerCase() ?? '';
          const location = connection.user.location_name?.toLowerCase() ?? '';
          const term = search.toLowerCase();
          return name.includes(term) || location.includes(term);
        })
        .map(convertConnectionToMatchProfile),
    [connections, search]
  );

  const pendingMatches = useMemo(
    () => matches.filter((item) => item.match.status === 'pending'),
    [matches]
  );

  const networkCount = acceptedConnections.length;

  const unlocks = [
    {
      id: 'groupChats',
      label: 'Group chats',
      requirement: 'Reach 5 trusted connections',
      unlocked: networkCount >= 5,
    },
    {
      id: 'localEvents',
      label: 'Local events',
      requirement: 'Build 3+ local connections',
      unlocked: false,
    },
    {
      id: 'voiceCalls',
      label: 'Voice / video calls',
      requirement: 'Sustain deeper chats',
      unlocked: false,
    },
  ];

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(34,197,94,0.2)', 'transparent']}
        style={[styles.orb, { top: -80, left: -60 }]}
      />

      <ScrollView
        style={tw`flex-1`}
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
          <Text style={tw`text-white/70 text-xs uppercase tracking-widest`}>
            Inner circle
          </Text>
          <Text style={tw`text-white text-3xl font-bold mt-2`}>
            My Network
          </Text>
          <Text style={tw`text-white/60 mt-2`}>
            Connections you&rsquo;ve both invested in. Keep nurturing conversations to unlock more ways to collaborate.
          </Text>
        </View>

        <View style={tw`px-6 mt-4`}>
          <GlassPanel tint="dark" containerClassName="mb-5">
            <View style={tw`flex-row justify-between`}>
              <StatBlock label="Connections" value={networkCount.toString()} />
              <StatBlock label="Pending" value={pendingMatches.length.toString()} />
              <StatBlock label="Next unlock" value={networkCount >= 5 ? 'Events' : 'Group chats'} />
            </View>
          </GlassPanel>

          <GlassPanel tint="dark" containerClassName="mb-5">
            <Text style={tw`text-white/70 text-xs uppercase tracking-widest mb-2`}>
              Search network
            </Text>
            <TextInput
              value={search}
              onChangeText={(value) => {
                setSearch(value);
                updateFilters({ search_query: value });
              }}
              placeholder="Search by name or location"
              placeholderTextColor="rgba(255,255,255,0.5)"
              style={styles.searchInput}
            />
          </GlassPanel>

          {networkCount === 0 && (
            <GlassPanel tint="dark" containerClassName="mb-5">
              <Text style={tw`text-white text-lg font-semibold mb-2`}>
                No one in your network yet
              </Text>
              <Text style={tw`text-white/70 text-sm leading-6 mb-4`}>
                Keep chatting with your matches. Once both of you exchange a few meaningful messages and tap “Add to network”, they&rsquo;ll live here for quick access.
              </Text>
              <Button onPress={() => router.push('/matches')}>
                Explore Matches
              </Button>
            </GlassPanel>
          )}

          {acceptedConnections.map((match) => (
            <MatchCard
              key={match.match.id}
              match={match}
              footer={
                <View style={tw`flex-row gap-3 mt-4`}>
                  <TouchableOpacity
                    style={tw`flex-1 px-3 py-2 rounded-full border border-white/20 items-center`}
                    onPress={() => router.push(`/matches/${match.match.id}`)}
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      View Profile
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={tw`flex-1 px-3 py-2 rounded-full bg-indigo-500 items-center`}
                    onPress={() => router.push(`/chat/${match.match.id}`)}
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      Chat
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={tw`w-10 h-10 rounded-full border border-white/30 items-center justify-center`}
                    onPress={() =>
                      Alert.alert(
                        'Remove connection',
                        'Are you sure you want to remove this person from your network?',
                        [
                          { text: 'Cancel', style: 'cancel' },
                          {
                            text: 'Remove',
                            style: 'destructive',
                            onPress: () => removeConnection(match.match.id),
                          },
                        ]
                      )
                    }
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      ✕
                    </Text>
                  </TouchableOpacity>
                </View>
              }
            />
          ))}

          <GlassPanel tint="dark" containerClassName="mt-2">
            <Text style={tw`text-white/70 text-xs uppercase tracking-widest mb-3`}>
              Coming soon
            </Text>
            {unlocks.map((step) => (
              <View key={step.id} style={tw`flex-row items-center mb-3`}>
                <View
                  style={[
                    styles.unlockDot,
                    { backgroundColor: step.unlocked ? '#4ade80' : 'rgba(255,255,255,0.2)' },
                  ]}
                />
                <View style={tw`flex-1 ml-3`}>
                  <Text style={tw`text-white font-semibold`}>
                    {step.label}
                  </Text>
                  <Text style={tw`text-white/60 text-sm`}>
                    {step.unlocked ? 'Unlocked' : step.requirement}
                  </Text>
                </View>
              </View>
            ))}
            <Text style={tw`text-white/50 text-xs mt-2`}>
              Build steady conversations to unlock network superpowers.
            </Text>
          </GlassPanel>
        </View>
      </ScrollView>
    </View>
  );
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <View style={tw`items-start`}>
      <Text style={tw`text-white/60 text-xs uppercase tracking-widest`}>
        {label}
      </Text>
      <Text style={tw`text-white text-2xl font-bold mt-1`}>
        {value}
      </Text>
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
  header: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  unlockDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  searchInput: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
});

function convertConnectionToMatchProfile(connection: NetworkMember): MatchProfile {
  return {
    match: {
      id: connection.connection.id,
      user_id: connection.connection.user_id,
      matched_user_id: connection.connection.connection_id,
      compatibility_score: 72,
      category_scores: {},
      created_at: connection.connection.added_at,
      updated_at: connection.connection.added_at,
      status: 'accepted',
    },
    profile: connection.user,
    insights: [],
  };
}
