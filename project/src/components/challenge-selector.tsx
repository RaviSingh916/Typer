"use client"

import { Code, FileCode, Bug } from "lucide-react"

export type ChallengeType = "simple" | "advanced" | "fix"

interface ChallengeSelectorProps {
  selected: ChallengeType
  onSelect: (type: ChallengeType) => void
}

const challenges = [
  { value: "simple" as const, label: "Simple Code", icon: Code },
  { value: "advanced" as const, label: "Advanced Code", icon: FileCode },
  { value: "fix" as const, label: "Fix Broken Code", icon: Bug },
]

export function ChallengeSelector({ selected, onSelect }: ChallengeSelectorProps) {
  return (
    <div className="bg-tp-card border border-tp-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Code className="w-4 h-4 text-tp-muted" />
        <span className="text-xs font-medium text-tp-muted uppercase tracking-wider">
          CHALLENGE TYPE
        </span>
      </div>
      <div className="flex gap-2">
        {challenges.map((challenge) => {
          const Icon = challenge.icon
          const isSelected = selected === challenge.value
          return (
            <button
              key={challenge.value}
              onClick={() => onSelect(challenge.value)}
              className={`flex flex-col items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                isSelected
                  ? "bg-tp-card-hover border-2 border-tp-accent text-tp-accent"
                  : "bg-transparent border-2 border-transparent text-tp-muted hover:text-tp-text hover:bg-tp-card-hover"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{challenge.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
