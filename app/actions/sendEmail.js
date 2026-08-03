'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(prevState, formData) {
  const email = formData.get('email');
  const message = formData.get('message');

  if (!email || !message) {
    return { success: false, error: 'Tous les champs sont requis.' };
  }

  try {
    const data = await resend.emails.send({
      from: 'Formulaire de Contact <onboarding@resend.dev>',
      to: 'selleadrien@gmail.com', // 👈 METS EXACTEMENT CETTE ADRESSE ICI !
      subject: 'Nouveau message depuis ton site',
      replyTo: email, // Permet de répondre directement à la personne qui t'a écrit
      text: message,
    });

    if (data.error) {
      return { success: false, error: data.error.message };
    }

    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: "Erreur lors de l'envoi." };
  }
}