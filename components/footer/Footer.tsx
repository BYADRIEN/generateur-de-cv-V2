export default function footer(){
    return(
       <footer className="w-full bg-black text-white py-10 border-t border-zinc-800">
  <div className="max-w-5xl mx-auto px-4 flex flex-col items-center justify-center space-y-6 text-center">
    
    {/* Nom du DJ / Branding */}
    <h1 className="text-2xl font-extrabold tracking-widest uppercase bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
      DJ DJETTE
    </h1>

    {/* Liens Réseaux / Musique */}
    <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-zinc-400">
      <a href="#" className="hover:text-purple-400 transition-colors">Instagram</a>
      <a href="#" className="hover:text-purple-400 transition-colors">SoundCloud</a>
      <a href="#" className="hover:text-purple-400 transition-colors">Spotify</a>
      <a href="#" className="hover:text-purple-400 transition-colors">Mixcloud</a>
      <a href="#" className="hover:text-purple-400 transition-colors">Tiktok</a>
      <a href="#" className="hover:text-purple-400 transition-colors">Deezer</a>
       <a href="#" className="hover:text-purple-400 transition-colors">Apple music</a>
    </div>

    {/* Booking Express */}
    <p className="text-xs text-zinc-500">
      Booking & Management : <a href="mailto:booking@djdjette.com" className="text-zinc-300 underline hover:text-purple-400">booking@djdjette.com</a>
    </p>

    {/* Copyright */}
    <p className="text-[10px] text-zinc-600 tracking-wider">
      © {new Date().getFullYear()} DJ DJETTE — ALL RIGHTS RESERVED
    </p>
    <p className="text-[10px] text-zinc-600 tracking-wider">
      Crée par <a className="hover:text-purple-400" href="https://webdevadrien.vercel.app/fr">Adrien.web</a>
    </p>

  </div>
</footer>
    )
}