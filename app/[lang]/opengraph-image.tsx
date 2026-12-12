import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "FORX Digital: sites, Google Meu Negócio, anúncios e agenda online para pequenos negócios",
    "eyebrow": "Marketing, tecnologia e gestão",
    "title": "Mais clientes. Agenda cheia.",
    "highlight": "Zero bagunça."
  },
  "en": {
    "alt": "FORX Digital: websites, Google Business Profile, ads and online booking for small businesses",
    "eyebrow": "Marketing, technology and management",
    "title": "More customers. A full schedule.",
    "highlight": "Zero mess."
  },
  "es": {
    "alt": "FORX Digital: sitios web, Perfil de Empresa en Google, anuncios y agenda online para pequeños negocios",
    "eyebrow": "Marketing, tecnología y gestión",
    "title": "Más clientes. Agenda llena.",
    "highlight": "Cero desorden."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
