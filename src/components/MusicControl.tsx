import { Music, Volume2, VolumeX } from 'lucide-react';
import type { BackgroundMusicController } from '../hooks/useBackgroundMusic';

interface MusicControlProps {
  music: BackgroundMusicController;
  showTapPrompt: boolean;
  onPromptActivate: () => void;
}

export function MusicControl({
  music,
  showTapPrompt,
  onPromptActivate,
}: MusicControlProps) {
  const { isPlaying, notice, toggle } = music;

  return (
    <div className="music-control">
      {notice && (
        <div className="music-control__note" role="status">
          {notice}
        </div>
      )}

      <div className="music-control__row">
        {showTapPrompt && !isPlaying && (
          <button
            type="button"
            className="music-control__prompt"
            onClick={onPromptActivate}
            aria-label="Tap to play background music"
          >
            <span>Tap to play</span>
          </button>
        )}

        <button
          type="button"
          className={`music-control__btn${isPlaying ? ' is-playing' : ''}`}
          onClick={() => void toggle()}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        >
          {isPlaying ? (
            <Volume2 size={16} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Music size={16} strokeWidth={1.6} aria-hidden="true" />
          )}
          <span className="music-control__label">
            {isPlaying ? 'Pause' : 'Music'}
          </span>
          {!isPlaying && (
            <VolumeX
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"
              className="music-control__muted-icon"
              style={{ opacity: 0.65 }}
            />
          )}
        </button>
      </div>
    </div>
  );
}
