'use client';

export default function Island() {
  return (
    <div className="relative w-full">
      {/* Ciel */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-transparent -z-20" />
      
      {/* Soleil */}
      <div className="absolute top-4 right-8 w-16 h-16 bg-yellow-200 rounded-full shadow-lg animate-pulse">
        <div className="absolute inset-2 bg-yellow-100 rounded-full" />
      </div>
      
      {/* Nuages */}
      <div className="absolute top-8 left-[10%] flex gap-1 opacity-80">
        <div className="w-8 h-6 bg-white rounded-full" />
        <div className="w-12 h-8 bg-white rounded-full -ml-4" />
        <div className="w-8 h-6 bg-white rounded-full -ml-4" />
      </div>
      <div className="absolute top-16 left-[60%] flex gap-1 opacity-60 scale-75">
        <div className="w-8 h-6 bg-white rounded-full" />
        <div className="w-12 h-8 bg-white rounded-full -ml-4" />
        <div className="w-8 h-6 bg-white rounded-full -ml-4" />
      </div>

      {/* Île - Base */}
      <div className="relative mt-20 pt-8">
        {/* Herbe sur les côtés */}
        <div className="absolute -bottom-4 left-0 right-0 h-24 bg-gradient-to-b from-green-300 to-green-400 rounded-[50%] -z-10" />
        
        {/* Arbres gauche */}
        <div className="absolute bottom-0 left-[5%] flex flex-col items-center">
          <div className="w-12 h-12 bg-green-400 rounded-full" />
          <div className="w-10 h-10 bg-green-500 rounded-full -mt-4" />
          <div className="w-3 h-8 bg-amber-700 rounded-sm -mt-2" />
        </div>
        
        {/* Arbres droite */}
        <div className="absolute bottom-0 right-[8%] flex flex-col items-center">
          <div className="w-10 h-10 bg-green-400 rounded-full" />
          <div className="w-8 h-8 bg-green-500 rounded-full -mt-3" />
          <div className="w-2 h-6 bg-amber-700 rounded-sm -mt-2" />
        </div>

        {/* Buissons */}
        <div className="absolute bottom-2 left-[20%] w-8 h-5 bg-green-500 rounded-full" />
        <div className="absolute bottom-1 right-[20%] w-6 h-4 bg-green-400 rounded-full" />
        
        {/* Fleurs */}
        <div className="absolute bottom-3 left-[25%] text-lg">🌸</div>
        <div className="absolute bottom-4 right-[25%] text-lg">🌼</div>
        <div className="absolute bottom-2 left-[35%] text-sm">🌷</div>
      </div>
    </div>
  );
}
