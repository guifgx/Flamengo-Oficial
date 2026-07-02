import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Users } from 'lucide-react';
import { Player } from '../types';
import { SQUAD } from '../data';

interface SquadViewProps {
  key?: string;
  onPlayerClick: (player: Player) => void;
}

export default function SquadView({ onPlayerClick }: SquadViewProps) {
  const [filter, setFilter] = useState<'all' | 'goalkeeper' | 'defender' | 'midfielder' | 'forward'>('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'goalkeeper', label: 'Goleiros' },
    { id: 'defender', label: 'Zagueiros' },
    { id: 'midfielder', label: 'Meio-Campistas' },
    { id: 'forward', label: 'Atacantes' },
  ];

  const filteredSquad = filter === 'all' 
    ? SQUAD 
    : SQUAD.filter(p => p.position === filter);

  // Group by position helper for visual separation when viewing 'all'
  const getPositionTitle = (pos: string) => {
    switch (pos) {
      case 'goalkeeper': return 'Goleiros';
      case 'defender': return 'Zagueiros';
      case 'midfielder': return 'Meio-campistas';
      case 'forward': return 'Atacantes';
      default: return 'Guerreiros';
    }
  };

  const positionsOrder: ('goalkeeper' | 'defender' | 'midfielder' | 'forward')[] = [
    'goalkeeper',
    'defender',
    'midfielder',
    'forward',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-col"
    >
      {/* 1. Page Header Hero */}
      <section className="relative w-full bg-surface-container-highest dark:bg-inverse-surface py-12 md:py-20 px-6 rounded-xl overflow-hidden mb-10 shadow-sm border border-surface-container-highest">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none flex items-center justify-center">
          <Trophy className="w-48 h-48 text-primary" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <h1 className="font-display text-4xl md:text-6xl text-primary uppercase leading-tight">
            Nosso Elenco
          </h1>
          <p className="font-sans text-on-surface-variant text-base md:text-lg max-w-2xl mt-3 leading-relaxed">
            Conheça os guerreiros do Mais Querido do Brasil. A força e a raça do Manto Sagrado representada por cada atleta que honra a nossa rica história de conquistas.
          </p>
        </div>
      </section>

      {/* 2. Position Filter Tabs */}
      <section className="mb-10">
        <div className="flex flex-wrap gap-2 md:gap-3 border-b border-surface-container-highest pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-btn-${cat.id}`}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                filter === cat.id
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-white border-surface-container-highest text-secondary hover:text-primary hover:border-primary/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Player Cards Grid */}
      <section className="min-h-[500px]">
        {filter !== 'all' ? (
          // Single Position List
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredSquad.map((player) => (
              <PlayerCard 
                key={player.id} 
                player={player} 
                onClick={onPlayerClick} 
              />
            ))}
          </div>
        ) : (
          // Grouped by Position list
          <div className="space-y-16">
            {positionsOrder.map((pos) => {
              const playersInPos = SQUAD.filter(p => p.position === pos);
              if (playersInPos.length === 0) return null;

              return (
                <div key={pos} id={`squad-section-${pos}`}>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 border-b-4 border-primary mb-6 pb-2">
                    <h2 className="font-display text-2xl uppercase text-on-surface">
                      {getPositionTitle(pos)}
                    </h2>
                    <span className="bg-surface-container-highest text-secondary text-xs px-2.5 py-1 rounded-full font-sans font-bold">
                      {playersInPos.length}
                    </span>
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {playersInPos.map((player) => (
                      <PlayerCard 
                        key={player.id} 
                        player={player} 
                        onClick={onPlayerClick} 
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </motion.div>
  );
}

// Inner helper component for Player Card
interface PlayerCardProps {
  key?: string;
  player: Player;
  onClick: (player: Player) => void;
}

function PlayerCard({ player, onClick }: PlayerCardProps) {
  return (
    <div 
      onClick={() => onClick(player)}
      className="player-card group relative bg-white border border-surface-container-highest overflow-hidden rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      {/* Player Portrait Container */}
      <div className="aspect-[3/4] overflow-hidden bg-surface-container relative">
        <img 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          src={player.image} 
          alt={player.name}
          referrerPolicy="no-referrer"
        />

        {/* Big Number overlay */}
        <span className="font-display text-5xl md:text-6xl text-primary opacity-20 absolute top-3 right-3 select-none">
          {player.number}
        </span>

        {/* Stats tag overlay if exists */}
        {player.stats && (
          <span className="absolute bottom-3 left-3 bg-primary/90 text-white font-sans text-[8px] md:text-[9px] font-bold px-2 py-0.5 rounded-sm tracking-wider shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300" />
            {player.stats.label}
          </span>
        )}
      </div>

      {/* Player Details bottom bar */}
      <div className="p-4 flex flex-col items-center bg-white border-t border-surface-container-low">
        <h3 className="font-display text-lg md:text-xl uppercase text-center text-on-surface line-clamp-1">
          {player.name}
        </h3>
        <span className="font-sans text-xs text-secondary uppercase tracking-wider font-semibold mt-0.5">
          {player.country}
        </span>
      </div>
    </div>
  );
}
