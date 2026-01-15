'use client';

import React from 'react';

interface ResidentAvatarProps {
  name: string;
  color: string;
  theme: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ResidentAvatar({ name, color, theme, size = 'md' }: ResidentAvatarProps) {
  const sizeClasses = {
    sm: 'w-16 h-20',
    md: 'w-24 h-32',
    lg: 'w-32 h-44',
  };

  const headSize = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  const bodySize = {
    sm: 'w-12 h-8',
    md: 'w-16 h-12',
    lg: 'w-24 h-16',
  };

  // Couleurs de peau variées style Mii
  const skinColors = ['#FFE0BD', '#F5D0B5', '#D4A574', '#C68642', '#8D5524'];
  const skinColor = skinColors[name.length % skinColors.length];

  // Coiffures simples
  const hairStyles: Record<string, { color: string; style: string }> = {
    leo: { color: '#4A3728', style: 'short' },
    ines: { color: '#1A1A1A', style: 'long' },
    theo: { color: '#C4A484', style: 'messy' },
    maya: { color: '#2C1810', style: 'ponytail' },
    jules: { color: '#3D2314', style: 'medium' },
    zoe: { color: '#8B4513', style: 'messy' },
  };

  const hair = hairStyles[name.toLowerCase()] || { color: '#4A3728', style: 'short' };

  return (
    <div className={`${sizeClasses[size]} relative flex flex-col items-center`}>
      {/* Tête */}
      <div className={`${headSize[size]} rounded-full relative`} style={{ backgroundColor: skinColor }}>
        {/* Cheveux */}
        <div 
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-[110%] h-[60%] rounded-t-full"
          style={{ backgroundColor: hair.color }}
        />
        
        {/* Yeux */}
        <div className="absolute top-[40%] left-0 right-0 flex justify-center gap-[20%]">
          <div className="w-[12%] h-[12%] bg-slate-800 rounded-full" />
          <div className="w-[12%] h-[12%] bg-slate-800 rounded-full" />
        </div>
        
        {/* Expression basée sur le thème */}
        <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2">
          {getExpression(theme, size)}
        </div>

        {/* Joues roses */}
        <div 
          className="absolute bottom-[30%] left-[10%] w-[15%] h-[10%] rounded-full opacity-50"
          style={{ backgroundColor: '#FFB6C1' }}
        />
        <div 
          className="absolute bottom-[30%] right-[10%] w-[15%] h-[10%] rounded-full opacity-50"
          style={{ backgroundColor: '#FFB6C1' }}
        />
      </div>

      {/* Corps */}
      <div 
        className={`${bodySize[size]} -mt-1 rounded-t-full rounded-b-lg`}
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

function getExpression(theme: string, size: string): React.ReactNode {
  const mouthWidth = size === 'lg' ? 'w-4' : size === 'md' ? 'w-3' : 'w-2';
  
  // Expression triste/neutre pour les thèmes
  const expressions: Record<string, React.ReactNode> = {
    homesickness: <div className={`${mouthWidth} h-0.5 bg-slate-600 rounded-full`} />,
    impostor: <div className={`${mouthWidth} h-1 border-b-2 border-slate-600 rounded-b-full`} />,
    procrastination: <div className={`${mouthWidth} h-0.5 bg-slate-600 rounded-full -rotate-6`} />,
    'exam-pressure': <div className={`${mouthWidth} h-1 border-t-2 border-slate-600 rounded-t-full`} />,
    isolation: <div className={`${mouthWidth} h-0.5 bg-slate-600 rounded-full`} />,
    burnout: <div className={`${mouthWidth} h-1 border-t-2 border-slate-600 rounded-t-full`} />,
  };

  return expressions[theme] || <div className={`${mouthWidth} h-0.5 bg-slate-600 rounded-full`} />;
}
