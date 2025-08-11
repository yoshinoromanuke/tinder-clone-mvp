const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // パフォーマンス最適化設定
  experimental: {
    optimizePackageImports: ['lucide-react', '@supabase/supabase-js', 'clsx', 'tailwind-merge']
  },
  
  // 本番環境でのコンパイラ最適化
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // 画像最適化設定
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // セキュリティヘッダー
  poweredByHeader: false,
  
  // 圧縮有効化
  compress: true,
}

module.exports = withBundleAnalyzer(nextConfig)