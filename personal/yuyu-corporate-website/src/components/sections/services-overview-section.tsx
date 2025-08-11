"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Card, CardContent, Button, AnimatedSection } from "@/components/ui"
import { staggerContainer, slideInFromBottom, cardHover } from "@/lib/animations"
import { Brain, TrendingUp, Users, ChevronRight, Zap, Target, BarChart3 } from "lucide-react"

const services = [
  {
    id: 1,
    title: "AIリサーチ業務受託",
    description: "AI技術を活用した効率的な市場調査、競合分析、顧客インサイト分析で、データドリブンな意思決定をサポートします。",
    icon: Brain,
    features: [
      "市場調査・競合分析",
      "顧客インサイト分析", 
      "AIを活用したデータ収集",
      "カスタマイズレポート作成"
    ],
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    id: 2,
    title: "戦略策定支援",
    description: "SQL×スプレッドシートによる高速データ分析とARRRAモデルを用いて、成長ドライバーを特定し最適な戦略を策定します。",
    icon: TrendingUp,
    features: [
      "SQL×スプレッドシートによる分析",
      "ARRRAモデルによるファネル最適化",
      "マジックナンバーの特定",
      "成長戦略の策定"
    ],
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50"
  },
  {
    id: 3,
    title: "実行支援コンサルティング",
    description: "週1〜3日の柔軟な支援体制で、戦略策定から実装まで一貫した支援を提供。PMF前後の各フェーズに最適化されたアプローチ。",
    icon: Users,
    features: [
      "週1〜3日の柔軟な支援",
      "戦略策定から実装まで一貫支援",
      "PMF前後フェーズ最適化",
      "継続的な成果モニタリング"
    ],
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50"
  }
]

export default function ServicesOverviewSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6">
            <Target className="w-4 h-4 mr-2" />
            提供サービス
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            3つの主要サービスで
            <span className="block text-blue-600 mt-2">ビジネス成長を実現</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            0→1、1→10フェーズに特化した包括的な支援により、
            中小企業の持続的な成長をデータドリブンにサポートします。
          </p>
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={slideInFromBottom}
              className="group"
            >
              <Card 
                animated={true} 
                className={`h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${service.bgColor}`}
              >
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {/* Icon */}
                    <div className="relative">
                      <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <motion.div
                        className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm"
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        <Zap className="w-3 h-3 text-yellow-500" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full`} />
                          <span className="text-sm text-gray-700 font-medium">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="pt-4"
                    >
                      <Link 
                        href="/services" 
                        className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
                      >
                        詳細を見る
                        <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <AnimatedSection className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 md:p-12">
            <div className="flex items-center justify-center gap-2 mb-6">
              <BarChart3 className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                まずは無料相談から
              </h3>
            </div>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              あなたのビジネス課題について、専門コンサルタントが無料でご相談をお受けします。
              データドリブンなアプローチで最適なソリューションをご提案いたします。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact" className="group">
                  無料相談を申し込む
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">
                  サービス詳細を見る
                </Link>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}