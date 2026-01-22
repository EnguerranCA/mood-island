'use client';

import Image from 'next/image';

export default function Island() {
  return null; // Plus de décoration, seulement les images
}

// Composant séparé pour le sol de l'île (à afficher SOUS l'immeuble)
export function IslandGround() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Image de l'île */}
      <Image 
        src="/island.png" 
        alt="Île" 
        width={800} 
        height={300}
        className="w-full h-auto"
        priority
      />
    </div>
  );
}
