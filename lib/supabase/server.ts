import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/**
 * Cria o client do Supabase para uso no servidor.
 * Use em Server Components e Route Handlers.
 * cookies() é async no Next.js 15+.
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Ignorado em Server Components (sem acesso a Set-Cookie)
          }
        },
      },
    }
  )
}
