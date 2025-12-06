import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Check if Supabase is configured
export const SUPABASE_CONFIGURED = !!(supabaseUrl && supabaseAnonKey);

// Create a dummy client if not configured (for development/demo mode)
const dummyUrl = 'https://dummy.supabase.co';
const dummyKey = 'dummy-key';

export const supabase = createClient(
  SUPABASE_CONFIGURED ? supabaseUrl : dummyUrl,
  SUPABASE_CONFIGURED ? supabaseAnonKey : dummyKey,
  {
    auth: {
      storage: AsyncStorage as any,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
