'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ShoppingCart } from 'lucide-react';
import Button from '../ui/Button';
import { AudioVisualizer } from '../audio/AudioVisualizer';

interface HeroSectionProps {
  onListenClick: () => void;
  onBuyBeatsClick: () => void;
}

export const HeroSection = ({ onListenClick, onBuyBeatsClick }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Layers */}
      {/* Layer 1: Base background */}
      <div className="absolute inset-0 bg-bg" />
      
      {/* Layer 2: Radial light pools */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 80% at 72% 50%, rgba(200,169,126,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 40% 60% at 20% 80%, rgba(200,169,126,0.03) 0%, transparent 70%)
          `,
        }}
      />
      
      {/* Layer 3: Grain texture */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none">
        <svg className="w-full h-full">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            {/* Eyebrow text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-2 mb-4 justify-center lg:justify-start"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                DJ & Producer — Est. 2012
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[clamp(52px,7vw,96px)] font-syne font-extrabold text-text-primary leading-tight mb-6"
              style={{ letterSpacing: '-0.02em' }}
            >
              <span className="block">Neon Night</span>
              <span className="block text-accent">Studio</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-dm-sans text-[16px] font-light text-text-secondary mb-8 max-w-[420px] mx-auto lg:mx-0 leading-relaxed"
            >
              Where music meets the cosmos.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="font-dm-sans text-[15px] font-normal text-text-secondary mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Professional-grade beats and instrumentals for your next project.
              Instant download with licensing for commercial use.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={onBuyBeatsClick}
                className="group"
              >
                Browse Beats
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={onListenClick}
              >
                About the Artist
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Vinyl Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative flex items-center justify-center hidden lg:flex"
          >
            {/* Vinyl Record */}
            <div className="relative w-[340px] h-[340px]">
              {/* Vinyl Disc with grooves */}
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#1a1a1a_0deg,#222_180deg,#1a1a1a_360deg)] vinyl-spin">
                {/* Concentric ring overlays */}
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full border border-white/[0.03]"
                    style={{
                      width: `${100 - i * 8}%`,
                      height: `${100 - i * 8}%`,
                      left: `${i * 4}%`,
                      top: `${i * 4}%`,
                    }}
                  />
                ))}
              </div>

              {/* Center Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[110px] h-[110px] rounded-full bg-[#1E1A16] flex items-center justify-center border border-white/[0.08]">
                  <div className="text-center">
                    <p className="font-syne text-[10px] font-bold text-accent uppercase tracking-wider mb-1">
                      NNS
                    </p>
                    <p className="font-mono text-[8px] text-text-muted">2025</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Audio Visualizer at Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-0 left-0 right-0 h-[40px] z-2"
        >
          <AudioVisualizer isPlaying={true} variant="bars" />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-[80px] right-[48px] hidden lg:flex items-center gap-3"
        >
          <div className="w-px h-12 bg-accent relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-accent"
              style={{
                animation: 'scrollLine 2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
              }}
            />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted rotate-90 origin-bottom-right translate-y-2">
            Scroll
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
