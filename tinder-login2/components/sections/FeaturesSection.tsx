'use client'

import { Heart, Users, MessageCircle } from 'lucide-react'

// FeaturesSectionコンポーネントのprops定義
interface FeaturesSectionProps {
  className?: string
}

// 各機能の定義
const features = [
  {
    icon: Heart,
    title: "Swipe Right®",
    description: "Like someone? Swipe right. If they like you too, it's a match!",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "Match",
    description: "When you and someone else have liked each other, you'll get a match notification.",
    color: "text-blue-500"
  },
  {
    icon: MessageCircle,
    title: "Chat",
    description: "Start a conversation and get to know each other better.",
    color: "text-green-500"
  }
]

// Tinder公式デザインに準拠したFeaturesSection コンポーネント
const FeaturesSection: React.FC<FeaturesSectionProps> = ({ className = '' }) => {
  return (
    <section className={`py-20 bg-white ${className}`}>
      <div className="container-custom">
        {/* セクションタイトル */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your dating journey with these simple steps
          </p>
        </div>

        {/* 機能グリッド */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.title}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                {/* アイコン */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                    <IconComponent 
                      className={`w-10 h-10 ${feature.color}`}
                      aria-hidden="true"
                    />
                  </div>
                  {/* ステップ番号 - 適度な左寄せ配置 */}
                  <div className="absolute -top-2 left-6 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* タイトル */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>

                {/* 説明 */}
                <p className="text-gray-600 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* コールトゥアクション */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Ready to start your dating journey?
          </p>
          <div className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors duration-200">
            <span>Get started now</span>
            <svg 
              className="w-5 h-5 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M17 8l4 4m0 0l-4 4m4-4H3" 
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection