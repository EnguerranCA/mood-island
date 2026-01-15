'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogChoice } from '@/types/game';
import { useGame } from '@/context/GameContext';

interface DialogBoxProps {
  dialogs: Dialog[];
  residentId: string;
  residentColor: string;
  onComplete: () => void;
}

export default function DialogBox({ dialogs, residentId, residentColor, onComplete }: DialogBoxProps) {
  const { updateStats, completeResident } = useGame();
  const [currentDialogId, setCurrentDialogId] = useState('start');
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showReflection, setShowReflection] = useState(false);
  const [reflection, setReflection] = useState('');

  const currentDialog = dialogs.find((d) => d.id === currentDialogId);

  // Effet de machine à écrire
  useEffect(() => {
    if (!currentDialog) return;
    
    setIsTyping(true);
    setDisplayedText('');
    
    let index = 0;
    const text = currentDialog.text;
    
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [currentDialogId, currentDialog]);

  const handleChoice = (choice: DialogChoice) => {
    if (isTyping) {
      // Si encore en train de taper, afficher tout le texte
      setDisplayedText(currentDialog?.text || '');
      setIsTyping(false);
      return;
    }

    // Appliquer les effets
    if (choice.effects) {
      updateStats(choice.effects);
    }

    // Passer au dialogue suivant
    if (choice.nextDialogId === null || choice.nextDialogId === 'ending') {
      // Trouver le dialogue de fin
      const endingDialog = dialogs.find((d) => d.isEnding);
      if (endingDialog) {
        setCurrentDialogId(endingDialog.id);
      }
    } else {
      setCurrentDialogId(choice.nextDialogId);
    }
  };

  const handleEndingContinue = () => {
    setShowReflection(true);
  };

  const handleReflectionSubmit = () => {
    completeResident(residentId, reflection);
    onComplete();
  };

  if (!currentDialog) {
    return <div className="text-center text-slate-500">Dialogue non trouvé</div>;
  }

  // Écran de réflexion finale
  if (showReflection && currentDialog.isEnding) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6 max-w-lg mx-auto">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          🪞 Moment de réflexion
        </h3>
        <p className="text-slate-600 mb-4 italic">
          {currentDialog.endingQuestion}
        </p>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Prends le temps de réfléchir et d'écrire tes pensées..."
          className="w-full h-32 p-3 border-2 border-slate-200 rounded-lg focus:border-blue-300 focus:outline-none resize-none"
        />
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleReflectionSubmit}
            className="flex-1 py-3 px-4 bg-green-400 hover:bg-green-500 text-white rounded-xl font-medium transition-colors"
          >
            Terminer ✨
          </button>
          <button
            onClick={() => handleReflectionSubmit()}
            className="py-3 px-4 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-xl font-medium transition-colors"
          >
            Passer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="rounded-2xl shadow-xl overflow-hidden max-w-lg mx-auto"
      style={{ backgroundColor: residentColor + '20' }}
    >
      {/* En-tête avec nom du personnage */}
      <div 
        className="px-4 py-2 font-semibold text-white"
        style={{ backgroundColor: residentColor }}
      >
        {currentDialog.character}
      </div>
      
      {/* Texte du dialogue */}
      <div className="p-4 bg-white/80 min-h-[100px]">
        <p className="text-slate-700 leading-relaxed">
          {displayedText}
          {isTyping && <span className="animate-pulse">▌</span>}
        </p>
      </div>

      {/* Choix */}
      <div className="p-4 space-y-2">
        {currentDialog.isEnding ? (
          <button
            onClick={handleEndingContinue}
            className="w-full py-3 px-4 bg-white hover:bg-slate-50 rounded-xl text-left transition-colors shadow-sm border-2 border-slate-100"
          >
            <span className="text-slate-600">Continuer →</span>
          </button>
        ) : (
          currentDialog.choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => handleChoice(choice)}
              disabled={isTyping}
              className={`
                w-full py-3 px-4 bg-white rounded-xl text-left transition-all shadow-sm border-2 border-slate-100
                ${isTyping ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 hover:border-slate-200 hover:shadow-md'}
              `}
            >
              <span className="text-slate-700">{choice.text}</span>
              {choice.effects && (
                <div className="flex gap-2 mt-1">
                  {choice.effects.anxiety && (
                    <span className={`text-xs ${choice.effects.anxiety < 0 ? 'text-green-500' : 'text-red-500'}`}>
                      😰 {choice.effects.anxiety > 0 ? '+' : ''}{choice.effects.anxiety}
                    </span>
                  )}
                  {choice.effects.sociability && (
                    <span className={`text-xs ${choice.effects.sociability > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      👥 {choice.effects.sociability > 0 ? '+' : ''}{choice.effects.sociability}
                    </span>
                  )}
                  {choice.effects.motivation && (
                    <span className={`text-xs ${choice.effects.motivation > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      🔥 {choice.effects.motivation > 0 ? '+' : ''}{choice.effects.motivation}
                    </span>
                  )}
                </div>
              )}
            </button>
          ))
        )}
        
        {/* Cliquer pour afficher tout le texte */}
        {isTyping && (
          <p className="text-center text-xs text-slate-400 mt-2">
            Clique n&apos;importe où pour afficher tout le texte
          </p>
        )}
      </div>
    </div>
  );
}
