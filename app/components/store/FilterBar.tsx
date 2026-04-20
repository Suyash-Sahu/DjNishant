'use client';

import React from 'react';
import { X } from 'lucide-react';

interface FilterBarProps {
  selectedGenre: string;
  setSelectedGenre: (genre: string) => void;
  selectedKey: string;
  setSelectedKey: (key: string) => void;
  bpmMin: number;
  setBpmMin: (bpm: number) => void;
  bpmMax: number;
  setBpmMax: (bpm: number) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export const FilterBar = ({
  selectedGenre,
  setSelectedGenre,
  selectedKey,
  setSelectedKey,
  bpmMin,
  setBpmMin,
  bpmMax,
  setBpmMax,
  maxPrice,
  setMaxPrice,
  onClearFilters,
  hasActiveFilters,
}: FilterBarProps) => {
  const genres = [
    'All Genres',
    'Progressive House',
    'Deep House',
    'Techno',
    'Trance',
    'Synthwave',
    'Ambient',
    'Electronic',
  ];

  const keys = ['All Keys', 'Am', 'C#m', 'Em', 'Dm', 'Bm', 'Fm'];

  const activeFilters: Array<{ label: string; value: string; onRemove: () => void }> = [];

  if (selectedGenre !== 'All Genres') {
    activeFilters.push({
      label: 'Genre',
      value: selectedGenre,
      onRemove: () => setSelectedGenre('All Genres'),
    });
  }

  if (selectedKey !== 'All Keys') {
    activeFilters.push({
      label: 'Key',
      value: selectedKey,
      onRemove: () => setSelectedKey('All Keys'),
    });
  }

  if (bpmMin > 0 || bpmMax < 999) {
    activeFilters.push({
      label: 'BPM',
      value: `${bpmMin}–${bpmMax}`,
      onRemove: () => {
        setBpmMin(0);
        setBpmMax(999);
      },
    });
  }

  if (maxPrice < 999) {
    activeFilters.push({
      label: 'Max Price',
      value: `$${maxPrice}`,
      onRemove: () => setMaxPrice(999),
    });
  }

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Genre */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-mono">
            Genre
          </label>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full bg-bg-card border border-border text-text-secondary font-mono text-[11px] px-3 py-2.5 rounded-sm focus:outline-none focus:border-accent transition-colors"
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Key */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-mono">
            Key
          </label>
          <select
            value={selectedKey}
            onChange={(e) => setSelectedKey(e.target.value)}
            className="w-full bg-bg-card border border-border text-text-secondary font-mono text-[11px] px-3 py-2.5 rounded-sm focus:outline-none focus:border-accent transition-colors"
          >
            {keys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </div>

        {/* BPM Min */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-mono">
            BPM Min
          </label>
          <input
            type="number"
            min="0"
            max="200"
            value={bpmMin === 0 ? '' : bpmMin}
            onChange={(e) => setBpmMin(parseInt(e.target.value) || 0)}
            placeholder="60"
            className="w-full bg-bg-card border border-border text-text-secondary font-mono text-[11px] px-3 py-2.5 rounded-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* BPM Max */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-mono">
            BPM Max
          </label>
          <input
            type="number"
            min="0"
            max="200"
            value={bpmMax === 999 ? '' : bpmMax}
            onChange={(e) => setBpmMax(parseInt(e.target.value) || 999)}
            placeholder="200"
            className="w-full bg-bg-card border border-border text-text-secondary font-mono text-[11px] px-3 py-2.5 rounded-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Max Price */}
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-text-muted mb-1.5 font-mono">
            Max Price
          </label>
          <input
            type="number"
            min="0"
            max="999"
            value={maxPrice === 999 ? '' : maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value) || 999)}
            placeholder="999"
            className="w-full bg-bg-card border border-border text-text-secondary font-mono text-[11px] px-3 py-2.5 rounded-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="text-[10px] uppercase tracking-wider text-text-muted hover:text-accent transition-colors font-mono"
        >
          Clear all filters →
        </button>
      )}

      {/* Active Filter Pills */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-2">
          {activeFilters.map((filter, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-accent-dim2 border border-accent/20 rounded-sm"
            >
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                {filter.label}:
              </span>
              <span className="font-mono text-[9px] text-text-secondary">{filter.value}</span>
              <button
                onClick={filter.onRemove}
                className="ml-0.5 hover:text-accent transition-colors"
                aria-label={`Remove ${filter.label} filter`}
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
