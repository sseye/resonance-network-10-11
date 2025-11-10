import { create } from 'zustand';
import { nanoid } from 'nanoid/non-secure';

type Sender = 'user' | 'match';

export type Message = {
  id: string;
  sender: Sender;
  content: string;
  created_at: string;
};

export interface ConversationStats {
  total: number;
  userMessages: number;
  matchMessages: number;
  remainingForUser: number;
  remainingForMatch: number;
  canAddToNetwork: boolean;
}

type ConversationStore = {
  conversations: Record<string, Message[]>;
  getConversation: (matchId: string) => Message[];
  sendMessage: (matchId: string, content: string) => void;
  canAddToNetwork: (matchId: string) => boolean;
};

export const NETWORK_UNLOCK_THRESHOLD = 10;
export const MIN_MESSAGES_PER_PARTICIPANT = NETWORK_UNLOCK_THRESHOLD / 2;

const DEFAULT_STATS: ConversationStats = {
  total: 0,
  userMessages: 0,
  matchMessages: 0,
  remainingForUser: MIN_MESSAGES_PER_PARTICIPANT,
  remainingForMatch: MIN_MESSAGES_PER_PARTICIPANT,
  canAddToNetwork: false,
};

const buildStats = (messages: Message[]): ConversationStats => {
  const userMessages = messages.filter((msg) => msg.sender === 'user').length;
  const matchMessages = messages.filter((msg) => msg.sender === 'match').length;

  const remainingForUser = Math.max(
    MIN_MESSAGES_PER_PARTICIPANT - userMessages,
    0
  );
  const remainingForMatch = Math.max(
    MIN_MESSAGES_PER_PARTICIPANT - matchMessages,
    0
  );

  return {
    total: messages.length,
    userMessages,
    matchMessages,
    remainingForUser,
    remainingForMatch,
    canAddToNetwork:
      remainingForUser === 0 &&
      remainingForMatch === 0 &&
      messages.length >= NETWORK_UNLOCK_THRESHOLD,
  };
};

const MOCK_CONVERSATIONS: Record<string, Message[]> = {
  match_1: [
    {
      id: 'm1',
      sender: 'match',
      content: 'Hey! Loved your note about slow mornings.',
      created_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    },
    {
      id: 'm2',
      sender: 'user',
      content: 'Thanks! I get my best thinking done before noon.',
      created_at: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    },
  ],
};

export const useConversationStore = create<ConversationStore>((set, get) => ({
  conversations: MOCK_CONVERSATIONS,

  getConversation: (matchId) => {
    return get().conversations[matchId] ?? [];
  },

  sendMessage: (matchId, content) => {
    if (!content.trim()) return;
    const newMessage: Message = {
      id: nanoid(),
      sender: 'user',
      content,
      created_at: new Date().toISOString(),
    };

    set((state) => {
      const existing = state.conversations[matchId] ?? [];
      return {
        conversations: {
          ...state.conversations,
          [matchId]: [...existing, newMessage],
        },
      };
    });

    // Mock a match reply after a short delay to simulate a real conversation.
    setTimeout(() => {
      const reply: Message = {
        id: nanoid(),
        sender: 'match',
        content: 'Appreciate the share - what energizes you lately?',
        created_at: new Date().toISOString(),
      };

      set((state) => {
        const existing = state.conversations[matchId] ?? [];
        return {
          conversations: {
            ...state.conversations,
            [matchId]: [...existing, reply],
          },
        };
      });
    }, 1200);
  },

  canAddToNetwork: (matchId) => {
    if (!matchId) return false;
    const messages = get().conversations[matchId] ?? [];
    return buildStats(messages).canAddToNetwork;
  },
}));

export { DEFAULT_STATS as EMPTY_CONVERSATION_STATS };
export const computeConversationStats = (messages: Message[]): ConversationStats =>
  buildStats(messages);



