'use client';

import { PlayerStats } from '@/types/game';
import { useGame } from '@/context/GameContext';

const statConfig = {
  anxiety: {
    label: 'Anxiété',
    emoji: '😰',
    color: 'bg-red-300',
    inverse: true, // Plus bas = mieux
  },
  sociability: {
    label: 'Sociabilité',
    emoji: '👥',
    color: 'bg-blue-300',
    inverse: false,
  },
  motivation: {
    label: 'Motivation',
    emoji: '🔥',
    color: 'bg-orange-300',
    inverse: false,
  },
};

export default function StatsBar() {
  const { gameState, isLoaded } = useGame();

  if (!isLoaded) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm shadow-md z-50 px-4 py-2">
      <div className="max-w-2xl mx-auto flex justify-between items-center gap-4">
        {(Object.keys(statConfig) as Array<keyof PlayerStats>).map((stat) => {
          const config = statConfig[stat];
          const value = gameState.stats[stat];
          
          return (
            <div key={stat} className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span>
                  {config.emoji} {config.label}
                </span>
                <span className="font-medium">{value}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${config.color} transition-all duration-500`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
