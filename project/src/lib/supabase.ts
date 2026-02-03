import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// Create Supabase client with proper error handling
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Disable for offline mode
  },
});

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return supabaseUrl !== 'https://placeholder.supabase.co' &&
    supabaseAnonKey !== 'placeholder-key' &&
    supabaseUrl.includes('supabase.co');
};

export interface TypingSession {
  id?: string;
  session_key: string;
  wpm: number;
  accuracy: number;
  challenge_type: string;
  duration: number;
  code_snippet?: string;
  created_at?: string;
}

export interface PersonalBest {
  id?: string;
  session_key: string;
  best_wpm: number;
  best_accuracy: number;
  total_sessions: number;
  updated_at?: string;
}

export interface GhostData {
  id?: string;
  session_key: string;
  challenge_type: string;
  typing_data: KeypressData[];
  wpm: number;
  created_at?: string;
}

export interface KeypressData {
  char: string;
  timestamp: number;
  position: number;
}
