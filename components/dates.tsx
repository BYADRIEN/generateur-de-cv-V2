export default function Dates() {
  return (
    <section className="bg-slate-950 text-white py-20 px-6 md:px-12" id="dates">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* COLONNE GAUCHE : Titre et liste des dates */}
        <div className="space-y-6 text-center md:text-left">
          
          {/* Badge / Sur-titre */}
          <span className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
            Tournée & Live
          </span>

          {/* Titre principal */}
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            MES DATES DE CONCERT
          </h1>

          {/* Bloc d'information quand il n'y a pas de dates */}
          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-sm space-y-3">
            <div className="inline-flex p-3 rounded-full bg-purple-500/10 text-pink-500 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-200">
              Aucun concert pour le moment
            </h3>
            <p className="text-slate-400 text-sm font-light">
              Les prochaines dates arrivent bientôt ! Reste connecté(e) sur mes réseaux pour ne rien rater.
            </p>
          </div>

        </div>

        {/* COLONNE DROITE : Image avec effet glow */}
        <div className="relative group mx-auto w-full max-w-md md:max-w-none">
          {/* Halo lumineux en arrière-plan */}
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>
          
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <img 
              src="https://static-content.rtbf.be/article/image/770x433/0/b/3/363b089eb4f22a8741fea72568bcb86e-1723451593.jpg?webp=1" 
              alt="Scene concert" 
              className="w-full h-[350px] md:h-[450px] object-cover hover:scale-105 transition-transform duration-500 ease-out"
            />
          </div>
        </div>

      </div>
    </section>
  );
}