"use client"

import { useState, createContext, useContext, ReactNode } from "react"

import { Header } from '../components/Header'
import { StatsCards } from "../components/Stats-cards"
import { ChallengeSelector } from "../components/challenge-selector"
import { SoundSelector } from "../components/sound-selector"
import { ModeToggle } from "../components/ui/mode-toggle"
import { TypingTerminal } from "../components/typing-terminal"
import { ProfilePage } from "../components/profile-page"
import { FeedbackForm } from "../components/feedback-form"
// Minimal Tabs implementation to replace ../component/ui/tabs
type TabsContextType = {
  value: string
  setValue: (v: string) => void
}
const TabsContext = createContext<TabsContextType | undefined>(undefined)

type TabsProps = {
  defaultValue?: string
  className?: string
  children?: ReactNode
}

export function Tabs({ defaultValue, className, children }: TabsProps) {
  const [value, setValue] = useState(defaultValue ?? "")
  return (
    <div className={className}>
      <TabsContext.Provider value={{ value, setValue }}>
        {children}
      </TabsContext.Provider>
    </div>
  )
}

export function TabsList({ children, className }: { children?: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function TabsTrigger({ value, children, className }: { value: string; children?: ReactNode; className?: string }) {
  const ctx = useContext(TabsContext)
  const active = ctx?.value === value
  return (
    <button data-state={active ? "active" : "inactive"} onClick={() => ctx?.setValue(value)} className={className}>
      {children}
    </button>
  )
}

export function TabsContent({ value, children, className }: { value: string; children?: ReactNode; className?: string }) {
  const ctx = useContext(TabsContext)
  if (ctx?.value !== value) return null
  return <div className={className}>{children}</div>
}
import { Keyboard, User, MessageSquare } from "lucide-react"

export default function TypeProApp() {
  const [mode, setMode] = useState<"code" | "english">("code")
  const [challengeType, setChallengeType] = useState<"simple" | "advanced" | "fix">("simple")
  const [soundProfile, setSoundProfile] = useState<"cherry" | "linear" | "silent">("silent")

  return (
    <div className="min-h-screen bg-tp-bg">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 pb-12">
        <Tabs defaultValue="typing" className="w-full">
          <div className="flex items-center justify-center mb-8">
            <TabsList className="bg-tp-card border border-tp-border">
              <TabsTrigger 
                value="typing" 
                className="flex items-center gap-2 data-[state=active]:bg-tp-accent data-[state=active]:text-tp-bg text-tp-muted"
              >
                <Keyboard className="w-4 h-4" />
                <span>Typing Test</span>
              </TabsTrigger>
              <TabsTrigger 
                value="profile" 
                className="flex items-center gap-2 data-[state=active]:bg-tp-accent data-[state=active]:text-tp-bg text-tp-muted"
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </TabsTrigger>
              <TabsTrigger 
                value="feedback" 
                className="flex items-center gap-2 data-[state=active]:bg-tp-accent data-[state=active]:text-tp-bg text-tp-muted"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Feedback</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="typing" className="space-y-6">
            {/* Stats Row */}
            <StatsCards wpm={0} accuracy={100} streak={0} best={0} />

            {/* Controls Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ChallengeSelector selected={challengeType} onSelect={setChallengeType} />
              <SoundSelector selected={soundProfile} onSelect={setSoundProfile} />
            </div>

            {/* Mode Toggle */}
            <div className="flex justify-center">
              <ModeToggle mode={mode} onModeChange={setMode} />
            </div>

            {/* Typing Terminal */}
            <TypingTerminal mode={mode} />
          </TabsContent>

          <TabsContent value="profile">
            <ProfilePage mode={mode} onModeChange={setMode} />
          </TabsContent>

          <TabsContent value="feedback">
            <FeedbackForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
