import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// サーバーサイド用のSupabaseクライアント設定
export function createClient() {
  const cookieStore = cookies()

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
            // Server Component内での`setAll`呼び出しは無視
            // Middlewareまたはサーバーアクションで設定される
          }
        },
      },
    }
  )
}