import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'sehat-dost-health-alert-shown';
const VISIBLE_MS = 4500;
const EXIT_MS = 520;

export type NotificationPhase = 'idle' | 'entering' | 'visible' | 'exiting';

function getRandomDelayMs() {
  return 120_000 + Math.floor(Math.random() * 60_001);
}

let showTimerId: ReturnType<typeof setTimeout> | null = null;

export function useHealthAlertNotification() {
  const [phase, setPhase] = useState<NotificationPhase>('idle');
  const exitTimersRef = useRef<number[]>([]);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    if (showTimerId) return;

    showTimerId = window.setTimeout(() => {
      showTimerId = null;
      localStorage.setItem(STORAGE_KEY, '1');
      setPhase('entering');
    }, getRandomDelayMs());
  }, []);

  const handleEnterEnd = () => {
    if (phase !== 'entering') return;
    setPhase('visible');

    const exitTimer = window.setTimeout(() => setPhase('exiting'), VISIBLE_MS);
    exitTimersRef.current.push(exitTimer);
  };

  const handleExitEnd = () => {
    if (phase !== 'exiting') return;
    setPhase('idle');
  };

  useEffect(() => {
    return () => {
      exitTimersRef.current.forEach(clearTimeout);
      exitTimersRef.current = [];
    };
  }, []);

  return {
    phase,
    isActive: phase !== 'idle',
    handleEnterEnd,
    handleExitEnd,
    exitDurationMs: EXIT_MS,
  };
}
