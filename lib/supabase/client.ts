import { createBrowserClient } from '@supabase/ssr'

/**
 * Cria o client do Supabase para uso no browser.
 * Use em Client Components ('use client') e hooks.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
