import { localizedOg } from "@/app/og";

const og = localizedOg({
  "pt": {
    "alt": "Sistema FORX: CRM, agenda online e lembretes automáticos no WhatsApp (FORX Pro e FORX Clínica)",
    "eyebrow": "Sistema FORX · Pro e Clínica",
    "title": "CRM, agenda e",
    "highlight": "lembretes no WhatsApp."
  },
  "en": {
    "alt": "FORX System: CRM, online booking and automatic WhatsApp reminders (FORX Pro and FORX Clínica)",
    "eyebrow": "FORX System · Pro and Clínica",
    "title": "CRM, booking and",
    "highlight": "WhatsApp reminders."
  },
  "es": {
    "alt": "Sistema FORX: CRM, agenda online y recordatorios automáticos por WhatsApp (FORX Pro y FORX Clínica)",
    "eyebrow": "Sistema FORX · Pro y Clínica",
    "title": "CRM, agenda y",
    "highlight": "recordatorios por WhatsApp."
  }
});

export const generateImageMetadata = og.generateImageMetadata;
export default og.Image;
