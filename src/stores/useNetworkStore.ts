import { create } from 'zustand';
import { nanoid } from 'nanoid/non-secure';

import type {
  NetworkStore,
  NetworkMember,
  NetworkConnection,
  MatchProfile,
} from '../types';
import { MOCK_MATCHES } from '../features/matching/mockData';
import { supabase } from '../services/supabase';

type InternalNetworkStore = NetworkStore & {
  addMatchProfile: (match: MatchProfile) => void;
};

function buildConnectionFromMatch(match: MatchProfile): NetworkMember {
  return {
    connection: {
      id: `conn_${match.match.id}`,
      user_id: match.match.user_id,
      connection_id: match.match.matched_user_id,
      added_at: new Date().toISOString(),
    },
    user: match.profile,
  };
}

const MOCK_CONNECTIONS: NetworkMember[] = MOCK_MATCHES.slice(0, 2).map(
  (match) => buildConnectionFromMatch(match)
);

export const useNetworkStore = create<InternalNetworkStore>((set, get) => ({
  connections: MOCK_CONNECTIONS,
  filters: {},
  loading: false,

  fetchNetwork: async () => {
    set({ loading: true });
    try {
      const supabaseConnections = await loadConnectionsFromSupabase();
      if (supabaseConnections) {
        set({ connections: supabaseConnections });
      }
    } catch (error) {
      console.warn('Network fetch failed, falling back to mock data', error);
      set({ connections: MOCK_CONNECTIONS });
    } finally {
      set({ loading: false });
    }
  },

  addToNetwork: async (userId) => {
    const existing = get().connections.find(
      (item) => item.user.id === userId
    );
    if (existing) {
      return { success: true, data: existing.connection };
    }

    const newConnection: NetworkConnection = {
      id: nanoid(),
      user_id: 'current-user',
      connection_id: userId,
      added_at: new Date().toISOString(),
    };

    set((state) => ({
      connections: [
        ...state.connections,
        {
          connection: newConnection,
          user: {
            id: userId,
            email: '',
            name: 'New Connection',
            assessment_completed: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
      ],
    }));

    // TODO: hit Supabase mutation once endpoint exists.
    return { success: true, data: newConnection };
  },

  removeFromNetwork: async (connectionId) => {
    set((state) => ({
      connections: state.connections.filter(
        (item) => item.connection.id !== connectionId
      ),
    }));
    // TODO: call Supabase deletion.
  },

  updateFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),

  addMatchProfile: (match) => {
    const alreadyExists = get().connections.some(
      (item) => item.user.id === match.profile.id
    );
    if (alreadyExists) return;
    const newConnection = buildConnectionFromMatch(match);
    set((state) => ({
      connections: [...state.connections, newConnection],
    }));
  },
}));

const loadConnectionsFromSupabase = async (): Promise<NetworkMember[] | null> => {
  try {
    const { data, error } = await supabase
      .from('network')
      .select(
        `
        id,
        user_id,
        connection_id,
        added_at,
        profiles:connection_id (
          id,
          email,
          name,
          photo_url,
          location_name,
          created_at,
          updated_at
        )
      `
      )
      .limit(20);

    if (error) {
      console.warn('Network supabase error', error);
      return null;
    }

    if (!data) return null;

    return data.map((row) => ({
      connection: {
        id: row.id,
        user_id: row.user_id,
        connection_id: row.connection_id,
        added_at: row.added_at ?? new Date().toISOString(),
      },
      user: {
        id: row.profiles?.id ?? row.connection_id,
        email: row.profiles?.email ?? '',
        name: row.profiles?.name ?? 'Resonance Member',
        photo_url: row.profiles?.photo_url,
        location_name: row.profiles?.location_name,
        assessment_completed: false,
        created_at: row.profiles?.created_at ?? new Date().toISOString(),
        updated_at: row.profiles?.updated_at ?? new Date().toISOString(),
      },
    }));
  } catch (error) {
    console.warn('Unexpected network fetch error', error);
    return null;
  }
};

export const addMatchToNetwork = (match: MatchProfile) => {
  useNetworkStore.getState().addMatchProfile(match);
};
