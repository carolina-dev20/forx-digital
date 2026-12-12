"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Star, UserRoundCheck } from "lucide-react";

import { BlockHead, d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import { useLang } from "../LangProvider";
import WhatsAppLink from "../WhatsAppLink";
import type { Dict } from "../../i18n";
import ProfileMockup from "./ProfileMockup";

/** Página do serviço (só em português, destino dos anúncios). */
export const GMN_PAGE = "/google-meu-negocio";

const TEXT: Dict<{
  label: string;
  title: string;
  lead: string;
  items: string[];
  badge: string;
  primary: string;
  secondary: string;
  message: string;
  mockup: Parameters<typeof ProfileMockup>[0]["labels"];
  mockupName: string;
}> = {
  pt: {
    label: "GOOGLE MEU NEGÓCIO",
    title: "Sua empresa aparece quando procuram por você no Google?",
    lead: "Quem pesquisa “perto de mim” no Google escolhe entre as 3 empresas do mapa, seja restaurante, loja, clínica ou oficina. Eu configuro seu Google Meu Negócio para a sua estar entre elas.",
    items: ["Perfil completo e otimizado", "Botão de WhatsApp direto no Google", "Mais avaliações de clientes"],
    badge: "A partir de R$ 195/mês · Plano Básico",
    primary: "Ver como funciona",
    secondary: "Falar no WhatsApp",
    message: "Oi! Vim pelo site e quero aparecer no Google Meu Negócio.",
    mockupName: "Sua Empresa",
    mockup: {
      call: "Ligar",
      route: "Rota",
      whatsapp: "WhatsApp",
      open: "Aberto agora · fecha às 19h",
      noPhotos: "Sem fotos",
      noHours: "Horário não informado",
      noReviews: "Nenhuma avaliação",
      category: "Empresa local",
    },
  },
  en: {
    label: "GOOGLE BUSINESS PROFILE",
    title: "Does your business show up when people look for you on Google?",
    lead: "People who search “near me” on Google choose among the 3 businesses on the map, whether it’s a restaurant, shop, clinic or repair shop. I set up your Google Business Profile so yours is one of them.",
    items: ["Complete, optimized profile", "WhatsApp button right on Google", "More customer reviews"],
    badge: "From R$ 195/month · Basic plan",
    primary: "See how it works",
    secondary: "Chat on WhatsApp",
    message: "Hi! I came from the website and I want to show up on Google Business Profile.",
    mockupName: "Your Business",
    mockup: {
      call: "Call",
      route: "Directions",
      whatsapp: "WhatsApp",
      open: "Open now · closes at 7 pm",
      noPhotos: "No photos",
      noHours: "Hours not provided",
      noReviews: "No reviews",
      category: "Local business",
    },
  },
  es: {
    label: "PERFIL DE EMPRESA EN GOOGLE",
    title: "¿Tu empresa aparece cuando te buscan en Google?",
    lead: "Quien busca “cerca de mí” en Google elige entre las 3 empresas del mapa, sea restaurante, tienda, clínica o taller. Configuro tu Perfil de Empresa en Google para que la tuya esté entre ellas.",
    items: ["Perfil completo y optimizado", "Botón de WhatsApp directo en Google", "Más reseñas de clientes"],
    badge: "Desde R$ 195/mes · Plan Básico",
    primary: "Ver cómo funciona",
    secondary: "Hablar por WhatsApp",
    message: "¡Hola! Vengo del sitio web y quiero aparecer en el Perfil de Empresa de Google.",
    mockupName: "Tu Empresa",
    mockup: {
      call: "Llamar",
      route: "Cómo llegar",
      whatsapp: "WhatsApp",
      open: "Abierto ahora · cierra a las 19 h",
      noPhotos: "Sin fotos",
      noHours: "Horario no informado",
      noReviews: "Sin reseñas",
      category: "Negocio local",
    },
  },
};

const ICONS = [UserRoundCheck, MessageCircle, Star];

/** Home: chamada para o Google Meu Negócio (substitui a antiga seção "Quando alguém procura..."). */
export default function GmnHome() {
  const lang = useLang();
  const t = TEXT[lang];

  return (
    <section id="presenca-google" className={`${s.block} scroll-mt-20`} data-tone="light">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <BlockHead label={t.label} title={[{ text: t.title }]} lead={t.lead} />

          <ul className="mt-8 grid gap-3">
            {t.items.map((item, index) => {
              const Icon = ICONS[index] ?? Star;
              return (
                <li
                  key={item}
                  className={`${s.fade} flex items-center gap-3 text-[16px] text-[var(--fg)]`}
                  data-fade
                  style={d(0.06 * index)}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3b0764] text-white">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              );
            })}
          </ul>

          <p className={`${s.fade} mt-7`} data-fade>
            <span className="inline-flex rounded-full bg-[#f1ecfc] px-4 py-2 text-sm font-semibold text-[#3b0764]">
              {t.badge}
            </span>
          </p>

          <div className={`${s.fade} mt-6 flex flex-wrap items-center gap-x-6 gap-y-4`} data-fade>
            {/* A página do serviço existe só em português: mesmo endereço em todos os idiomas. */}
            <Link
              href={GMN_PAGE}
              className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-6 py-3.5 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764]"
            >
              {t.primary}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <WhatsAppLink
              source="home-gmn"
              message={t.message}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#3b0764]! hover:text-[#1a1238]!"
              style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.secondary}
            </WhatsAppLink>
          </div>
        </div>

        <div className={`${s.fade} mx-auto w-full max-w-[420px]`} data-fade style={d(0.1)}>
          <ProfileMockup name={t.mockupName} labels={t.mockup} />
        </div>
      </div>
    </section>
  );
}
