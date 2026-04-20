'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WaveformBarsProps {
  isActive?: boolean;
  barCount?: number;
}

export const WaveformBars = ({ isActive = false, barCount = 5 }: WaveformBarsProps) => {
  return (
    <div className="flex items-end justify-center space-x-1 h-8">
      {Array.from({ length: barCount }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-gradient-to-t from-neon-purple to-neon-cyan rounded-full"
          animate={{
            height: isActive ? ['20%', '100%', '40%', '80%', '30%'] : '20%',
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
};

export default WaveformBars;
