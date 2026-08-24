// Type Metadata : définit la structure des métadonnées (title, description…) pour le <head> HTML
import type { Metadata } from "next";

// Geist et Geist_Mono : polices officielles de Vercel, chargées via next/font (optimisation automatique)
import { Geist, Geist_Mono } from "next/font/google";

// Styles globaux appliqués à toute l'application (reset CSS, Tailwind base, etc.)
import "./globals.css";

// Initialise la police sans-serif Geist
// variable : crée une variable CSS "--font-geist-sans" utilisable dans Tailwind/CSS
// subsets : charge uniquement les caractères latins (optimisation du bundle)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Idem pour la version monospace (code, terminaux…)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Métadonnées injectées dans le <head> de chaque page
// Next.js les gère automatiquement (SEO, onglet navigateur, partage réseaux sociaux)
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-sooty-five-46.vercel.app"),
  title: "Emmanuel Poulin — Développeur Web & Mobile Fullstack JavaScript",
  description:
    "Portfolio d'Emmanuel Poulin, développeur junior React, React Native, Node.js et MongoDB. Reconversion après 30 ans d'enseignement en lycée, matières sciences physiques puis spécialité NSI.",
  openGraph: {
    title: "Emmanuel Poulin — Développeur Fullstack JavaScript",
    description:
      "Développeur web et mobile fullstack JavaScript, junior. React, React Native, Node.js et MongoDB — après 30 ans d'enseignement en sciences physiques et NSI.",
    url: "https://portfolio-sooty-five-46.vercel.app",
    siteName: "Emmanuel Poulin",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

// RootLayout : composant racine qui enveloppe TOUTES les pages de l'application
// children : représente le contenu de la page en cours (page.tsx, etc.)
// Readonly<{...}> : TypeScript — interdit la modification de la prop children
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // geistSans.variable + geistMono.variable : active les variables CSS des deux polices sur tout le document
    // h-full : hauteur 100% pour que le body puisse occuper tout l'écran
    // antialiased : lissage des polices (rendu plus net sur écran)
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* min-h-full : hauteur minimale 100% (évite les pages trop courtes) */}
      {/* flex flex-col : mise en colonne pour que le footer reste en bas si ajouté */}
      {/* children : ici sera rendu le contenu de page.tsx (ou toute autre route) */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
