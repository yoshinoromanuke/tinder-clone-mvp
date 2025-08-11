"use client"

import { motion, useMotionValue, useTransform, animate } from "framer-motion"
import { useEffect, useRef } from "react"
import { Card, CardContent, AnimatedSection } from "@/components/ui"
import { staggerContainer, slideInFromLeft, slideInFromRight, countUp } from "@/lib/animations"
import { TrendingUp, Award, Users, Building2, ArrowUpRight } from "lucide-react"

interface CountUpProps {
  from: number
  to: number
  duration?: number
  suffix?: string
}

function CountUp({ from, to, duration = 2, suffix = "" }: CountUpProps) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    const controls = animate(count, to, { duration })
    
    return controls.stop
  }, [count, to, duration])

  useEffect(() => {
    const unsubscribe = rounded.onChange((latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = latest.toString() + suffix
      }
    })
    
    return () => unsubscribe()
  }, [rounded, suffix])

  return <span ref={nodeRef} />
}

const metrics = [
  {
    id: 1,
    label: "支援企業数",
    value: 8,
    suffix: "社",
    description: "スタートアップから中小企業まで",
    icon: Building2,
    color: "text-blue-600"
  },
  {
    id: 2,
    label: "平均CVR向上",
    value: 13,
    suffix: "pt",
    description: "データドリブンな最適化で実現",
    icon: TrendingUp,
    color: "text-green-600"
  },
  {
    id: 3,
    label: "売上前年比",
    value: 200,
    suffix: "%",
    description: "持続的な成長を実現",
    icon: ArrowUpRight,
    color: "text-purple-600"
  },
  {
    id: 4,
    label: "事業売却実績",
    value: 2,
    suffix: "事業",
    description: "創業メンバーとして貢献",
    icon: Award,
    color: "text-orange-600"
  }
]

const caseStudies = [
  {
    id: 1,
    industry: "美容系プラットフォーム",
    challenge: "予約CVRの改善とユーザー体験の最適化",
    results: [
      "予約CVR 13pt向上",
      "売上前年比200%達成",
      "ユーザー満足度大幅改善"
    ],
    period: "6ヶ月間"
  },
  {
    id: 2,
    industry: "マッチングサービス",
    challenge: "課金CVRの向上とLTVの最大化",
    results: [
      "課金CVR 5pt向上",
      "LTV 10%向上",
      "リテンション率改善"
    ],
    period: "4ヶ月間"
  },
  {
    id: 3,
    industry: "EdTechユニコーン",
    challenge: "年間流通30億円規模のCMO業務",
    results: [
      "マーケティング戦略策定",
      "成長フレームワーク構築",
      "チーム体制の最適化"
    ],
    period: "24ヶ月間"
  }
]

export default function ResultsSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium mb-6">
            <Award className="w-4 h-4 mr-2" />
            実績・成果事例
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            データが証明する
            <span className="block text-green-600 mt-2">確かな成果</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            これまで支援した企業様で達成した具体的な成果をご紹介します。
            データドリブンなアプローチが生み出す確かな結果をご確認ください。
          </p>
        </AnimatedSection>

        {/* Metrics Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24"
        >
          {metrics.map((metric, index) => (
            <motion.div key={metric.id} variants={countUp}>
              <Card className="text-center p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0 space-y-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 ${metric.color}`}>
                    <metric.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className={`text-3xl md:text-4xl font-bold ${metric.color} mb-1`}>
                      <CountUp from={0} to={metric.value} suffix={metric.suffix} />
                    </div>
                    <div className="text-sm font-semibold text-gray-900 mb-2">
                      {metric.label}
                    </div>
                    <div className="text-xs text-gray-600">
                      {metric.description}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-12">
          <AnimatedSection className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              具体的な成果事例
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              様々な業界での実際の成果をご紹介します
            </p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                variants={index % 2 === 0 ? slideInFromLeft : slideInFromRight}
              >
                <Card className={`overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
                  index % 2 === 0 ? 'lg:ml-0 lg:mr-16' : 'lg:ml-16 lg:mr-0'
                }`}>
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          <span className="font-semibold text-blue-600 text-sm uppercase tracking-wide">
                            {study.industry}
                          </span>
                          <span className="text-sm text-gray-500">
                            支援期間: {study.period}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                          {study.challenge}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {study.results.map((result, resultIndex) => (
                            <motion.div
                              key={resultIndex}
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ delay: resultIndex * 0.1 }}
                              className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 text-center"
                            >
                              <div className="text-sm font-semibold text-gray-900">
                                {result}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                          <TrendingUp className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <AnimatedSection className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              あなたのビジネスでも同じような成果を
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              データドリブンなアプローチで、御社の課題に最適なソリューションをご提案いたします。
              まずは無料相談でお話をお聞かせください。
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              無料相談を申し込む
            </motion.button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}