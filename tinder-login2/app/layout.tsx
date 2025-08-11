import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// フォント設定（Proxima Novaの代替としてInterを使用）
const inter = Inter({ subsets: ['latin'] })

// メタデータ設定
export const metadata: Metadata = {
  title: 'Tinder | デート、友達作り、出会い系',
  description: '55億以上のマッチ数を誇る、世界で最も人気のあるデートアプリ。新しい人と出会いましょう。',
  keywords: 'デート, 出会い, マッチング, Tinder',
  openGraph: {
    title: 'Tinder | デート、友達作り、出会い系',
    description: '55億以上のマッチ数を誇る、世界で最も人気のあるデートアプリ。',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>{children}</body>
    </html>
  )
}