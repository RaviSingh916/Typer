"use client"

import { Keyboard, Moon, Sun, Zap } from "lucide-react"
import { useTheme } from "../components/ui/theme-provider"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/DropdownMenu"

import { Button } from "../components/ui/Button"

const themes = [
  { value: "midnight" as const, label: "Midnight", icon: Moon },
  { value: "snow" as const, label: "Snow", icon: Sun },
  { value: "cyber" as const, label: "Cyber", icon: Zap },
]

export function Header() {
  const { theme, setTheme } = useTheme()
  const currentTheme = themes.find((t) => t.value === theme) || themes[0]
  const ThemeIcon = currentTheme.icon

  return (
    <header className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-tp-card border border-tp-border">
          <Keyboard className="w-5 h-5 text-tp-accent" />
        </div>
        <h1 className="text-2xl font-bold text-tp-text tracking-tight">TypePro</h1>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            className="flex items-center gap-2 px-4 py-2 bg-tp-card border-tp-border text-tp-text hover:bg-tp-card-hover"
          >
            <ThemeIcon className="w-4 h-4 text-tp-accent" />
            <span>{currentTheme.label}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="end" 
          className="bg-tp-card border-tp-border min-w-[140px]"
        >
          {themes.map((t) => {
            const Icon = t.icon
            return (
              <DropdownMenuItem
                key={t.value}
                onClick={() => setTheme(t.value)}
                className={`flex items-center gap-2 cursor-pointer text-tp-text hover:bg-tp-card-hover ${
                  theme === t.value ? "bg-tp-card-hover" : ""
                }`}
              >
                <Icon className="w-4 h-4 text-tp-accent" />
                <span>{t.label}</span>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
