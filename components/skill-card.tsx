"use client"

import { useState, useEffect } from "react"

interface SkillCardProps {
  name: string
  proficiency: number
  delay?: number
}

export default function SkillCard({ name, proficiency, delay = 0 }: SkillCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [displayProficiency, setDisplayProficiency] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay * 50)
    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (!isVisible) return

    let current = 0
    const increment = proficiency / 20
    const interval = setInterval(() => {
      current += increment
      if (current >= proficiency) {
        setDisplayProficiency(proficiency)
        clearInterval(interval)
      } else {
        setDisplayProficiency(Math.floor(current))
      }
    }, 30)

    return () => clearInterval(interval)
  }, [isVisible, proficiency])

  return (
    <div
      className={`p-6 bg-card border border-border rounded-xl hover:border-accent hover:shadow-lg transform hover:scale-105 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${delay * 50}ms` }}
    >
      <h3 className="font-semibold text-primary mb-4">{name}</h3>
      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-accent to-emerald-400 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${displayProficiency}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-3">{displayProficiency}% Proficiency</p>
    </div>
  )
}
