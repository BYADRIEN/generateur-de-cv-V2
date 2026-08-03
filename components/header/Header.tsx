"use client";

import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/90 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. Logo / Nom d'artiste */}
        <a 
          href="#" 
          className="text-2xl font-extrabold tracking-widest uppercase bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          DJ DJETTE
        </a>

        {/* 2. Navigation ordinateur */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-zinc-300">
          <a href="#bio" className="hover:text-purple-500 transition-colors">À propos</a>
          <a href="#music" className="hover:text-purple-500 transition-colors">Ma musique</a>
          <a href="#dates" className="hover:text-purple-500 transition-colors">Dates</a>
        </nav>

        {/* 3. Bouton d'action ordinateur (Booking) */}
        <div className="hidden md:block">
          <a 
            href="#booking" 
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-purple-500 hover:text-white transition-all rounded-full"
          >
            Contactez-moi
          </a>
        </div>

        {/* 4. Bouton Hamburger (Mobile uniquement) */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-zinc-300 hover:text-white focus:outline-none p-2"
          aria-label="Ouvrir le menu"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              // Icône Croix (Fermer)
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M6 18L18 6M6 6l12 12" 
              />
            ) : (
              // Icône Hamburger
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            )}
          </svg>
        </button>

      </div>

      {/* 5. Menu déroulant Mobile */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-800 px-6 pt-4 pb-6 flex flex-col space-y-4">
          <a 
            href="#bio" 
            onClick={() => setIsOpen(false)}
            className="text-zinc-300 hover:text-purple-500 text-sm font-medium transition-colors"
          >
            À propos
          </a>
          <a 
            href="#music" 
            onClick={() => setIsOpen(false)}
            className="text-zinc-300 hover:text-purple-500 text-sm font-medium transition-colors"
          >
            Ma musique
          </a>
          <a 
            href="#dates" 
            onClick={() => setIsOpen(false)}
            className="text-zinc-300 hover:text-purple-500 text-sm font-medium transition-colors"
          >
            Dates
          </a>
          <a 
            href="#booking" 
            onClick={() => setIsOpen(false)}
            className="inline-block text-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-purple-500 hover:text-white transition-all rounded-full w-full"
          >
            Contactez-moi
          </a>
        </div>
      )}
    </header>
  );
}