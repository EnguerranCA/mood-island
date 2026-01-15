import Building from '@/components/Building';
import Island from '@/components/Island';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="text-center py-8 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-700 mb-2">
          🏝️ Mood Island
        </h1>
        <p className="text-slate-500 max-w-md mx-auto">
          Aide les habitants de ton île à résoudre leurs problèmes...
          et peut-être les tiens aussi.
        </p>
      </header>

      {/* Île et immeuble */}
      <div className="relative px-4 pb-12">
        <Island />
        <div className="relative z-10 -mt-8">
          <Building />
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center pb-8 px-4">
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
