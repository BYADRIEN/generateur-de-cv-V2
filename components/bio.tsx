export default function Bio() {
  return (
    <section className="bg-slate-950 text-white py-20 px-6 md:px-12" id="bio">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* COLONNE GAUCHE : Photo */}
        <div className="relative group mx-auto w-full max-w-md md:max-w-none">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>
          
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <img 
              src="https://dutchdjworld.com/wp-content/uploads/2019/06/Julian-in-studio-e1570912490739-1000x500.jpg" 
              alt="Portrait DJ" 
              className="w-full h-[450px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-500 ease-out"
            />
          </div>
        </div>

        {/* COLONNE DROITE : Contenu texte */}
        <div className="space-y-6 text-center md:text-left">
          
          <span className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
            Bio & Parcours
          </span>

          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            À PROPOS DE MOI
          </h1>

          <div className="space-y-4 text-slate-300 leading-relaxed font-light">
            <p>
              Passionné par le son et l'énergie du live, je crée des sets immersifs qui mélangent sonorités électroniques, rythmes percutants et atmosphères envoûtantes. Chaque mix est pensé comme un voyage où la musique devient un langage universel.
            </p>
            <p>
              Basé entre studio et scènes, j'explore constamment de nouvelles textures sonores pour offrir au public des performances uniques et mémorables, qu'il s'agisse de DJ sets intimes ou de grands événements.
            </p>
          </div>

          {/* BOUTON CORRIGÉ AVEC LE # */}
          <div className="pt-4">
            <a 
              href="#music" 
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
            >
              <span>Viens découvrir mes sons</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}