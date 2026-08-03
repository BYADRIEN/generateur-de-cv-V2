export default function Home() {
  return (
    <section className="relative w-full h-[85vh] flex items-center justify-center text-center overflow-hidden bg-black">
      
      {/* 1. IMAGE D'ARRIÈRE-PLAN (Plein écran + Cover) */}
      <img
        src="https://www.cidj.com/sites/default/files/styles/max_1300x1300/public/2025-01/istock_2181867104.webp?itok=bPfV5pRQ"
        alt="DJ Ambient Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      />

      {/* 2. LE DÉGRADÉ (OVERLAY) */}
      {/* Passe du noir en bas au violet/transparent pour une fusion parfaite */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-950/40 to-transparent z-10" />

      {/* 3. LE CONTENU (Texte & Boutons) */}
      <div className="relative z-20 max-w-3xl px-6 space-y-6">
        
        {/* Badge */}
        <span className="inline-block text-xs font-mono uppercase tracking-[0.3em] text-purple-400 bg-purple-950/60 border border-purple-500/30 px-4 py-1.5 rounded-full backdrop-blur-sm">
          DJ & Producer
        </span>

        {/* Titre Principal */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-white via-slate-200 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
          NIGHT ENERGY
        </h1>

        {/* Description */}
        <p className="text-zinc-300 text-base md:text-lg max-w-lg mx-auto font-light leading-relaxed">
          Découvre mes derniers sets et plonge au cœur d'un univers sonore électrisant.
        </p>

        {/* Boutons d'action */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#music"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Écouter les sets
          </a>
          <a
            href="#booking"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 border border-white/20 font-bold text-white backdrop-blur-sm hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Booking & Contact
          </a>
        </div>

      </div>

    </section>
  );
}