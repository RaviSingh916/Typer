import { Volume2, VolumeX } from "lucide-react";
import { SoundProfile } from "../utils/keyboardSounds";

interface SoundSelectorProps {
  currentProfile: SoundProfile;
  onSelect: (profile: SoundProfile) => void;
}

const sounds: { value: SoundProfile; label: string }[] = [
  { value: "cherry-mx-blue", label: "Cherry MX Blue" },
  { value: "linear-red", label: "Linear Red" },
  { value: "silent", label: "Silent" },
];

export function SoundSelector({ currentProfile, onSelect }: SoundSelectorProps) {
  return (
    <div className="glass-card rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Volume2 className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-secondary uppercase tracking-wider">
          SOUND PROFILE
        </span>
      </div>
      <div className="flex gap-3">
        {sounds.map((sound) => {
          const isSelected = currentProfile === sound.value;
          const Icon = sound.value === "silent" ? VolumeX : Volume2;
          return (
            <button
              key={sound.value}
              onClick={() => onSelect(sound.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${isSelected
                  ? "bg-primary/20 border-2 border-primary text-primary"
                  : "bg-transparent border-2 border-transparent hover:bg-primary/10 opacity-60 hover:opacity-100"
                }`}
            >
              <Icon className="w-4 h-4" />
              <span>{sound.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
