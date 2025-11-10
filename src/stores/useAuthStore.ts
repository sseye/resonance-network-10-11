import { create } from 'zustand';
import { supabase } from '../services/supabase';
import type {
  AuthStore,
  AuthUser,
  UserProfile,
  Session,
  SignInData,
  SignUpData,
  ApiResponse,
} from '../types';

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  profile: null,
  session: null,
  loading: false,

  setUser: (user) => set({ user }),

  setProfile: (profile) => set({ profile }),

  signIn: async (data: SignInData): Promise<ApiResponse<Session>> => {
    try {
      set({ loading: true });

      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        return {
          success: false,
          error: {
            message: error.message,
            code: error.status?.toString(),
          },
        };
      }

      if (!authData.session || !authData.user) {
        return {
          success: false,
          error: { message: 'No session returned from sign in' },
        };
      }

      const session: Session = {
        access_token: authData.session.access_token,
        refresh_token: authData.session.refresh_token,
        expires_at: authData.session.expires_at || 0,
        user: {
          id: authData.user.id,
          email: authData.user.email || '',
          user_metadata: authData.user.user_metadata,
        },
      };

      set({
        user: session.user,
        session,
      });

      // Fetch user profile
      await get().fetchProfile();

      return {
        success: true,
        data: session,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    } finally {
      set({ loading: false });
    }
  },

  signUp: async (data: SignUpData): Promise<ApiResponse<Session>> => {
    try {
      set({ loading: true });

      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            name: data.name,
          },
        },
      });

      if (error) {
        return {
          success: false,
          error: {
            message: error.message,
            code: error.status?.toString(),
          },
        };
      }

      if (!authData.session || !authData.user) {
        return {
          success: false,
          error: { message: 'No session returned from sign up' },
        };
      }

      const session: Session = {
        access_token: authData.session.access_token,
        refresh_token: authData.session.refresh_token,
        expires_at: authData.session.expires_at || 0,
        user: {
          id: authData.user.id,
          email: authData.user.email || '',
          user_metadata: authData.user.user_metadata,
        },
      };

      set({
        user: session.user,
        session,
      });

      // Create user profile in database
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: authData.user.id,
          email: authData.user.email || '',
          name: data.name,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (profileError) {
        console.error('Error creating user profile:', profileError);
      }

      // Fetch the created profile
      await get().fetchProfile();

      return {
        success: true,
        data: session,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    try {
      set({ loading: true });
      await supabase.auth.signOut();
      set({
        user: null,
        profile: null,
        session: null,
      });
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      set({ loading: false });
    }
  },

  fetchProfile: async () => {
    try {
      const { user } = get();
      if (!user) return;

      set({ loading: true });

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
        return;
      }

      if (data) {
        set({ profile: data as UserProfile });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      set({ loading: false });
    }
  },

  updateProfile: async (
    profileData: Partial<UserProfile>
  ): Promise<ApiResponse<UserProfile>> => {
    try {
      const { user } = get();
      if (!user) {
        return {
          success: false,
          error: { message: 'No user logged in' },
        };
      }

      set({ loading: true });

      const { data, error } = await supabase
        .from('users')
        .update({
          ...profileData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: {
            message: error.message,
            code: error.code,
          },
        };
      }

      const updatedProfile = data as UserProfile;
      set({ profile: updatedProfile });

      return {
        success: true,
        data: updatedProfile,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    } finally {
      set({ loading: false });
    }
  },
}));

// Initialize auth state from stored session
supabase.auth.getSession().then(({ data: { session } }) => {
  if (session?.user) {
    useAuthStore.setState({
      user: {
        id: session.user.id,
        email: session.user.email || '',
        user_metadata: session.user.user_metadata,
      },
      session: {
        access_token: session.access_token,
        refresh_token: session.refresh_token,
        expires_at: session.expires_at || 0,
        user: {
          id: session.user.id,
          email: session.user.email || '',
          user_metadata: session.user.user_metadata,
        },
      },
    });

    // Fetch profile for logged in user
    useAuthStore.getState().fetchProfile();
  }
});

// Listen for auth state changes
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN' && session?.user) {
    useAuthStore.setState({
      user: {
        id: session.user.id,
        email: session.user.email || '',
        user_metadata: session.user.user_metadata,
      },
      session: {
        access_token: session.access_token,
        refresh_token: session.refresh_token,
        expires_at: session.expires_at || 0,
        user: {
          id: session.user.id,
          email: session.user.email || '',
          user_metadata: session.user.user_metadata,
        },
      },
    });

    useAuthStore.getState().fetchProfile();
  } else if (event === 'SIGNED_OUT') {
    useAuthStore.setState({
      user: null,
      profile: null,
      session: null,
    });
  }
});
