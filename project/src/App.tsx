import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Keyboard } from "lucide-react";

import { ModeToggle } from "./components/ui/mode-toggle";
import { StatsCards } from "./components/Stats-cards";
import { TypingTerminal } from "./components/typing-terminal";
import { SoundSelector } from "./components/sound-selector";
import { ChallengeSelector, ChallengeType } from "./components/challenge-selector";

import { SoundProfile } from "./utils/keyboardSounds";
import { getRandomChallenge } from "./data/challenges";
import { supabase } from "./lib/supabase";

/* ---------------- TYPES ---------------- */
type Mode = "code" | "english";

/* ---------------- APP ---------------- */
function App() {
  /* -------- STATS STATE -------- */
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [streak, setStreak] = useState(0);
  const [bestWpm, setBestWpm] = useState(0);

  /* -------- MODE STATE -------- */
  const [mode, setMode] = useState<Mode>("code");

  /* -------- SOUND STATE -------- */
  const [soundProfile, setSoundProfile] =
    useState<SoundProfile>("cherry-mx-blue");

  /* -------- CHALLENGE STATE -------- */
  const [challengeType, setChallengeType] =
    useState<ChallengeType>("simple");

  const [currentChallenge, setCurrentChallenge] =
    useState(getRandomChallenge("simple"));

  /* ---------------- EFFECTS ---------------- */

  useEffect(() => {
    loadPersonalBest();

    const savedSound =
      localStorage.getItem("typepro-sound-profile") as SoundProfile;

    if (savedSound) setSoundProfile(savedSound);
  }, []);

  /* ---------------- HELPERS ---------------- */

  const getSessionKey = () => {
    let key = localStorage.getItem("typepro-session");
    if (!key) {
      key = `session_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem("typepro-session", key);
    }
    return key;
  };

  const loadPersonalBest = async () => {
    const sessionKey = getSessionKey();

    try {
      const { data, error } = await supabase
        .from("personal_bests")
        .select("best_wpm")
        .eq("session_key", sessionKey)
        .maybeSingle();

      if (!error && data?.best_wpm) {
        setBestWpm(data.best_wpm);
        // Also save to localStorage as backup
        localStorage.setItem("typepro-best-wpm", data.best_wpm.toString());
      } else {
        // Fallback to localStorage if database fails
        const localBest = localStorage.getItem("typepro-best-wpm");
        if (localBest) {
          setBestWpm(parseInt(localBest, 10));
        }
      }
    } catch (err) {
      // If Supabase fails, use localStorage
      console.warn("Database unavailable, using offline mode");
      const localBest = localStorage.getItem("typepro-best-wpm");
      if (localBest) {
        setBestWpm(parseInt(localBest, 10));
      }
    }
  };

  /* ---------------- HANDLERS ---------------- */

  const handleStatsUpdate = (
    newWpm: number,
    newAccuracy: number,
    newStreak: number
  ) => {
    setWpm(newWpm);
    setAccuracy(newAccuracy);
    setStreak(newStreak);

    if (newWpm > bestWpm) {
      setBestWpm(newWpm);
      // Save to localStorage for offline mode
      localStorage.setItem("typepro-best-wpm", newWpm.toString());
    }
  };

  const handleReset = () => {
    setCurrentChallenge(getRandomChallenge(challengeType));
    setWpm(0);
    setAccuracy(100);
    setStreak(0);
  };

  const handleChallengeTypeChange = (type: ChallengeType) => {
    setChallengeType(type);
    setCurrentChallenge(getRandomChallenge(type));
    setWpm(0);
    setAccuracy(100);
    setStreak(0);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen relative overflow-x-hidden overflow-y-auto">

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
        <div className="mesh-blob mesh-blob-4" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Keyboard className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">TypePro</h1>
            </div>

            <ModeToggle
              mode={mode}
              onModeChange={setMode}
            />
          </div>

          {/* STATS */}
          <StatsCards
            wpm={wpm}
            accuracy={accuracy}
            streak={streak}
            best={bestWpm}
          />

          {/* RESET */}
          <div className="flex justify-end my-4">
            <button
              onClick={handleReset}
              className="glass-card px-6 py-3 flex gap-2 items-center"
            >
              <RotateCcw className="w-5 h-5" />
              New Challenge
            </button>
          </div>

          {/* CONTROLS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <ChallengeSelector
              selected={challengeType}
              onSelect={handleChallengeTypeChange}
            />

            <SoundSelector
              currentProfile={soundProfile}
              onSelect={(profile) => setSoundProfile(profile)}
            />
          </div>

          {/* TERMINAL */}
          <TypingTerminal
            key={currentChallenge.code}
            targetCode={currentChallenge.code}
            challengeType={challengeType}
            onStatsUpdate={handleStatsUpdate}
            soundProfile={soundProfile}
            mode={mode}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default App;
