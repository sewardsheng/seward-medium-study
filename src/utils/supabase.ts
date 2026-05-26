import { createClient } from '@supabase/supabase-js';

const { VITE_SUPABASE_PUBLIC_URL, VITE_SUPABASE_PROJECT_URL } = import.meta.env;

export const supabase = createClient(
    VITE_SUPABASE_PROJECT_URL,
    VITE_SUPABASE_PUBLIC_URL,
);
