import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import Hero from "../components/hero";
import Music from "../components/music";
import Dates from "../components/dates";
import Booking from "../components/booking";
import Bio from "../components/bio"

import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "DJ DJETTE | Site Officiel - Musique, Dates & Booking",
  description: "Découvrez l'univers musical de DJ DJETTE, écoutez ses derniers tracks, consultez ses prochaines dates de concert et réservez-la pour vos événements.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="flex-1">
           <Header />
           <Hero />
            <Bio />
           <Music />
           <Dates />
           <Booking />
          {children}
            <Footer />
          </main>
      </body>
    </html>
  );
}