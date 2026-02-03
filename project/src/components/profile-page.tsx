"use client"

import { Code, Type } from "lucide-react"

type Mode = "code" | "english"

interface ModeToggleProps {
  mode: Mode
  onModeChange: (mode: Mode) => void
}

export function ProfilePage({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-tp-card border border-tp-border rounded-lg">
      <button
        onClick={() => onModeChange("code")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-all ${
          mode === "code"
            ? "bg-tp-accent text-tp-bg"
            : "text-tp-muted hover:text-tp-text"
        }`}
      >
        <Code className="w-4 h-4" />
        <span>Code</span>
      </button>
      <button
        onClick={() => onModeChange("english")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-all ${
          mode === "english"
            ? "bg-tp-accent text-tp-bg"
            : "text-tp-muted hover:text-tp-text"
        }`}
      >
        <Type className="w-4 h-4" />
        <span>English</span>
      </button>
    </div>
  )
}
