'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ShoppingCart, Clock, Activity, Music, Key } from 'lucide-react';
import Image from 'next/image';
import Button from '../ui/Button';
import { Track } from '@/lib/types';
import { usePlayerStore } from '@/lib/audio';
import { useCartStore, LicenseType } from '@/lib/cart';

interface TrackCardProps {
  track: Track;
}

export const TrackCard = ({ track }: TrackCardProps) => {
  const { playTrack, currentTrack, isPlaying } = usePlayerStore();
  const { addItem, openCart } = useCartStore();

  const isCurrentTrack = currentTrack?.id === track.id;
  const playing = isCurrentTrack && isPlaying;

  const handlePlay = () => {
    if (playing) {
      // Pause logic would be in player store
    } else {
      playTrack(track);
    }
  };

  const handleAddToCart = (licenseType: LicenseType) => {
    const priceMap = {
      basic: track.priceBasic,
      premium: track.pricePremium,
      exclusive: track.priceExclusive,
    };

    addItem({
      id: `${track.id}-${licenseType}`,
      trackId: track.id,
      title: track.title,
      artist: track.artist,
      coverArt: track.coverArt,
      licenseType,
      price: priceMap[licenseType],
    });
    
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      {/* Cover Art */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={track.coverArt}
          alt={track.title}
          width={400}
          height={400}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan flex items-center justify-center text-white hover:scale-110 transition-transform neon-glow-purple"
          >
            {playing ? <Activity size={32} /> : <Play size={32} />}
          </button>
        </div>

        {/* Genre Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-black/80 backdrop-blur-sm text-neon-cyan text-xs font-mono rounded-full border border-neon-cyan/30">
            {track.genre[0]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Title & Artist */}
        <div>
          <h3 className="text-lg font-bold text-white mb-1 truncate">
            {track.title}
          </h3>
          <p className="text-sm text-gray-400 truncate">{track.artist}</p>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Activity size={14} />
            <span>{track.bpm} BPM</span>
          </div>
          <div className="flex items-center gap-1">
            <Key size={14} />
            <span>{track.key}</span>
          </div>
        </div>

        {/* Prices */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Basic</span>
            <div className="flex items-center gap-2">
              <span className="text-neon-cyan font-bold">${track.priceBasic}</span>
              <button
                onClick={() => handleAddToCart('basic')}
                className="p-1.5 bg-neon-cyan/20 text-neon-cyan rounded-full hover:bg-neon-cyan/30 transition-colors"
              >
                <ShoppingCart size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Premium</span>
            <div className="flex items-center gap-2">
              <span className="text-neon-cyan font-bold">${track.pricePremium}</span>
              <button
                onClick={() => handleAddToCart('premium')}
                className="p-1.5 bg-neon-cyan/20 text-neon-cyan rounded-full hover:bg-neon-cyan/30 transition-colors"
              >
                <ShoppingCart size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Exclusive</span>
            <div className="flex items-center gap-2">
              <span className="text-neon-pink font-bold">${track.priceExclusive}</span>
              <button
                onClick={() => handleAddToCart('exclusive')}
                className="p-1.5 bg-neon-pink/20 text-neon-pink rounded-full hover:bg-neon-pink/30 transition-colors"
              >
                <ShoppingCart size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface FeaturedTracksProps {
  tracks: Track[];
}

export const FeaturedTracks = ({ tracks }: FeaturedTracksProps) => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
            <span className="gradient-text">Featured Tracks</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover the latest bangers from the studio. Each track is meticulously crafted 
            to deliver maximum impact on the dancefloor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTracks;
