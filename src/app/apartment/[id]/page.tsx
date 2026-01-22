'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { residents } from '@/data/residents';
import { Dialog } from '@/types/game';
import { useGame } from '@/context/GameContext';
import DialogBox from '@/components/DialogBox';
import ResidentAvatar from '@/components/ResidentAvatar';

export default function ApartmentPage() {
  const params = useParams();
  const router = useRouter();
  const { gameState, isLoaded } = useGame();
  const [dialogs, setDialogs] = useState<Dialog[]>([]);
  const [isStarted, setIsStarted] = useState(false);

  const residentId = params.id as string;
  const resident = residents.find((r) => r.id === residentId);

  // Charger les dialogues
  useEffect(() => {
    if (resident) {
      import(`@/data/dialogs/${resident.dialogFile}.json`)
        .then((module) => {
          setDialogs(module[residentId] || module.default?.[residentId] || []);
        })
        .catch((err) => {
          console.error('Erreur chargement dialogues:', err);
        });
    }
  }, [resident, residentId]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-400">Chargement...</div>
      </div>
    );
  }

  if (!resident) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-slate-700 mb-4">
          Habitant introuvable
        </h1>
        <Link href="/" className="text-blue-400 hover:underline">
          Retour à l&apos;île
        </Link>
      </div>
    );
  }

  const isCompleted = gameState.completedResidents.includes(residentId);
  const savedReflection = gameState.reflections[residentId];

  // Écran de complétion si déjà terminé
  if (isCompleted && !isStarted) {
    return (
      <div className="min-h-screen p-4">
        {/* Fond de l'appartement */}
        <div 
          className="fixed inset-0 -z-10 opacity-20"
          style={{ backgroundColor: resident.color }}
        />
        
        <div className="max-w-lg mx-auto pt-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
          >
            ← Retour à l&apos;île
          </Link>

          <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-slate-700 mb-2">
              Histoire terminée
            </h2>
            <p className="text-slate-500 mb-4">
              Tu as déjà aidé {resident.name} !
            </p>
            
            {savedReflection && (
              <div className="bg-slate-50 rounded-lg p-4 text-left mt-4">
                <h3 className="text-sm font-medium text-slate-600 mb-2">
                  Ta réflexion :
                </h3>
                <p className="text-slate-700 italic">{savedReflection}</p>
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsStarted(true)}
                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-medium transition-colors"
              >
                Rejouer 🔄
              </button>
              <Link
                href="/"
                className="flex-1 py-3 px-4 bg-green-400 hover:bg-green-500 text-white rounded-xl font-medium transition-colors text-center"
              >
                Retour 🏠
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Écran d'introduction
  if (!isStarted) {
    return (
      <div className="min-h-screen p-4">
        {/* Fond de l'appartement */}
        <div 
          className="fixed inset-0 -z-10 opacity-20"
          style={{ backgroundColor: resident.color }}
        />

        <div className="max-w-lg mx-auto pt-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
          >
            ← Retour à l&apos;île
          </Link>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* En-tête */}
            <div 
              className="p-6 text-white text-center"
              style={{ backgroundColor: resident.color }}
            >
              <ResidentAvatar 
                name={resident.name}
                color={resident.color}
                theme={resident.theme}
                size="lg"
              />
            </div>

            {/* Infos */}
            <div className="p-6 text-center">
              <h1 className="text-2xl font-bold text-slate-700 mb-2">
                {resident.name}
              </h1>
              <p className="text-slate-500 mb-1">
                Appartement {resident.apartment} • Étage {resident.floor}
              </p>
              <p className="text-slate-600 mt-4">
                {resident.description}
              </p>

              <div className="mt-6 p-3 bg-amber-50 rounded-lg">
                <p className="text-sm text-amber-700">
                  💡 Thème : <strong>{getThemeLabel(resident.theme)}</strong>
                </p>
              </div>

              <button
                onClick={() => setIsStarted(true)}
                disabled={dialogs.length === 0}
                className="mt-6 w-full py-3 px-6 bg-slate-700 hover:bg-slate-800 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {dialogs.length === 0 ? 'Chargement...' : 'Frapper à la porte 🚪'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dialogue en cours - le fond est maintenant dans le wrapper principal
  return (
    <div className="min-h-screen p-4">
      {/* Fond de l'appartement */}
      <div 
        className="fixed inset-0 -z-10 opacity-20"
        style={{ backgroundColor: resident.color }}
      />

      <div className="max-w-lg mx-auto pt-8">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
        >
          ← Quitter la conversation
        </Link>

        {/* Avatar du résident */}
        <div className="flex justify-center">
          <ResidentAvatar 
            name={resident.name}
            color={resident.color}
            theme={resident.theme}
            size="md"
          />
        </div>

        {/* Dialogue */}
        <DialogBox
          dialogs={dialogs}
          residentId={residentId}
          residentColor={resident.color}
          onComplete={() => router.push('/')}
        />
      </div>
    </div>
  );
}

function getThemeLabel(theme: string): string {
  const labels: Record<string, string> = {
    homesickness: 'Mal du pays',
    impostor: 'Syndrome de l\'imposteur',
    procrastination: 'Procrastination',
    'exam-pressure': 'Pression des examens',
    isolation: 'Isolation sociale',
    burnout: 'Burn-out',
  };
  return labels[theme] || theme;
}
