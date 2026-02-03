"use client"

import { Zap, Target, Flame, Trophy } from "lucide-react"

interface StatsCardsProps {
  wpm: number
  accuracy: number
  streak: number
  best: number
}

export function StatsCards({ wpm, accuracy, streak, best }: StatsCardsProps) {
  const stats = [
    { label: "WPM", value: wpm, icon: Zap, color: "text-tp-accent" },
    { label: "ACCURACY", value: `${accuracy}%`, icon: Target, color: "text-tp-success" },
    { label: "STREAK", value: streak, icon: Flame, color: "text-tp-text" },
    { label: "BEST", value: best, icon: Trophy, color: "text-tp-keyword" },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="bg-tp-card border border-tp-border rounded-xl p-4 hover:bg-tp-card-hover"
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-4 h-4 text-tp-muted" />
              <span className="text-xs font-medium text-tp-muted uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
