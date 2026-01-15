import { Resident, GameState, PlayerStats } from '@/types/game';

export const initialStats: PlayerStats = {
  anxiety: 50,
  sociability: 50,
  motivation: 50,
};

export const residents: Resident[] = [
  {
    id: 'leo',
    name: 'Léo',
    theme: 'homesickness',
    description: 'Léo vient de loin et sa famille lui manque terriblement.',
    color: '#A8D5BA', // Vert pastel
    apartment: 1,
    floor: 1,
    position: 'left',
    dialogFile: 'leo-homesickness',
    isCompleted: false,
  },
  {
    id: 'ines',
    name: 'Inès',
    theme: 'impostor',
    description: 'Inès doute constamment de ses capacités malgré ses succès.',
    color: '#B8A9C9', // Violet pastel
    apartment: 2,
    floor: 1,
    position: 'center-left',
    dialogFile: 'ines-impostor',
    isCompleted: false,
  },
  {
    id: 'theo',
    name: 'Théo',
    theme: 'procrastination',
    description: 'Théo repousse toujours tout au lendemain.',
    color: '#F9D5A7', // Orange pastel
    apartment: 3,
    floor: 1,
    position: 'center-right',
    dialogFile: 'theo-procrastination',
    isCompleted: false,
  },
  {
    id: 'maya',
    name: 'Maya',
    theme: 'exam-pressure',
    description: 'Maya se met une pression énorme pour ses examens.',
    color: '#FFB3BA', // Rose pastel
    apartment: 5,
    floor: 2,
    position: 'left',
    dialogFile: 'maya-exam-pressure',
    isCompleted: false,
  },
  {
    id: 'jules',
    name: 'Jules',
    theme: 'isolation',
    description: 'Jules s\'est isolé et a perdu le contact avec les autres.',
    color: '#87CEEB', // Bleu pastel
    apartment: 6,
    floor: 2,
    position: 'center-left',
    dialogFile: 'jules-isolation',
    isCompleted: false,
  },
  {
    id: 'zoe',
    name: 'Zoé',
    theme: 'burnout',
    description: 'Zoé est épuisée à force de vouloir tout gérer.',
    color: '#FFE4B5', // Pêche pastel
    apartment: 9,
    floor: 3,
    position: 'left',
    dialogFile: 'zoe-burnout',
    isCompleted: false,
  },
];

export const initialGameState: GameState = {
  stats: initialStats,
  residents: residents.reduce((acc, resident) => {
    acc[resident.id] = resident;
    return acc;
  }, {} as Record<string, Resident>),
  currentResidentId: null,
  currentDialogId: null,
  completedResidents: [],
  reflections: {},
};

// Configuration de l'immeuble : 3 étages x 4 appartements
export const buildingConfig = {
  floors: 3,
  apartmentsPerFloor: 4,
  positions: ['left', 'center-left', 'center-right', 'right'] as const,
};
