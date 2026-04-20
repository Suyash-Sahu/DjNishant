'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ShoppingCart, Clock, Activity, Music, Key } from 'lucide-react';
import Image from 'next/image';
import Button from '../ui/Button';
import { Track } from '@/lib/types';
import { usePlayerStore } from '@/lib/audio';
import { useCartStore, LicenseType, CartItem } from '@/lib/cart';

interface TrackGridProps {
  tracks: Track[];
}

export const TrackGrid = ({ tracks }: TrackGridProps) => {
  const { playTrack, currentTrack, isPlaying } = usePlayerStore();
  const { addItem, openCart, items } = useCartStore();

  const handlePlay = (track: Track) => {
    playTrack(track);
  };

  const handleAddToCart = (
    e: React.MouseEvent,
    track: Track,
    licenseType: LicenseType
  ) => {
    e.stopPropagation();

    // Check for duplicate
    const isDuplicate = items.some(
      (i) => i.trackId === track.id && i.licenseType === licenseType
    );

    if (isDuplicate) {
      alert('This track + license is already in your cart.');
      return;
    }

    const priceMap = {
      basic: track.priceBasic,
      premium: track.pricePremium,
      exclusive: track.priceExclusive,
    };

    addItem({
      id: `${track.id}-${licenseType}-${Date.now()}`,
      trackId: track.id,
      title: track.title,
      artist: track.artist,
      coverArt: track.coverArt,
      licenseType,
      price: priceMap[licenseType],
    });

    openCart();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (tracks.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
          No tracks match your filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border"
      style={{ background: 'var(--border)' }}
    >
      {tracks.map((track, idx) => {
        const isCurrentTrack = currentTrack?.id === track.id;
        const playing = isCurrentTrack && isPlaying;

        return (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-bg-card hover:bg-[#1E1E28] transition-all duration-300 cursor-pointer"
            onClick={() => handlePlay(track)}
          >
            {/* Cover Art */}
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={track.coverArt}
                alt={track.title}
                width={400}
                height={400}
                className="w-full h-full object-cover filter saturate-[0.6] brightness-[0.85] group-hover:scale-104 group-hover:saturate-[0.7] group-hover:brightness-[0.9] transition-all duration-400"
                loading="lazy"
              />

              {/* Genre Badge */}
              <div className="absolute top-2 left-2 px-2 py-1 bg-bg-2/90 backdrop-blur-sm border border-border">
                <span className="font-mono text-[9px] uppercase tracking-wider text-text-secondary">
                  {track.genre[0]}
                </span>
              </div>

              {/* Play Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  className="w-[52px] h-[52px] rounded-full bg-accent flex items-center justify-center hover:opacity-85 transition-opacity"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? (
                    <div className="w-4 h-4 bg-bg flex items-center justify-center">
                      <div className="flex gap-1">
                        <div className="w-1 h-3 bg-bg" />
                        <div className="w-1 h-3 bg-bg" />
                      </div>
                    </div>
                  ) : (
                    <Play size={20} className="text-bg ml-0.5" fill="currentColor" />
                  )}
                </button>
              </div>
            </div>

            {/* Track Info */}
            <div className="p-4 space-y-3">
              {/* Title */}
              <h3 className="font-syne text-[15px] font-bold text-text-primary leading-tight">
                {track.title}
              </h3>

              {/* Metadata */}
              <div className="flex items-center gap-3 text-[10px] font-mono text-text-muted">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {formatDuration(track.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <Activity size={12} />
                  {track.bpm} BPM
                </span>
                <span className="flex items-center gap-1">
                  <Key size={12} />
                  {track.key}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-border" />

              {/* Prices */}
              <div className="space-y-2">
                {/* Basic License */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-text-secondary">
                      Basic
                    </p>
                    <p className="font-syne text-[13px] font-bold text-text-primary">
                      ${track.priceBasic}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={(e) => handleAddToCart(e, track, 'basic')}
                  >
                    + Basic
                  </Button>
                </div>

                {/* Exclusive License */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-accent">
                      Exclusive
                    </p>
                    <p className="font-syne text-[13px] font-bold text-accent">
                      ${track.priceExclusive}
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    onClick={(e) => handleAddToCart(e, track, 'exclusive')}
                  >
                    + Excl.
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TrackGrid;
