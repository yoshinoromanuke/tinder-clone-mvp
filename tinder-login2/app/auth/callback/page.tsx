'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

/**
 * OAuth認証コールバック処理コンポーネント
 */
function AuthCallbackHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const handleAuthCallback = async () => {
      const supabase = createClient()

      try {
        // URLからcode（認証コード）を取得してセッション交換
        const { data, error } = await supabase.auth.exchangeCodeForSession(
          searchParams.get('code') || ''
        )

        if (error) {
          console.error('認証エラー:', error)
          setStatus('error')
          setMessage('認証に失敗しました。もう一度お試しください。')
          
          // 3秒後にホームページへリダイレクト
          setTimeout(() => {
            router.push('/')
          }, 3000)
          return
        }

        if (data.session) {
          setStatus('success')
          setMessage('認証が完了しました。ホームページに戻ります...')
          
          // 認証成功ログを記録
          try {
            await supabase
              .from('user_events')
              .insert({
                user_id: data.session.user.id,
                event_type: 'oauth_callback_success',
                event_data: {
                  provider: 'google',
                  redirect_from: 'callback_page'
                },
                created_at: new Date().toISOString(),
              })
          } catch (logError) {
            console.error('ログ記録エラー:', logError)
          }

          // 1秒後にホームページへリダイレクト
          setTimeout(() => {
            router.push('/')
          }, 1000)
        }
      } catch (error) {
        console.error('認証処理エラー:', error)
        setStatus('error')
        setMessage('認証処理中にエラーが発生しました。')
        
        setTimeout(() => {
          router.push('/')
        }, 3000)
      }
    }

    // URLにcodeパラメータがある場合のみ処理実行
    if (searchParams.get('code')) {
      handleAuthCallback()
    } else {
      // codeがない場合は直接アクセスとして扱う
      setStatus('error')
      setMessage('無効なアクセスです。ホームページに戻ります...')
      
      setTimeout(() => {
        router.push('/')
      }, 2000)
    }
  }, [searchParams, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-100">
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full mx-4">
        {status === 'loading' && (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">認証中...</h2>
            <p className="text-gray-600">しばらくお待ちください</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">認証完了！</h2>
            <p className="text-green-600">{message}</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-red-800 mb-2">認証エラー</h2>
            <p className="text-red-600">{message}</p>
          </>
        )}
      </div>
    </div>
  )
}

/**
 * OAuth認証コールバックページ（Suspense境界付き）
 */
export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-100">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full mx-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">読み込み中...</h2>
          <p className="text-gray-600">しばらくお待ちください</p>
        </div>
      </div>
    }>
      <AuthCallbackHandler />
    </Suspense>
  )
}