import {createClient} from '@supabase/supabase-js';
import {env} from './env.js';

export const supabase = env.supabaseUrl && env.supabaseSecretKey
  ? createClient(env.supabaseUrl, env.supabaseSecretKey)
  : null;