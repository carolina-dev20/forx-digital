import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";

import NotFoundShell from "@/app/components/NotFoundShell";
import sc from "@/app/components/scenes/scenes.module.css";
import "@/app/globals.css";

/**
 * 404 de todo o site (endereços que não existem e chamadas a notFound()).
 * Fica fora do layout [lang], por isso repete a fonte e os estilos globais.
 */
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Página não encontrada | FORX Digital",
  description: "Esta página não existe. Fale com a FORX Digital pelo WhatsApp ou volte para o início.",
  icons: { icon: "/favicon.png", apple: "/apple-icon.png" },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${interTight.variable} h-full antialiased`}>
      {/* Mesmo tema escuro do resto do site. */}
      <body className={`min-h-full flex flex-col ${sc.dark}`} data-theme="dark">
        <NotFoundShell />
      </body>
    </html>
  );
}
