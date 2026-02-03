"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { RefreshCw } from "lucide-react"
import { Button } from  "../components/ui/Button"
import { JSX } from "react/jsx-runtime"
import { ChallengeType } from "./challenge-selector"

type Mode = "code" | "english"

interface TypingTerminalProps {
  mode: Mode
  targetCode?: string
  soundProfile?: string
  challengeType?: ChallengeType
  onStatsUpdate?: (
    newWpm: number,
    newAccuracy: number,
    newStreak: number
  ) => void
}


const codeSnippets = [
  {
    title: "Array mapping example",
    code: `const numbers = [1, 2, 3, 4, 5];const doubled = numbers.map(n => n * 2);console.log(doubled);`,
  },
  {
    title: "Async function example",
    code: `async function fetchData(url) {const response = await fetch(url);return response.json();}`,
  },
  {
    title: "Object destructuring",
    code: `const { name, age, city } = user;console.log(\`\${name} is \${age} years old\`);`,
  },
]

const englishSentences = [
  "The quick brown fox jumps over the lazy dog near the riverbank.",
  "Programming is the art of telling a computer what to do.",
  "Practice makes perfect when learning to type faster.",
  "JavaScript is a versatile language used for web development.",
]

function highlightCode(code: string, typedLength: number): JSX.Element[] {
  const elements: JSX.Element[] = []
  let i = 0

  const patterns: { regex: RegExp; className: string }[] = [
    { regex: /^(const|let|var|function|async|await|return|if|else|for|while)\b/, className: "syntax-keyword" },
    { regex: /^(['"`][^'"`]*['"`])/, className: "syntax-string" },
    { regex: /^(\d+)/, className: "syntax-number" },
    { regex: /^(\w+)(?=\()/, className: "syntax-function" },
    { regex: /^(\/\/.*)/, className: "syntax-comment" },
    { regex: /^([=+\-*/<>!&|.,;:(){}[\]])/, className: "syntax-operator" },
    { regex: /^(\s+)/, className: "" },
    { regex: /^(\w+)/, className: "" },
  ]

  while (i < code.length) {
    let matched = false

    for (const { regex, className } of patterns) {
      const match = code.slice(i).match(regex)
      if (match) {
        const text = match[0]
        const start = i
        const end = i + text.length

        for (let j = 0; j < text.length; j++) {
          const charIndex = start + j
          const char = text[j]
          const isTyped = charIndex < typedLength

          elements.push(
            <span
              key={charIndex}
              className={`${className} ${isTyped ? "opacity-40" : "opacity-100"}`}
            >
              {char}
            </span>
          )
        }

        i = end
        matched = true
        break
      }
    }

    if (!matched) {
      const isTyped = i < typedLength
      elements.push(
        <span key={i} className={isTyped ? "opacity-40" : "opacity-100"}>
          {code[i]}
        </span>
      )
      i++
    }
  }

  return elements
}

export function TypingTerminal({ mode }: TypingTerminalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [typed, setTyped] = useState("")
  const [startTime, setStartTime] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const currentContent = mode === "code" 
    ? codeSnippets[currentIndex % codeSnippets.length]
    : { title: "English Practice", code: englishSentences[currentIndex % englishSentences.length] }

  const text = mode === "code" ? currentContent.code : currentContent.code

  const handleNewChallenge = useCallback(() => {
    setCurrentIndex((prev) => prev + 1)
    setTyped("")
    setStartTime(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleNewChallenge()
        return
      }

      if (e.key === "Backspace") {
        setTyped((prev) => prev.slice(0, -1))
        return
      }

      if (e.key.length === 1) {
        if (!startTime) {
          setStartTime(Date.now())
        }

        const expectedChar = text[typed.length]
        if (e.key === expectedChar) {
          setTyped((prev) => prev + e.key)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [typed, text, startTime, handleNewChallenge])

  useEffect(() => {
    setTyped("")
    setStartTime(null)
  }, [mode])

  const isComplete = typed.length === text.length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="bg-tp-card border border-tp-border rounded-lg px-4 py-2">
          <span className="text-sm text-tp-accent">{currentContent.title}</span>
        </div>
        <Button
          onClick={handleNewChallenge}
          variant="outline"
          className="flex items-center gap-2 bg-tp-card border-tp-accent text-tp-accent hover:bg-tp-card-hover"
        >
          <RefreshCw className="w-4 h-4" />
          <span>New Challenge</span>
        </Button>
      </div>

      <div
        ref={containerRef}
        className="bg-tp-card border border-tp-border rounded-xl p-6 min-h-[200px] cursor-text focus:outline-none focus:ring-2 focus:ring-tp-accent"
        tabIndex={0}
      >
        <div className="font-mono text-lg leading-relaxed">
          {mode === "code" ? (
            <>
              {highlightCode(text, typed.length)}
              {!isComplete && (
                <span className="typing-cursor inline-block w-0.5 h-5 bg-tp-accent ml-0.5 align-middle" />
              )}
            </>
          ) : (
            <>
              {text.split("").map((char, index) => {
                const isTyped = index < typed.length
                return (
                  <span
                    key={index}
                    className={`text-tp-text ${isTyped ? "opacity-40" : "opacity-100"}`}
                  >
                    {char}
                  </span>
                )
              })}
              {!isComplete && (
                <span className="typing-cursor inline-block w-0.5 h-5 bg-tp-accent ml-0.5 align-middle" />
              )}
            </>
          )}
        </div>
        
        {isComplete && (
          <div className="mt-6 p-4 bg-tp-card-hover rounded-lg border border-tp-accent">
            <p className="text-tp-success font-medium">
              Complete! Press Escape or click New Challenge to continue.
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-tp-muted text-center">
        Click the terminal and start typing. Press Escape to skip.
      </p>
    </div>
  )
}
