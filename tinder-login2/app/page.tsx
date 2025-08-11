'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'
import { HeroSection, FeaturesSection } from '@/components/sections'
import LoginModalNew from '@/components/sections/LoginModalNew'
import AuthDebugPanel from '@/components/dev/AuthDebugPanel'

export default function Home() {
  // ログインモーダルの状態管理
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  const handleLoginClick = () => {
    setIsLoginModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsLoginModalOpen(false)
  }

  // 新しいSupabase Auth統合ログインモーダルでは不要（内部で処理）

  return (
    <main className="min-h-screen bg-white">
      {/* ヘッダー */}
      <Header 
        onLoginClick={handleLoginClick}
        isLoginModalOpen={isLoginModalOpen}
      />

      {/* Supabase Auth統合ログインモーダル */}
      <LoginModalNew
        isOpen={isLoginModalOpen}
        onClose={handleCloseModal}
      />

      {/* Heroセクション */}
      <HeroSection onPhoneSubmit={(phone) => console.log('Phone submitted:', phone)} />

      {/* Featuresセクション */}
      <FeaturesSection />

      {/* 開発用認証デバッグパネル */}
      <AuthDebugPanel />
    </main>
  )
}