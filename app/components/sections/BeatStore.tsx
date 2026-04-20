'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Track } from '@/lib/types';
import FilterBar from '../store/FilterBar';
import TrackGrid from '../store/TrackGrid';

interface BeatStoreProps {
  allTracks: Track[];
}

export const BeatStore = ({ allTracks }: BeatStoreProps) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('All Genres');
  const [selectedKey, setSelectedKey] = useState<string>('All Keys');
  const [bpmMin, setBpmMin] = useState<number>(0);
  const [bpmMax, setBpmMax] = useState<number>(999);
  const [maxPrice, setMaxPrice] = useState<number>(999);

  // Filter tracks based on selected filters
  const filteredTracks = useMemo(() => {
    return allTracks.filter((track) => {
      const genreMatch = selectedGenre === 'All Genres' || track.genre.includes(selectedGenre);
      const keyMatch = selectedKey === 'All Keys' || track.key === selectedKey;
      const bpmMatch = track.bpm >= bpmMin && track.bpm <= bpmMax;
      const priceMatch = track.priceBasic <= maxPrice;
      return genreMatch && keyMatch && bpmMatch && priceMatch;
    });
  }, [allTracks, selectedGenre, selectedKey, bpmMin, bpmMax, maxPrice]);

  const handleClearFilters = () => {
    setSelectedGenre('All Genres');
    setSelectedKey('All Keys');
    setBpmMin(0);
    setBpmMax(999);
    setMaxPrice(999);
  };

  const hasActiveFilters = selectedGenre !== 'All Genres' || 
                          selectedKey !== 'All Keys' || 
                          bpmMin > 0 || bpmMax < 999 || 
                          maxPrice < 999;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted mb-3">
            Store
          </p>
          <h2 className="font-syne text-[clamp(36px,4.5vw,60px)] font-extrabold text-text-primary leading-tight mb-4">
            Beat Store
          </h2>
          <div className="flex items-center gap-4 font-mono text-[11px] text-text-muted">
            <span>{allTracks.length} total tracks</span>
            <span>·</span>
            <span>Showing {filteredTracks.length}</span>
            <span>·</span>
            <span>From ${Math.min(...allTracks.map(t => t.priceBasic)).toFixed(2)}</span>
            <span>·</span>
            <span>⚡ Instant Delivery</span>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-8"
          style={{ background: 'var(--border)' }}
        >
          <div className="bg-bg-card p-6 text-center">
            <div className="font-syne text-[42px] font-extrabold text-text-primary mb-1">
              {allTracks.length}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Total Tracks
            </div>
          </div>
          <div className="bg-bg-card p-6 text-center">
            <div className="font-syne text-[42px] font-extrabold text-accent mb-1">
              {filteredTracks.length}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Showing
            </div>
          </div>
          <div className="bg-bg-card p-6 text-center">
            <div className="font-syne text-[42px] font-extrabold text-text-primary mb-1">
              ${Math.min(...allTracks.map(t => t.priceBasic)).toFixed(2)}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Starting Price
            </div>
          </div>
          <div className="bg-bg-card p-6 text-center">
            <div className="font-syne text-[42px] font-extrabold text-white mb-1">
              Instant
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Delivery
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-8">
          <FilterBar
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            selectedKey={selectedKey}
            setSelectedKey={setSelectedKey}
            bpmMin={bpmMin}
            setBpmMin={setBpmMin}
            bpmMax={bpmMax}
            setBpmMax={setBpmMax}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Track Grid */}
        <TrackGrid tracks={filteredTracks} />
      </div>
    </section>
  );
};

export default BeatStore;
