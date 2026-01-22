'use client';

import Link from 'next/link';
import Image from 'next/image';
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
      {/* Image de l'immeuble en arrière-plan */}
      <div className="relative">
        <Image 
          src="/building.png" 
          alt="Immeuble" 
          width={800} 
          height={600}
          className="w-full h-auto"
          priority
        />
        
        {/* Grille des appartements superposée */}
        <div className="absolute inset-0 top-1/3">
          {floors.map((floor) => (
            <div key={floor} className="h-1/3 relative">
              {/* Appartements */}
              <div className="grid grid-cols-3 gap-2 px-8 py-8 h-full items-center justify-center"
>                {buildingConfig.positions.map((position) => {
                  const resident = residents.find(
                    (r) => r.floor === floor && r.position === position
                  );
                  const isCompleted = resident ? gameState.completedResidents.includes(resident.id) : false;

                  return (
                    <div
                      key={`${floor}-${position}`}
                      className="w-40 h-40 md:w-40 md:h-40 mx-auto relative"
                    >
                      {resident ? (
                        <Link
                          href={`/apartment/${resident.id}`}
                          className="block w-full h-full relative transition-transform hover:scale-110"
                        >
                          {/* Fenêtre */}
                          <Image
                            src={isCompleted ? "/window_open.png" : "/window_closed.png"}
                            alt={isCompleted ? "Fenêtre ouverte" : "Fenêtre fermée"}
                            fill
                            className="object-contain"
                          />
                          {/* Badge de nom */}
                          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/90 px-2 py-1 rounded text-xs font-medium whitespace-nowrap shadow">
                            {resident.name}
                          </div>
                        </Link>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
