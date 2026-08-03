import ContactForm from './ContactForm';

export default function dates(){
  return (
    // 👈 AJOUTE id="contact" ET scroll-mt-10 ICI
    <section id="contact" className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden bg-black scroll-mt-10">
      
      {/* 1. IMAGE D'ARRIÈRE-PLAN AVEC OPACITÉ */}
      <img
        src="https://www.pro-event.fr/wp-content/uploads/2024/04/dj-with-dj-front-crowd-1024x683.jpg"
        alt="DJ Ambient Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      />

      {/* 2. LE DÉGRADÉ (OVERLAY) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-950/40 to-transparent -z-10" />

      {/* 3. LE CONTENU (Texte, Boutons...) */}
      <div className="relative z-10 max-w-3xl px-6 space-y-4">
        <ContactForm />
      </div>

    </section>
  )
}