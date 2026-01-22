import Building from '@/components/Building';
import Island, { IslandGround } from '@/components/Island';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Fond ciel qui se répète horizontalement */}
      <div 
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: 'url(/sky.png)',
          backgroundSize: 'auto 100%',
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'top center',
        }}
      />
      
      {/* Ciel et éléments en haut */}
      <div className="relative px-4">
        <Island />
      </div>
      
      {/* Titre en police pixel par-dessus l'immeuble */}
      <div className="mt-20 absolute z-20 text-center -mb-8 w-full">
        <h1 className="font-[family-name:var(--font-pixel)] text-2xl md:text-6xl text-white drop-shadow-xl">
           Mood Island
        </h1>
      </div>
      
      {/* Immeuble */}
      <div className="relative z-10 px-4">
        <Building />
      </div>
      
      {/* Sol de l'île (sous l'immeuble) */}
      <div className="relative px-4 -mt-2">
        <IslandGround />
      </div>

      {/* Instructions */}
      <div className="text-center pb-8 px-4 mt-8">
        <p className="text-sm text-slate-400 mb-4">
          Clique sur un appartement pour parler à son habitant
        </p>
        <Link 
          href="/about"
          className="text-sm text-blue-400 hover:text-blue-500 underline"
        >
          À propos du jeu
        </Link>
      </div>
    </div>
  );
}
