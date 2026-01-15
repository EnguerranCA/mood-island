'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { GameState, PlayerStats } from '@/types/game';
import { initialGameState } from '@/data/residents';

interface GameContextType {
  gameState: GameState;
  updateStats: (changes: Partial<PlayerStats>) => void;
  completeResident: (residentId: string, reflection: string) => void;
  setCurrentDialog: (residentId: string | null, dialogId: string | null) => void;
  resetGame: () => void;
  isLoaded: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const STORAGE_KEY = 'mood-island-save';

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger depuis localStorage au démarrage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setGameState(parsed);
      } catch (e) {
        console.error('Erreur lors du chargement de la sauvegarde:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    }
  }, [gameState, isLoaded]);

  const updateStats = (changes: Partial<PlayerStats>) => {
    setGameState((prev) => ({
      ...prev,
      stats: {
        anxiety: Math.max(0, Math.min(100, prev.stats.anxiety + (changes.anxiety || 0))),
        sociability: Math.max(0, Math.min(100, prev.stats.sociability + (changes.sociability || 0))),
        motivation: Math.max(0, Math.min(100, prev.stats.motivation + (changes.motivation || 0))),
      },
    }));
  };

  const completeResident = (residentId: string, reflection: string) => {
    setGameState((prev) => ({
      ...prev,
      completedResidents: [...prev.completedResidents, residentId],
      reflections: { ...prev.reflections, [residentId]: reflection },
      residents: {
        ...prev.residents,
        [residentId]: { ...prev.residents[residentId], isCompleted: true, playerReflection: reflection },
      },
    }));
  };

  const setCurrentDialog = (residentId: string | null, dialogId: string | null) => {
    setGameState((prev) => ({
      ...prev,
      currentResidentId: residentId,
      currentDialogId: dialogId,
    }));
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGameState(initialGameState);
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        updateStats,
        completeResident,
        setCurrentDialog,
        resetGame,
        isLoaded,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame doit être utilisé dans un GameProvider');
  }
  return context;
}
