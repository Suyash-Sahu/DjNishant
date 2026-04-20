'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AudioVisualizerProps {
  isPlaying?: boolean;
  variant?: 'bars' | 'circular' | 'wave';
}

export const AudioVisualizer = ({ isPlaying = false, variant = 'bars' }: AudioVisualizerProps) => {
  if (variant === 'bars') {
    return (
      <div className="flex items-end justify-center space-x-1 h-16">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-2 bg-gradient-to-t from-neon-purple via-neon-cyan to-neon-pink rounded-full"
            animate={{
              height: isPlaying ? ['10%', `${Math.random() * 100}%`, '20%'] : '10%',
            }}
            transition={{
              duration: 0.4,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: i * 0.05,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'circular') {
    return (
      <div className="relative w-32 h-32">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            style={{ rotate: i * 30 }}
          >
            <motion.div
              className="w-1 h-full mx-auto bg-gradient-to-t from-neon-purple to-neon-cyan rounded-full origin-bottom"
              animate={{
                height: isPlaying ? ['20%', '100%', '30%'] : '20%',
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.08,
              }}
            />
          </motion.div>
        ))}
      </div>
    );
  }

  return null;
};

export default AudioVisualizer;
