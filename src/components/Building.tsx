'use client';

import Link from 'next/link';
import { residents, buildingConfig } from '@/data/residents';
import { useGame } from '@/context/GameContext';

export default function Building() {
  const { gameState, isLoaded } = useGame();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-slate-400">Chargement...</div>
      </div>
    );
  }

  const floors = Array.from({ length: buildingConfig.floors }, (_, i) => buildingConfig.floors - i);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Toit */}
      <div className="relative">
        <div 
          className="h-16 bg-gradient-to-b from-rose-300 to-rose-200 rounded-t-3xl"
          style={{
            clipPath: 'polygon(10% 100%, 50% 0%, 90% 100%)',
          }}
        />
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-200 rounded-sm" />
      </div>
      
      {/* Étages */}
      <div className="bg-amber-50 rounded-b-lg overflow-hidden shadow-lg border-4 border-amber-200">
        {floors.map((floor) => (
          <div key={floor} className="border-b-4 border-amber-200 last:border-b-0">
            {/* Numéro d'étage */}
            <div className="bg-amber-100 py-1 px-3 text-xs text-amber-600 font-medium">
              Étage {floor}
            </div>
            
            {/* Appartements */}
            <div className="grid grid-cols-4 gap-1 p-2">
              {buildingConfig.positions.map((position) => {
                const resident = residents.find(
                  (r) => r.floor === floor && r.position === position
                );
                const isCompleted = resident ? gameState.completedResidents.includes(resident.id) : false;

                return (
                  <div
                    key={`${floor}-${position}`}
                    className="aspect-square relative"
                  >
                    {resident ? (
                      <Link
                        href={`/apartment/${resident.id}`}
                        className={`
                          block w-full h-full rounded-lg transition-all duration-300
                          hover:scale-105 hover:shadow-lg cursor-pointer
                          ${isCompleted ? 'ring-2 ring-green-400' : ''}
                        `}
                        style={{ backgroundColor: resident.color }}
                      >
                        {/* Fenêtre */}
                        <div className="absolute inset-2 bg-sky-100 rounded-md flex items-center justify-center">
                          <div className="text-center p-1">
                            <div className="text-2xl mb-1">
                              {isCompleted ? '✅' : getThemeEmoji(resident.theme)}
                            </div>
                            <div className="text-xs font-medium text-slate-700 truncate">
                              {resident.name}
                            </div>
                          </div>
                        </div>
                        {/* Porte */}
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-6 bg-amber-700 rounded-t-sm">
                          <div className="absolute right-0.5 top-1/2 w-1 h-1 bg-yellow-400 rounded-full" />
                        </div>
                      </Link>
                    ) : (
                      <div className="w-full h-full rounded-lg bg-slate-100 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl mb-1">🏠</div>
                          <div className="text-xs text-slate-400">Vide</div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function getThemeEmoji(theme: string): string {
  const emojis: Record<string, string> = {
    homesickness: '🏠',
    impostor: '🎭',
    procrastination: '⏰',
    'exam-pressure': '📚',
    isolation: '🌑',
    burnout: '🔥',
  };
  return emojis[theme] || '❓';
}
