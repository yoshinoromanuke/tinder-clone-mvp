'use client'

import { useAuth } from '@/lib/auth/hooks'
import { useState } from 'react'

/**
 * 開発時の認証状態確認用デバッグパネル
 * 本番環境では表示されません
 */
export default function AuthDebugPanel() {
  const { user, session, isAuthenticated, isLoading, signOut } = useAuth()
  const [isExpanded, setIsExpanded] = useState(false)

  // 本番環境では何も表示しない
  if (process.env.NODE_ENV === 'production') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className={`bg-gray-800 text-white rounded-lg shadow-lg transition-all duration-300 ${
        isExpanded ? 'w-80 p-4' : 'w-12 h-12 p-2'
      }`}>
        
        {/* トグルボタン */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full h-full flex items-center justify-center hover:bg-gray-700 rounded transition-colors"
        >
          {isExpanded ? (
            <span className="text-xs">×</span>
          ) : (
            <span className="text-xs">🔐</span>
          )}
        </button>

        {/* 展開時の内容 */}
        {isExpanded && (
          <div className="mt-3 space-y-3">
            <div className="border-b border-gray-600 pb-2">
              <h3 className="text-sm font-bold text-yellow-300">🔐 Auth Debug</h3>
            </div>

            {/* 認証状態 */}
            <div className="space-y-1">
              <div className="text-xs">
                <span className="text-gray-400">Status:</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs ${
                  isLoading 
                    ? 'bg-yellow-600 text-yellow-100' 
                    : isAuthenticated 
                    ? 'bg-green-600 text-green-100'
                    : 'bg-red-600 text-red-100'
                }`}>
                  {isLoading ? 'Loading' : isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
                </span>
              </div>

              {/* 環境変数チェック */}
              <div className="text-xs">
                <span className="text-gray-400">Supabase:</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs ${
                  process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('your-project') 
                    ? 'bg-yellow-600 text-yellow-100'
                    : 'bg-green-600 text-green-100'
                }`}>
                  {process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('your-project') ? 'Not Configured' : 'Configured'}
                </span>
              </div>

              {/* SMS設定状態表示 */}
              <div className="text-xs">
                <span className="text-gray-400">SMS OTP:</span>
                <span className="ml-2 px-2 py-1 rounded text-xs bg-blue-600 text-blue-100">
                  Dashboard設定必要
                </span>
              </div>
            </div>

            {/* ユーザー情報 */}
            {user && (
              <div className="space-y-1">
                <div className="text-xs text-gray-400">User Info:</div>
                <div className="bg-gray-900 rounded p-2 text-xs">
                  <div><strong>ID:</strong> {user.id?.substring(0, 8)}...</div>
                  <div><strong>Email:</strong> {user.email}</div>
                  <div><strong>Provider:</strong> {user.app_metadata?.provider}</div>
                  {user.user_metadata?.full_name && (
                    <div><strong>Name:</strong> {user.user_metadata.full_name}</div>
                  )}
                </div>
              </div>
            )}

            {/* セッション情報 */}
            {session && (
              <div className="space-y-1">
                <div className="text-xs text-gray-400">Session:</div>
                <div className="bg-gray-900 rounded p-2 text-xs">
                  <div><strong>Token Type:</strong> {session.token_type}</div>
                  <div><strong>Expires:</strong> {new Date(session.expires_at! * 1000).toLocaleString()}</div>
                </div>
              </div>
            )}

            {/* アクションボタン */}
            <div className="space-y-2 pt-2 border-t border-gray-600">
              {isAuthenticated && (
                <button
                  onClick={signOut}
                  className="w-full bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs transition-colors"
                >
                  Sign Out
                </button>
              )}
              
              <div className="space-y-1">
                <a
                  href="/docs/setup-guide-supabase-oauth.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs text-center transition-colors"
                >
                  Google OAuth Setup
                </a>
                <a
                  href="/docs/setup-guide-supabase-sms.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-xs text-center transition-colors"
                >
                  SMS OTP Setup
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}