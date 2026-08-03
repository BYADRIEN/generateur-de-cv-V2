export default function Music() {
  // Liste des playlists (remplace les liens par les tiens si besoin)
  const playlists = [
    "https://open.spotify.com/embed/playlist/6VBidBA9TYKZ6kIoWI7hrz?utm_source=generator&theme=0",
    "https://open.spotify.com/embed/playlist/6VBidBA9TYKZ6kIoWI7hrz?utm_source=generator&theme=0",
    "https://open.spotify.com/embed/playlist/6VBidBA9TYKZ6kIoWI7hrz?utm_source=generator&theme=0",
  ];

  return (
    /* ⬇️ REGARDE ICI : id="music" A ÉTÉ AJOUTÉ ⬇️ */
    <section id="music" className="scroll-mt-10 min-h-screen bg-slate-950 text-white py-16 px-6 md:px-12">
      

      <hr className="border-slate-800 max-w-6xl mx-auto my-12" />

      {/* 2. SECTION DU BAS : Titre + Grille de Lecteurs Spotify */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-3xl md:text-5xl font-black tracking-widest uppercase bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent mb-12">
          MA MUSIQUE
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {playlists.map((src, index) => (
            <div 
              key={index} 
              className="p-2 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-purple-500/10"
            >
              <iframe
                data-testid="embed-iframe"
                style={{ borderRadius: "12px" }}
                src={src}
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}