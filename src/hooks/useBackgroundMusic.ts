import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../config/assets';

export interface BackgroundMusicController {
  isPlaying: boolean;
  notice: string | null;
  toggle: () => Promise<void>;
}

/**
 * Owns a single stable HTMLAudioElement instance for the entire page lifecycle.
 * Strictly OFF by default — never calls `play()` automatically on load or when
 * opening the invitation. Syncs UI state to native audio events (`play`, `pause`,
 * `ended`, `error`) and guards against rapid double-tap races while buffering on mobile.
 */
export function useBackgroundMusic(): BackgroundMusicController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const busyRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(ASSETS.backgroundMusic);
      audio.loop = true;
      audio.volume = 0.45;
      audio.preload = 'none';

      audio.addEventListener('play', () => {
        setIsPlaying(true);
        setNotice(null);
      });
      audio.addEventListener('pause', () => {
        setIsPlaying(false);
      });
      audio.addEventListener('ended', () => {
        setIsPlaying(false);
      });
      audio.addEventListener('error', () => {
        setIsPlaying(false);
        setNotice('Unable to load background music right now.');
      });

      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const toggle = useCallback(async () => {
    const audio = getAudio();

    if (!audio.paused) {
      busyRef.current = false;
      audio.pause();
      setIsPlaying(false);
      setNotice(null);
      return;
    }

    if (busyRef.current) return;
    busyRef.current = true;

    try {
      await audio.play();
      setIsPlaying(!audio.paused);
      setNotice(null);
    } catch {
      setIsPlaying(false);
      setNotice('Audio playback was blocked or unavailable. Tap again to retry.');
    } finally {
      busyRef.current = false;
    }
  }, [getAudio]);

  // Clear temporary error notice automatically
  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(id);
  }, [notice]);

  // Cleanup only on full app unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      busyRef.current = false;
    };
  }, []);

  return {
    isPlaying,
    notice,
    toggle,
  };
}
