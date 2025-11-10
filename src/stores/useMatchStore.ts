import { create } from 'zustand';

import type {
  MatchStore,
  Match,
  MatchProfile,
  ApiResponse,
} from '../types';
import { MOCK_MATCHES } from '../features/matching/mockData';
import { supabase } from '../services/supabase';
import { addMatchToNetwork } from './useNetworkStore';

export const useMatchStore = create<MatchStore>((set, get) => ({
  matches: [],
  filters: {},
  loading: false,
  error: null,

  fetchMatches: async () => {
    set({ loading: true, error: null });
    try {
      const supabaseMatches = await loadMatchesFromSupabase();
      if (supabaseMatches && supabaseMatches.length > 0) {
        set({ matches: supabaseMatches });
      } else {
        // Fallback to mock data if Supabase returns nothing.
        await new Promise((resolve) => setTimeout(resolve, 300));
        set({ matches: MOCK_MATCHES });
      }
    } catch (error) {
      console.error('Failed to load matches', error);
      set({
        matches: MOCK_MATCHES,
        error:
          error instanceof Error
            ? error.message
            : 'Unable to load live matches. Showing demo data.',
      });
    } finally {
      set({ loading: false });
    }
  },

  updateFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  acceptMatch: async (matchId) => {
    const updated = updateMatchStatus(matchId, 'accepted');
    return updated
      ? { success: true, data: updated }
      : {
          success: false,
          error: { message: 'Match not found' },
        };
  },

  rejectMatch: async (matchId) => {
    const updated = updateMatchStatus(matchId, 'rejected');
    return updated
      ? { success: true, data: updated }
      : {
          success: false,
          error: { message: 'Match not found' },
        };
  },
}));

const updateMatchStatus = (
  matchId: string,
  status: Match['status']
): Match | undefined => {
  const { matches } = useMatchStore.getState();
  const matchProfile = matches.find(
    (item) => item.match.id === matchId
  );

  if (!matchProfile) return undefined;

  const updatedMatch: Match = {
    ...matchProfile.match,
    status,
    updated_at: new Date().toISOString(),
  };

  const updatedMatchProfile: MatchProfile = {
    ...matchProfile,
    match: updatedMatch,
  };

  const updatedMatches: MatchProfile[] = matches.map((item) =>
    item.match.id === matchId ? updatedMatchProfile : item
  );

  useMatchStore.setState({ matches: updatedMatches });
  if (status === 'accepted') {
    addMatchToNetwork(updatedMatchProfile);
  }
  return updatedMatch;
};

const loadMatchesFromSupabase = async (): Promise<MatchProfile[] | null> => {
  try {
    const { data, error } = await supabase
      .from('matches')
      .select(
        `
          id,
          created_at,
          user_id,
          matched_user_id,
          compatibility_score,
          category_scores,
          status,
          profiles:matched_user_id (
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
      console.warn('Supabase matches error:', error);
      return null;
    }

    if (!data) return null;

    return data.map((row) => ({
      match: {
        id: row.id,
        user_id: row.user_id,
        matched_user_id: row.matched_user_id,
        compatibility_score: row.compatibility_score,
        category_scores: row.category_scores ?? {},
        created_at: row.created_at ?? new Date().toISOString(),
        updated_at: row.created_at ?? new Date().toISOString(),
        status: row.status ?? 'pending',
      },
      profile: {
        id: row.profiles?.id ?? row.matched_user_id,
        email: row.profiles?.email ?? '',
        name: row.profiles?.name ?? 'New Member',
        photo_url: row.profiles?.photo_url,
        location_name: row.profiles?.location_name,
        assessment_completed: false,
        created_at: row.profiles?.created_at ?? new Date().toISOString(),
        updated_at: row.profiles?.updated_at ?? new Date().toISOString(),
      },
      insights: [],
    }));
  } catch (error) {
    console.warn('Unexpected matches fetch error:', error);
    return null;
  }
};
