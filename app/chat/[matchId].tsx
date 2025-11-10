import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, PlusCircle, Sparkles } from 'lucide-react-native';
import tw from 'twrnc';

import {
  useConversationStore,
  computeConversationStats,
  Message,
  MIN_MESSAGES_PER_PARTICIPANT,
} from '@/src/stores/useConversationStore';
import { useMatchStore } from '@/src/stores/useMatchStore';

const EMPTY_CONVERSATION: Message[] = [];

export default function ChatScreen() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const matches = useMatchStore((state) => state.matches);
  const matchProfile = matches.find((item) => item.match.id === matchId);

  const conversation =
    useConversationStore((state) =>
      matchId ? state.conversations[matchId] : undefined
    ) ?? EMPTY_CONVERSATION;
  const conversationStats = useMemo(
    () => computeConversationStats(conversation),
    [conversation]
  );
  const sendMessage = useConversationStore((state) => state.sendMessage);
  const canAddToNetwork = conversationStats.canAddToNetwork;
  const acceptMatch = useMatchStore((state) => state.acceptMatch);

  const [message, setMessage] = useState('');

  const alreadyInNetwork = matchProfile?.match.status === 'accepted';

  const handleSend = () => {
    if (!matchId || !message.trim()) return;
    sendMessage(matchId, message.trim());
    setMessage('');
  };

  const handleAddToNetwork = async () => {
    if (!matchId) return;

    if (alreadyInNetwork) {
      Alert.alert(
        'Already connected',
        `${matchProfile?.profile.name ?? 'This match'} is already in your network.`
      );
      return;
    }

    const result = await acceptMatch(matchId);
    if (result.success) {
      Alert.alert(
        'Added to Network',
        `${matchProfile?.profile.name ?? 'This match'} can now be found in your network.`
      );
    } else {
      Alert.alert(
        'Unable to add',
        result.error?.message ?? 'Please try again after a moment.'
      );
    }
  };

  const matchName = matchProfile?.profile.name || 'Match';
  const remainingPersonal = Math.max(
    MIN_MESSAGES_PER_PARTICIPANT - conversationStats.userMessages,
    0
  );
  const remainingPartner = Math.max(
    MIN_MESSAGES_PER_PARTICIPANT - conversationStats.matchMessages,
    0
  );

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#030712', '#050816', '#0f172a']}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={tw`flex-1`}
      >
        <ScrollView
          style={tw`flex-1 px-6 pt-12`}
          contentContainerStyle={tw`pb-32`}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={tw`w-10 h-10 rounded-full bg-white/10 border border-white/20 items-center justify-center mb-6`}
          >
            <ArrowLeft size={20} color="#ffffff" />
          </TouchableOpacity>

          <View style={tw`flex-row items-center justify-between mb-4`}>
            <Text style={tw`text-white text-2xl font-bold`}>
              {matchName}
            </Text>
          </View>

          {conversation.map((msg) => (
            <View
              key={msg.id}
              style={[
                tw`mb-3 px-4 py-3 rounded-3xl`,
                msg.sender === 'user'
                  ? tw`bg-indigo-500 self-end rounded-br-none`
                  : tw`bg-white/10 border border-white/10 self-start rounded-bl-none`,
              ]}
            >
              <Text style={tw`text-white`}>
                {msg.content}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.composer}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Message"
            placeholderTextColor="rgba(255,255,255,0.5)"
            style={styles.input}
          />
          <TouchableOpacity
            onPress={handleSend}
            style={tw`ml-3 w-10 h-10 rounded-full bg-indigo-500 items-center justify-center`}
          >
            <PlusCircle color="#ffffff" size={20} />
          </TouchableOpacity>
        </View>

        <View style={tw`px-6 pb-6`}>
          {!alreadyInNetwork && (
            <View style={tw`flex-row items-center justify-between mb-3`}>
              <View style={tw`flex-row items-center`}>
                <Sparkles color="rgba(255,255,255,0.8)" size={18} />
                <Text style={tw`text-white/70 text-xs ml-2`}>
                  {remainingPersonal > 0 || remainingPartner > 0
                    ? `Share ${remainingPersonal} more message${remainingPersonal === 1 ? '' : 's'} · Need ${remainingPartner} from them`
                    : 'Unlocked'}
                </Text>
              </View>
              <Text style={tw`text-white/50 text-xs`}>
                {conversationStats.total} total
              </Text>
            </View>
          )}
          <TouchableOpacity
            disabled={!canAddToNetwork || alreadyInNetwork}
            onPress={handleAddToNetwork}
            style={[
              tw`w-full py-3 rounded-full border`,
              alreadyInNetwork
                ? tw`border-emerald-400 bg-emerald-500/10`
                : canAddToNetwork
                ? tw`border-green-400 bg-white/10`
                : tw`border-white/15 bg-white/5`,
            ]}
          >
            <Text
              style={[
                tw`text-center font-semibold`,
                alreadyInNetwork
                  ? tw`text-emerald-200`
                  : canAddToNetwork
                  ? tw`text-green-200`
                  : tw`text-white/40`,
              ]}
            >
              {alreadyInNetwork ? 'In your network' : 'Add to network'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#030712',
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
});
