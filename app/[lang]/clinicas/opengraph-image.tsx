import { localizedOg } from "@/app/og";

/** Página só em português: o mesmo texto serve para todos os idiomas. */
const pt = {
  alt: "FORX Digital para clínicas e consultórios: site, Google, anúncios e agenda",
  eyebrow: "Clínicas e consultórios",
  title: "Mais pacientes particulares",
  highlight: "para a sua clínica.",
};

const og = localizedOg({ pt, en: pt, es: pt });

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
