import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "Conteúdo para redes sociais com a FORX Digital: artes, legendas e calendário de publicações para Instagram e Facebook",
    "eyebrow": "Redes sociais",
    "title": "Perfil parado também",
    "highlight": "afasta clientes."
  },
  "en": {
    "alt": "Social media content with FORX Digital: graphics, captions and a posting calendar for Instagram and Facebook",
    "eyebrow": "Social media",
    "title": "An inactive profile",
    "highlight": "can lose customers."
  },
  "es": {
    "alt": "Contenido para redes sociales con FORX Digital: diseños, textos y calendario de publicaciones para Instagram y Facebook",
    "eyebrow": "Redes sociales",
    "title": "Un perfil inactivo",
    "highlight": "también aleja clientes."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
