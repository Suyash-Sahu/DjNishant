import { create } from 'zustand';
import { Howl } from 'howler';
import { Track } from './types';

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  sound: Howl | null;
  
  // Actions
  playTrack: (track: Track) => void;
  pauseTrack: () => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  seek: (time: number) => void;
  stop: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  volume: 0.7,
  progress: 0,
  duration: 0,
  sound: null,

  playTrack: (track: Track) => {
    const { sound } = get();
    
    // Stop existing sound
    if (sound) {
      sound.stop();
    }

    // Create new Howl instance
    const newSound = new Howl({
      src: [track.previewUrl],
      html5: true,
      volume: get().volume,
      onload: () => {
        set({ duration: newSound.duration() });
        newSound.play();
        set({ isPlaying: true });
        
        // Update progress
        const updateProgress = () => {
          const progress = newSound.seek() as number;
          set({ progress });
          if (get().isPlaying) {
            requestAnimationFrame(updateProgress);
          }
        };
        updateProgress();
      },
      onend: () => {
        set({ isPlaying: false, progress: 0 });
      },
    });

    set({ 
      currentTrack: track, 
      sound: newSound,
      progress: 0,
    });
  },

  pauseTrack: () => {
    const { sound } = get();
    if (sound) {
      sound.pause();
      set({ isPlaying: false });
    }
  },

  togglePlay: () => {
    const { sound, isPlaying } = get();
    if (sound) {
      if (isPlaying) {
        sound.pause();
      } else {
        sound.play();
      }
      set({ isPlaying: !isPlaying });
    }
  },

  setVolume: (volume: number) => {
    const { sound } = get();
    if (sound) {
      sound.volume(volume);
    }
    set({ volume });
  },

  setProgress: (progress: number) => {
    set({ progress });
  },

  setDuration: (duration: number) => {
    set({ duration });
  },

  seek: (time: number) => {
    const { sound } = get();
    if (sound) {
      sound.seek(time);
      set({ progress: time });
    }
  },

  stop: () => {
    const { sound } = get();
    if (sound) {
      sound.stop();
    }
    set({ 
      isPlaying: false, 
      progress: 0, 
      duration: 0,
      sound: null,
      currentTrack: null,
    });
  },
}));
