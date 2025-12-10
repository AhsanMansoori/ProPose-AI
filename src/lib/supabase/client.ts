'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useMemo } from 'react';

let client: ReturnType<typeof createBrowserClient> | null = null;

export const createClient = () => {
  if (client) return client;
  
  client = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  
  return client;
};

// Hook for using Supabase client in components
export const useSupabase = () => {
  return useMemo(() => createClient(), []);
};
