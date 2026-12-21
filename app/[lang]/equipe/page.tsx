import type { Metadata } from "next";

import MegaMenu from "@/app/components/MegaMenu";
import TeamSection from "@/app/components/TeamSection";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { SceneEffectsRoot } from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/app/seo";

const PATH = "/equipe";

const META: Dict<{ title: string; description: string; crumb: string }> = {
  pt: {
    title: "Conheça nossa equipe",
    description: "Conheça as pessoas por trás dos projetos da FORX Digital e veja quem transforma boas ideias em experiências digitais.",
    crumb: "Equipe",
  },
  en: {
    title: "Meet our team",
    description: "Meet the people behind FORX Digital projects and see who turns good ideas into digital experiences.",
    crumb: "Team",
  },
  es: {
    title: "Conoce a nuestro equipo",
    description: "Conoce a las personas detrás de los proyectos de FORX Digital y descubre quién transforma buenas ideas en experiencias digitales.",
    crumb: "Equipo",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const meta = META[lang];
  return pageMetadata({ lang, title: meta.title, description: meta.description, path: PATH });
}

export default async function TeamPage() {
  const lang = await getLang();
  const meta = META[lang];

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(lang, [{ name: meta.crumb, path: PATH }]))}
      />
      <MegaMenu />
      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        <TeamSection withNote />
      </SceneEffectsRoot>
      <SmallFooter />
      <WhatsAppFloat source="equipe_flutuante" />
    </main>
  );
}
