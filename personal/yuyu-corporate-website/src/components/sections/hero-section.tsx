"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button, AnimatedSection } from "@/components/ui"
import { staggerContainer, slideInFromBottom, fadeIn } from "@/lib/animations"
import { ChevronRight, BarChart3, Target, Zap } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden w-full">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMWY1ZjkiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJtMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [-20, -100],
                x: Math.sin(i) * 50
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 1
              }}
              style={{
                left: `${20 + (i * 5)}%`,
                top: `${60 + (i * 2)}%`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={fadeIn} className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium">
                <Zap className="w-4 h-4 mr-2" />
                データドリブンな成長支援
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <motion.span variants={slideInFromBottom} className="block">
                  AIを駆使した
                </motion.span>
                <motion.span variants={slideInFromBottom} className="block text-blue-600">
                  リサーチ業務で
                </motion.span>
                <motion.span variants={slideInFromBottom} className="block">
                  中小企業の成長を加速
                </motion.span>
              </h1>
            </motion.div>

            <motion.p 
              variants={slideInFromBottom}
              className="text-xl text-gray-600 leading-relaxed max-w-2xl"
            >
              0→1、1→10フェーズ専門の実行支援型グロースコンサルタントが、
              データドリブンなリサーチでビジネス成長を実現します。
            </motion.p>

            <motion.div 
              variants={slideInFromBottom}
              className="flex flex-col sm:flex-row gap-4"
            >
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
            </motion.div>

            <motion.div 
              variants={slideInFromBottom}
              className="flex items-center gap-8 pt-8 border-t border-gray-200"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">8社</div>
                <div className="text-sm text-gray-600">支援実績</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">200%</div>
                <div className="text-sm text-gray-600">平均売上向上</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">13pt</div>
                <div className="text-sm text-gray-600">CVR平均向上</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform rotate-1">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">AIリサーチ分析</h3>
                    <p className="text-sm text-gray-600">データドリブンな意思決定支援</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">市場分析完了率</span>
                    <span className="text-sm font-medium">95%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="bg-blue-600 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "95%" }}
                      transition={{ duration: 2, delay: 1 }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">成長戦略策定</span>
                    <span className="text-sm font-medium">88%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="bg-green-600 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "88%" }}
                      transition={{ duration: 2, delay: 1.2 }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <Target className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-700 font-medium">実行支援継続中</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-20"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}