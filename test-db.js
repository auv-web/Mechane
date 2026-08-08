import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://ljgbbfvtvdgyupgaleui.supabase.co', 'sb_publishable_Vq0K-jAln2JVrb8g77B5XQ_SHHujAIh');
async function test() {
  const { data, error } = await supabase.from('code_bits').select('*').limit(1);
  console.log(error || 'Success');
}
test();
