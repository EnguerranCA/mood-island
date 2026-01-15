import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
        >
          ← Retour à l&apos;île
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h1 className="text-3xl font-bold text-slate-700 mb-6">
            🏝️ À propos de Mood Island
          </h1>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-slate-700 mb-3">
              💡 Le concept
            </h2>
            <p className="text-slate-600 leading-relaxed">
              <strong>Mood Island</strong> est une aventure narrative conçue pour les étudiants 
              qui traversent des moments difficiles. En aidant les habitants de ton île à résoudre 
              leurs problèmes, tu explores peut-être aussi tes propres défis.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-slate-700 mb-3">
              🎮 Comment jouer
            </h2>
            <ul className="text-slate-600 space-y-2">
              <li className="flex gap-2">
                <span>1.</span>
                <span>Clique sur un appartement de l&apos;immeuble pour rencontrer son habitant</span>
              </li>
              <li className="flex gap-2">
                <span>2.</span>
                <span>Écoute son histoire et réponds par les choix proposés</span>
              </li>
              <li className="flex gap-2">
                <span>3.</span>
                <span>Tes choix influencent tes jauges (Anxiété, Sociabilité, Motivation)</span>
              </li>
              <li className="flex gap-2">
                <span>4.</span>
                <span>À la fin de chaque histoire, prends un moment pour réfléchir à ta propre situation</span>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-slate-700 mb-3">
              🏠 Les habitants
            </h2>
            <div className="grid gap-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <strong className="text-green-700">Léo</strong>
                <span className="text-slate-600"> — Mal du pays</span>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <strong className="text-purple-700">Inès</strong>
                <span className="text-slate-600"> — Syndrome de l&apos;imposteur</span>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <strong className="text-orange-700">Théo</strong>
                <span className="text-slate-600"> — Procrastination</span>
              </div>
              <div className="p-3 bg-pink-50 rounded-lg">
                <strong className="text-pink-700">Maya</strong>
                <span className="text-slate-600"> — Pression des examens</span>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <strong className="text-blue-700">Jules</strong>
                <span className="text-slate-600"> — Isolation sociale</span>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <strong className="text-yellow-700">Zoé</strong>
                <span className="text-slate-600"> — Burn-out</span>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-slate-700 mb-3">
              ⚠️ Note importante
            </h2>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-amber-800 text-sm">
                Ce jeu est conçu comme un outil de réflexion et de sensibilisation. 
                Il ne remplace en aucun cas un accompagnement professionnel. 
                Si tu traverses des difficultés importantes, n&apos;hésite pas à consulter 
                un professionnel de santé mentale ou à contacter une ligne d&apos;écoute.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-700 mb-3">
              🎨 Inspirations
            </h2>
            <p className="text-slate-600">
              Mood Island s&apos;inspire de jeux comme <em>Tomodachi Life</em>, <em>My Oasis</em>, 
              <em>Arise: A Simple Story</em> et <em>Road 96</em>.
            </p>
          </section>
        </div>

        <div className="text-center mt-8 text-sm text-slate-400">
          Made with 💜 pour les étudiants
        </div>
      </div>
    </div>
  );
}
