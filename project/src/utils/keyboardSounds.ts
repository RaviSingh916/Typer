export type SoundProfile = 'cherry-mx-blue' | 'linear-red' | 'silent';

const audioContext = typeof window !== 'undefined' ? new AudioContext() : null;

const createKeySound = (frequency: number, duration: number, volume: number = 0.3) => {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = frequency;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

export const playKeySound = (profile: SoundProfile = 'cherry-mx-blue') => {
  switch (profile) {
    case 'cherry-mx-blue':
      createKeySound(800, 0.05, 0.2);
      setTimeout(() => createKeySound(400, 0.03, 0.15), 10);
      break;
    case 'linear-red':
      createKeySound(300, 0.02, 0.1);
      break;
    case 'silent':
      break;
  }
};

export const playCherryMXBlue = () => playKeySound('cherry-mx-blue');
export const playLinearRed = () => playKeySound('linear-red');
