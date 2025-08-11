"use client"

import { Variants } from "framer-motion"

// Entrance Animations
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" }
  }
}

export const slideInFromBottom: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export const slideInFromLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.25, ease: "easeOut" }
  }
}

// Stagger Container
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// Interaction Animations
export const hoverScale = {
  whileHover: { 
    scale: 1.02,
    transition: { duration: 0.2, ease: "easeInOut" }
  },
  whileTap: { 
    scale: 0.98,
    transition: { duration: 0.1, ease: "easeInOut" }
  }
}

export const cardHover = {
  whileHover: { 
    y: -4,
    scale: 1.02,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: { duration: 0.25, ease: "easeOut" }
  }
}

export const buttonPress = {
  whileHover: { 
    scale: 1.02,
    transition: { duration: 0.2, ease: [0.4, 0.0, 0.2, 1] }
  },
  whileTap: { 
    scale: 0.98,
    transition: { duration: 0.1, ease: [0.4, 0.0, 0.2, 1] }
  }
}

// Data Visualization Animations
export const countUp = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 1.5, 
      ease: "easeOut",
      type: "spring",
      stiffness: 100
    }
  }
}

// Custom hook for reduced motion preference
export const useReducedMotion = () => {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// Viewport animation options
export const viewportOptions = {
  once: true,
  margin: "-100px"
}