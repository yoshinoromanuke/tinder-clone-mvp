'use client'

import { useState } from 'react'
import { Button, Input } from '@/components/ui'

// HeroSectionコンポーネントのprops定義
interface HeroSectionProps {
  onPhoneSubmit: (phoneNumber: string) => void
}

// 日本の携帯電話番号バリデーション関数
const validateJapaneseMobile = (phone: string): boolean => {
  // 数字以外（ハイフン以外）が含まれている場合は無効
  if (!/^[\d-]+$/.test(phone)) {
    return false
  }
  
  // ハイフン区切りの場合は正しい形式かチェック
  if (phone.includes('-')) {
    // 090-1234-5678 または 080-1234-5678 または 070-1234-5678 の形式
    const hyphenPattern = /^(090|080|070)-\d{4}-\d{4}$/
    if (!hyphenPattern.test(phone)) {
      return false
    }
  }
  
  // ハイフンを削除して数字のみに
  const cleaned = phone.replace(/-/g, '')
  
  // 日本の携帯電話番号パターン（090, 080, 070で始まる11桁）
  const mobilePattern = /^(090|080|070)\d{8}$/
  
  return mobilePattern.test(cleaned)
}

// Tinder公式デザインに準拠したHeroSectionコンポーネント
const HeroSection: React.FC<HeroSectionProps> = ({ onPhoneSubmit }) => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // バリデーション
    if (!phoneNumber.trim()) {
      setError('電話番号を入力してください')
      return
    }
    
    if (!validateJapaneseMobile(phoneNumber)) {
      setError('正しい電話番号を入力してください')
      return
    }
    
    // エラーをクリア
    setError('')
    
    // 国際番号形式で送信（ハイフンを残したまま+81を追加）
    const internationalPhone = `+81${phoneNumber}`
    
    onPhoneSubmit(internationalPhone)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value)
    // 入力中はエラーをクリア
    if (error) {
      setError('')
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景デザイン */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-rose-50">
        {/* 装飾的な円形要素 */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-rose-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-pink-300/15 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-40 h-40 bg-primary/8 rounded-full blur-3xl animate-pulse delay-3000"></div>
        
        {/* ハート型の装飾 */}
        <div className="absolute top-32 right-1/4 text-primary/20 text-6xl animate-bounce">💕</div>
        <div className="absolute bottom-40 left-1/3 text-rose-300/30 text-4xl animate-bounce delay-1000">💝</div>
        
        {/* グラデーションオーバーレイ */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent"></div>
      </div>
      
      {/* メインコンテンツ */}
      <div className="container-custom relative z-10">
        <div className="text-center py-20 max-w-4xl mx-auto">
          {/* メインタイトル */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent leading-tight">
            素敵な出会いが、
            <br />
            ここから始まる。
          </h1>
          
          {/* サブタイトル */}
          <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
            550億回を超えるマッチング実績を誇る
            <br className="hidden sm:block" />
            世界最大級のマッチングアプリで、新しい人との出会いを見つけよう。
          </p>

          {/* 電話番号入力フォーム */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <div className="mb-6">
                <Input
                  type="tel"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  placeholder="090-1234-5678"
                  countryCode="+81"
                  error={error}
                  aria-label="電話番号を入力"
                />
              </div>

              {/* アカウント作成ボタン */}
              <Button
                type="submit"
                variant="primary"
                size="default"
                className="w-full shadow-lg hover:shadow-xl"
              >
                アカウントを作成する
              </Button>
            </form>
          </div>

          {/* 利用規約テキスト */}
          <p className="text-sm text-gray-600 mt-8 max-w-lg mx-auto leading-relaxed">
            「アカウントを作成する」をクリックすることで、{' '}
            <a href="#" className="text-primary hover:underline font-medium">
              利用規約
            </a>{' '}
            および{' '}
            <a href="#" className="text-primary hover:underline font-medium">
              プライバシーポリシー
            </a>
            に同意したものとみなします。
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection