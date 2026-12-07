import type { SupabaseClient } from '@supabase/supabase-js'
import { supabase as generatedClient } from './client'
import type { AppDatabase } from './appDatabase'

// Cast at the app boundary instead of editing Supabase's generated types file.
export const supabase = generatedClient as unknown as SupabaseClient<AppDatabase>