"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button, Card, CardContent, AnimatedSection } from "@/components/ui"
import { slideInFromLeft, slideInFromRight, fadeIn } from "@/lib/animations"
import { GraduationCap, Briefcase, TrendingUp, Users, ChevronRight, Award, Building } from "lucide-react"

const achievements = [
  {
    icon: Building,
    title: "3つの事業立ち上げ",
    description: "創業メンバーとして0→1フェーズをリード",
    color: "text-blue-600"
  },
  {
    icon: Award,
    title: "2事業売却成功",
    description: "企業価値最大化と戦略的Exitを実現",
    color: "text-green-600"
  },
  {
    icon: TrendingUp,
    title: "年間流通30億円",
    description: "EdTechユニコーンでCMOとして実績",
    color: "text-purple-600"
  },
  {
    icon: Users,
    title: "8社支援実績",
    description: "スタートアップ〜中小企業の成長支援",
    color: "text-orange-600"
  }
]

const expertise = [
  "0→1フェーズの事業立ち上げ",
  "1→10フェーズの成長戦略", 
  "データドリブンなマーケティング",
  "SQL×スプレッドシート高速分析",
  "ARRRAモデルによる最適化",
  "AIを活用したリサーチ業務"
]

export default function RepresentativeSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium mb-6">
            <Users className="w-4 h-4 mr-2" />
            代表者プロフィール
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            豊富な実績と専門知識で
            <span className="block text-purple-600 mt-2">あなたのビジネスを支援</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Profile Image and Basic Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInFromLeft}
            className="text-center lg:text-left"
          >
            <div className="relative inline-block mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative w-64 h-64 mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-purple-100"
              >
                {/* Placeholder for profile image */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">柴</span>
                    </div>
                    <p className="text-sm text-gray-600">Professional Photo</p>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-30"
                />
              </motion.div>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-gray-900">
                柴田 吉史朗
                <span className="block text-lg text-blue-600 font-medium mt-2">
                  代表取締役 / グロースコンサルタント
                </span>
              </h3>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <span className="text-gray-600 font-medium">京都大学工学部卒</span>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                0→1、1→10フェーズ専門の実行支援型グロースコンサルタント。
                データドリブンなアプローチで中小企業の持続的成長を実現。
              </p>
            </div>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInFromRight}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 ${achievement.color}`}>
                        <achievement.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">
                          {achievement.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {achievement.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Expertise Section */}
        <AnimatedSection className="mb-16">
          <Card className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-0 shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  専門領域・得意分野
                </h3>
                <p className="text-gray-600">
                  幅広い経験と実績に基づく専門性で、あらゆるビジネス課題にアプローチ
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {expertise.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                      <span className="text-sm font-medium text-gray-700">
                        {skill}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Career Highlights */}
        <AnimatedSection>
          <Card className="bg-gradient-to-r from-gray-900 to-blue-900 text-white border-0 shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    キャリアハイライト
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1">創業メンバーとして3事業立ち上げ</h4>
                        <p className="text-blue-100 text-sm">0→1フェーズでの豊富な経験と実績</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1">2事業の戦略的売却を成功</h4>
                        <p className="text-blue-100 text-sm">企業価値最大化からExitまでを完遂</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1">EdTechユニコーンでCMO</h4>
                        <p className="text-blue-100 text-sm">年間流通30億円規模のマーケティング統括</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center lg:text-right">
                  <div className="inline-block space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white mb-2">15+</div>
                      <div className="text-blue-200 text-sm">年間の事業経験</div>
                    </div>
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
                      <Link href="/profile" className="group">
                        詳細プロフィールを見る
                        <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  )
}