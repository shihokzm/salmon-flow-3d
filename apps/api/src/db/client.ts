import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SECRET_KEY || '';

if (supabaseUrl === '' || supabaseKey === '') {
  throw new Error('Supabase URL or Key is not set in environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
