import { useEffect, useState } from 'react';

export type CountdownStatus = 'upcoming' | 'ongoing' | 'completed';

export interface CountdownState {
  status: CountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetMs: number, endMs: number): CountdownState {
  const now = Date.now();
  const diff = targetMs - now;

  if (diff > 0) {
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { status: 'upcoming', days, hours, minutes, seconds };
  }

  if (now <= endMs) {
    return { status: 'ongoing', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return { status: 'completed', days: 0, hours: 0, minutes: 0, seconds: 0 };
}

/**
 * Computes remaining time from the fixed wedding target timestamp (IST).
 * Visual ticking only runs while `active` is true (countdown is visible in viewport
 * and tab is foregrounded); time is always re-derived from Date.now() to prevent drift.
 */
export function useCountdown(
  targetIso: string,
  endIso: string,
  active: boolean,
): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const endMs = new Date(endIso).getTime();

  const [state, setState] = useState<CountdownState>(() =>
    computeCountdown(targetMs, endMs),
  );

  useEffect(() => {
    if (!active) return;

    let intervalId: number | null = null;

    const update = () => {
      setState(computeCountdown(targetMs, endMs));
    };

    const startTimer = () => {
      if (intervalId !== null || document.hidden) return;
      update();
      intervalId = window.setInterval(update, 1000);
    };

    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [targetMs, endMs, active]);

  return state;
}
