'use client';

import { useActionState } from 'react';
import { sendEmail } from '@/app/actions/sendEmail';

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendEmail, null);

  return (
    <section className="min-h-screen text-white py-20 px-6 md:px-12 flex items-center justify-center">
      <div className="w-full max-w-xl space-y-8">
        
        {/* En-tête de section */}
        <div className="text-center space-y-3">
          <span className="text-pink-400 font-semibold tracking-widest uppercase text-sm drop-shadow-md">
            Contact & Booking
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg">
            ME CONTACTER
          </h1>
          <p className="text-slate-200 text-sm font-light drop-shadow">
            Une question, une proposition de date ou un projet ? Laisse-moi un message.
          </p>
        </div>

        {/* Formulaire 100% transparent avec bordure fine pour structurer */}
        <form
          action={formAction}
          className="bg-transparent border border-white/20 p-8 rounded-3xl space-y-6 shadow-2xl"
        >
          {/* Champ Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white mb-2 drop-shadow">
              Votre E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="ex: jean@gmail.com"
              className="w-full px-4 py-3 bg-black/50 border border-white/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition duration-200"
            />
          </div>

          {/* Champ Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-white mb-2 drop-shadow">
              Votre Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Écrivez votre message ici..."
              className="w-full px-4 py-3 bg-black/50 border border-white/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition duration-200 resize-none"
            />
          </div>

          {/* Bouton de soumission */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-white shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 transition-all duration-300 cursor-pointer"
          >
            {isPending ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>

          {/* Retours visuels (Succès / Erreur) */}
          {state?.success && (
            <div className="p-4 rounded-xl bg-green-950/80 border border-green-500/40 text-green-300 text-sm font-medium text-center">
              ✅ Message envoyé avec succès !
            </div>
          )}

          {state?.error && (
            <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-sm font-medium text-center">
              ❌ {state.error}
            </div>
          )}
        </form>

      </div>
    </section>
  );
}