export default function header(){
    return(
       <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-black border-b border-zinc-800/80">
  <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
    
    {/* 1. Logo / Nom d'artiste */}
    <a href="" className="text-2xl font-extrabold tracking-widest uppercase bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
      DJ DJETTE
    </a>

    {/* 2. Navigation centrale */}
    <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-zinc-300">
      <a href="#about" className="hover:text-purple-500 transition-colors">A propos</a>
      <a href="#music" className="hover:text-purple-500 transition-colors">Ma musique</a>
      <a href="#events" className="hover:text-purple-500 transition-colors">Dates</a>
    </nav>

    {/* 3. Bouton d'action (Booking) */}
    <div>
      <a 
        href="#booking" 
        className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-purple-500 hover:text-white transition-all rounded-full"
      >
        Contactez-moi
      </a>
    </div>

  </div>
</header>
    )
}