// Types pour le système de jeu Mood Island

export interface PlayerStats {
  anxiety: number;      // 0-100, plus bas = mieux
  sociability: number;  // 0-100, plus haut = mieux
  motivation: number;   // 0-100, plus haut = mieux
}

export interface DialogChoice {
  id: string;
  text: string;
  nextDialogId: string | null; // null = fin de la conversation
  effects?: Partial<PlayerStats>;
  condition?: {
    stat: keyof PlayerStats;
    operator: '>' | '<' | '>=' | '<=' | '==';
    value: number;
  };
}

export interface Dialog {
  id: string;
  character: string;
  text: string;
  choices: DialogChoice[];
  isEnding?: boolean;
  endingQuestion?: string; // Question réflexive pour le joueur
}

export interface Resident {
  id: string;
  name: string;
  theme: ResidentTheme;
  description: string;
  color: string; // Couleur pastel associée
  apartment: number; // 1-12
  floor: number; // 1-3
  position: 'left' | 'center-left' | 'center' | 'center-right' | 'right';
  dialogFile: string;
  isCompleted: boolean;
  playerReflection?: string; // Réponse écrite du joueur
}

export type ResidentTheme = 
  | 'homesickness'    // Mal du pays - Léo
  | 'impostor'        // Syndrome de l'imposteur - Inès
  | 'procrastination' // Procrastination - Théo
  | 'exam-pressure'   // Pression des examens - Maya
  | 'isolation'       // Isolation sociale - Jules
  | 'burnout';        // Burn-out - Zoé

export interface GameState {
  stats: PlayerStats;
  residents: Record<string, Resident>;
  currentResidentId: string | null;
  currentDialogId: string | null;
  completedResidents: string[];
  reflections: Record<string, string>; // residentId -> réponse du joueur
}

export interface Apartment {
  number: number;
  floor: number;
  position: 'left' | 'center-left' | 'center-right' | 'right';
  residentId: string | null;
  isEmpty: boolean;
}
