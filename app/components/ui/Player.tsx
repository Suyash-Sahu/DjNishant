'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { usePlayerStore } from '@/lib/audio';
import Image from 'next/image';

export const GlobalPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    volume,
    progress,
    duration,
    togglePlay,
    setVolume,
    seek,
  } = usePlayerStore();

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  if (!currentTrack) {
    return null;
  }

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-bg-2/95 backdrop-blur-[24px] border-t border-border h-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Track Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Image
              src={currentTrack.coverArt}
              alt={currentTrack.title}
              width={44}
              height={44}
              className="rounded-sm object-cover filter saturate-[0.6] brightness-[0.85]"
            />
            <div className="min-w-0">
              <h4 className="font-syne text-[12px] font-bold text-text-primary truncate">
                {currentTrack.title}
              </h4>
              <p className="font-mono text-[10px] text-text-muted truncate uppercase tracking-wider">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="flex items-center gap-4">
              <button
                className="text-text-secondary hover:text-text-primary transition-colors"
                aria-label="Previous track"
              >
                <SkipBack size={18} />
              </button>
              
              <button
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-bg hover:opacity-85 transition-opacity"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
              </button>
              
              <button
                className="text-text-secondary hover:text-text-primary transition-colors"
                aria-label="Next track"
              >
                <SkipForward size={18} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2 w-full max-w-md">
              <span className="text-[10px] text-text-muted font-mono">
                {formatTime(progress)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={progress}
                onChange={handleProgressChange}
                className="flex-1 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-cyan"
              />
              <span className="text-xs text-gray-400 font-mono">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 flex-1 justify-end">
            <button
              onClick={() => setVolume(volume === 0 ? 0.7 : 0)}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label={volume === 0 ? 'Unmute' : 'Mute'}
            >
              {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-cyan"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GlobalPlayer;
