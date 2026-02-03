import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { KeypressData } from '../lib/supabase';
import { Ghost } from 'lucide-react';

interface GhostRacerProps {
  targetCode: string;
  ghostData: KeypressData[];
  startTime: number | null;
}

export const GhostRacer = ({ targetCode, ghostData, startTime }: GhostRacerProps) => {
  const [ghostProgress, setGhostProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!startTime || ghostData.length === 0) {
      setGhostProgress(0);
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    const startTimestamp = ghostData[0]?.timestamp || 0;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;

      const ghostIndex = ghostData.findIndex(kp => {
        const relativeTime = kp.timestamp - startTimestamp;
        return relativeTime > elapsed;
      });

      if (ghostIndex === -1) {
        setGhostProgress(ghostData.length);
        clearInterval(interval);
      } else {
        setGhostProgress(ghostIndex);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [startTime, ghostData]);

  if (!isVisible || ghostData.length === 0) {
    return null;
  }

  const ghostWpm = ghostData.length > 0
    ? Math.round((ghostData.length / 5) / ((ghostData[ghostData.length - 1].timestamp - ghostData[0].timestamp) / 1000 / 60))
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute -top-12 right-0 glass-card px-4 py-2 flex items-center gap-2 z-10"
    >
      <Ghost className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} />
      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Ghost: {ghostWpm} WPM
      </span>
      <div className="w-24 h-1.5 bg-black/20 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: 'var(--accent-secondary)' }}
          initial={{ width: 0 }}
          animate={{ width: `${(ghostProgress / targetCode.length) * 100}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>
    </motion.div>
  );
};
