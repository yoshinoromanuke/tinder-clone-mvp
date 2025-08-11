"use client"

import { motion, Variants } from "framer-motion"
import { ReactNode } from "react"
import { fadeIn, slideInFromBottom, viewportOptions } from "@/lib/animations"

interface AnimatedSectionProps {
  children: ReactNode
  variant?: "fadeIn" | "slideInFromBottom"
  className?: string
  delay?: number
}

const variants: Record<string, Variants> = {
  fadeIn,
  slideInFromBottom
}

export default function AnimatedSection({ 
  children, 
  variant = "fadeIn", 
  className = "",
  delay = 0
}: AnimatedSectionProps) {
  const animationVariant = {
    ...variants[variant],
    visible: {
      ...variants[variant].visible,
      transition: {
        ...variants[variant].visible?.transition,
        delay
      }
    }
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={animationVariant}
      className={className}
    >
      {children}
    </motion.div>
  )
}