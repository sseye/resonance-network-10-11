import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Debug: Log environment variables
console.log('=== Supabase Configuration ===');
console.log('URL:', supabaseUrl);
console.log('Key (first 50 chars):', supabaseAnonKey.substring(0, 50) + '...');
console.log('Key length:', supabaseAnonKey.length);

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase configuration error:');
  console.error('URL:', supabaseUrl ? 'SET' : 'MISSING');
  console.error('Key:', supabaseAnonKey ? 'SET' : 'MISSING');
  throw new Error(
    'Supabase URL and Anon Key are required. Please check your .env file.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
