import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ljgbbfvtvdgyupgaleui.supabase.co';
const supabaseAnonKey = 'sb_publishable_Vq0K-jAln2JVrb8g77B5XQ_SHHujAIh';

let client: any = null;

try {
  client = createClient(supabaseUrl, supabaseAnonKey);
} catch (e) {
  console.error("Failed to initialize Supabase client", e);
}

export const supabase = client;
