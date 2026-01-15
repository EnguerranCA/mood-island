import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/context/GameContext";
import StatsBar from "@/components/StatsBar";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mood Island - Aventure narrative pour étudiants",
  description: "Résous tes problèmes d'anxiété en aidant les habitants de ton île",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${nunito.variable} font-sans antialiased bg-gradient-to-b from-sky-100 to-emerald-50 min-h-screen`}>
        <GameProvider>
          <StatsBar />
          <main className="pt-16">
            {children}
          </main>
        </GameProvider>
      </body>
    </html>
  );
}
