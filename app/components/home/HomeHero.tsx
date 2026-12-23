"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Globe,
  LayoutGrid,
  MapPin,
  Monitor,
  Phone,
  Plus,
  TrendingUp,
  User,
} from "lucide-react";

import WhatsAppLink from "@/app/components/WhatsAppLink";
import CallLink from "@/app/[lang]/empresas/CallLink";
import { useHref, useT } from "@/app/components/LangProvider";
import { PHONE_DISPLAY, type Dict } from "@/app/i18n";
import s from "./HomeHero.module.css";

// ==========================================
// TEXTOS
// ==========================================

type Msg = { from: "user" | "ai"; lines: string[] };

const TEXT: Dict<{
  title: [string, string];
  subtitle: [string, string];
  placeholder: string;
  plans: string;
  online: [string, string];
  call: string;
  send: string;
  services: string;
  items: [string, string, string, string];
  h2: [string, string];
  sub: [string, string];
  live: string;
  chat: Msg[];
  input: string;
}> = {
  pt: {
    title: ["O sistema de crescimento", "completo para a sua empresa."],
    subtitle: ["Site, Google, anúncios e atendimento trabalhando juntos,", "do primeiro clique à venda fechada."],
    placeholder: "Conte o que sua empresa precisa: mais clientes, um site novo, aparecer no Google…",
    plans: "Ver planos e preços",
    online: ["Atendimento ", "100% online"],
    call: `Ligar para ${PHONE_DISPLAY}`,
    send: "Enviar mensagem no WhatsApp",
    services: "O que fazemos",
    items: ["Sites", "Google Meu Negócio", "Tráfego pago", "Sistema FORX"],
    h2: ["Feito para quem quer vender mais.", "Organizado do anúncio à venda."],
    sub: ["Conte o seu objetivo pelo WhatsApp.", "Nós montamos o plano e cuidamos da execução."],
    live: "Exemplo de conversa",
    chat: [
      { from: "user", lines: ["Quero que mais clientes encontrem minha empresa no Google."] },
      {
        from: "ai",
        lines: [
          "Vamos olhar quatro pontos:",
          "",
          "• Perfil no Google Meu Negócio",
          "• Site preparado para as pesquisas",
          "• Anúncios no Google e no Instagram",
          "• Atendimento pelo WhatsApp",
          "",
          "Por onde você quer começar?",
        ],
      },
      { from: "user", lines: ["Recebo mensagens, mas muitas não viram venda."] },
      {
        from: "ai",
        lines: ["Organizamos o atendimento no Sistema FORX: CRM, agenda online e lembretes automáticos no WhatsApp, para nenhum cliente ficar sem resposta."],
      },
      { from: "user", lines: ["Como funcionam os planos e como começamos?"] },
    ],
    input: "Fale com a gente no WhatsApp",
  },
  en: {
    title: ["The complete growth system", "for your business."],
    subtitle: ["Website, Google, ads and customer service working together,", "from the first click to the closed sale."],
    placeholder: "Tell us what your business needs: more customers, a new website, showing up on Google…",
    plans: "See plans and pricing",
    online: ["", "100% online service"],
    call: `Call ${PHONE_DISPLAY}`,
    send: "Send a WhatsApp message",
    services: "What we do",
    items: ["Websites", "Google Business Profile", "Paid ads", "FORX System"],
    h2: ["Built for businesses that want to sell more.", "Organized from the ad to the sale."],
    sub: ["Tell us your goal on WhatsApp.", "We build the plan and take care of the execution."],
    live: "Sample conversation",
    chat: [
      { from: "user", lines: ["I want more customers to find my business on Google."] },
      {
        from: "ai",
        lines: [
          "Let's look at four points:",
          "",
          "• Google Business Profile",
          "• A website ready for search",
          "• Ads on Google and Instagram",
          "• Customer service on WhatsApp",
          "",
          "Where would you like to start?",
        ],
      },
      { from: "user", lines: ["I get messages, but many don't turn into sales."] },
      {
        from: "ai",
        lines: ["We organize your customer service in the FORX System: CRM, online booking and automatic WhatsApp reminders, so no customer goes unanswered."],
      },
      { from: "user", lines: ["How do the plans work and how do we start?"] },
    ],
    input: "Chat with us on WhatsApp",
  },
  es: {
    title: ["El sistema de crecimiento", "completo para tu empresa."],
    subtitle: ["Sitio web, Google, anuncios y atención trabajando juntos,", "del primer clic a la venta cerrada."],
    placeholder: "Cuéntanos qué necesita tu empresa: más clientes, un sitio nuevo, aparecer en Google…",
    plans: "Ver planes y precios",
    online: ["Atención ", "100% online"],
    call: `Llamar al ${PHONE_DISPLAY}`,
    send: "Enviar mensaje por WhatsApp",
    services: "Lo que hacemos",
    items: ["Sitios web", "Perfil de Empresa en Google", "Tráfico pago", "Sistema FORX"],
    h2: ["Hecho para quien quiere vender más.", "Organizado del anuncio a la venta."],
    sub: ["Cuéntanos tu objetivo por WhatsApp.", "Nosotros armamos el plan y nos encargamos de la ejecución."],
    live: "Ejemplo de conversación",
    chat: [
      { from: "user", lines: ["Quiero que más clientes encuentren mi empresa en Google."] },
      {
        from: "ai",
        lines: [
          "Revisemos cuatro puntos:",
          "",
          "• Perfil de Empresa en Google",
          "• Sitio web preparado para las búsquedas",
          "• Anuncios en Google e Instagram",
          "• Atención por WhatsApp",
          "",
          "¿Por dónde quieres empezar?",
        ],
      },
      { from: "user", lines: ["Recibo mensajes, pero muchos no se convierten en ventas."] },
      {
        from: "ai",
        lines: ["Organizamos la atención en el Sistema FORX: CRM, agenda online y recordatorios automáticos por WhatsApp, para que ningún cliente se quede sin respuesta."],
      },
      { from: "user", lines: ["¿Cómo funcionan los planes y cómo empezamos?"] },
    ],
    input: "Escríbenos por WhatsApp",
  },
};

const SERVICE_LINKS = [
  { href: "/criacao-de-sites", Icon: Monitor },
  { href: "/google-meu-negocio", Icon: MapPin },
  { href: "/trafego-pago", Icon: TrendingUp },
  { href: "/sistema-forx", Icon: LayoutGrid },
] as const;

// ==========================================
// ANIMAÇÕES DE ENTRADA (Web Animations API)
// ==========================================

const REVEAL = "cubic-bezier(0.16, 1, 0.3, 1)";
const LIFT = "cubic-bezier(0.22, 1, 0.36, 1)";

type Timeline = Animation[];

function lift(list: Timeline, el: Element | null, at: number, dist: number, dur: number, d: number) {
  if (!el) return;
  list.push(
    el.animate(
      [
        { opacity: 0, transform: `translate3d(0,${dist * d}px,0)` },
        { opacity: 1, transform: "translate3d(0,0,0)" },
      ],
      { duration: dur * 1000, delay: at * 1000, easing: LIFT, fill: "both" },
    ),
  );
}

function maskedLines(list: Timeline, lines: Element[], base: number) {
  lines.forEach((el, i) => {
    list.push(
      el.animate(
        [
          { opacity: 0, transform: "translateY(108%)", offset: 0 },
          { opacity: 1, offset: 0.14 },
          { opacity: 1, transform: "translateY(0)", offset: 1 },
        ],
        { duration: 950, delay: base + i * 90, easing: REVEAL, fill: "both" },
      ),
    );
  });
}

function playHero(root: HTMLElement, d: number): Timeline {
  const q = (sel: string) => root.querySelector(sel);
  const qa = (sel: string) => Array.from(root.querySelectorAll(sel));
  const list: Timeline = [];

  maskedLines(list, qa(`.${s.line}`), 120);
  lift(list, q("[data-subtitle]"), 0.42, 14, 0.65, d);

  const composer = q("[data-composer]");
  if (composer) {
    list.push(
      composer.animate(
        [
          { opacity: 0, transform: `translate3d(0,${22 * d}px,0) scale(0.985)` },
          { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
        ],
        { duration: 950, delay: 540, easing: REVEAL, fill: "both" },
      ),
    );
  }
  lift(list, q("[data-placeholder]"), 0.68, 10, 0.55, d);
  qa("[data-control]").forEach((el, i) => lift(list, el, 0.74 + i * 0.055, 10, 0.5, d));

  const glow = q("[data-glow]");
  if (glow) {
    list.push(
      glow.animate(
        [
          { opacity: 0, clipPath: "inset(0 40% 0 40%)" },
          { opacity: 0.95, clipPath: "inset(0 0% 0 0%)" },
        ],
        { duration: 800, delay: 840, easing: REVEAL, fill: "both" },
      ),
    );
  }
  qa("[data-brand]").forEach((el, i) => lift(list, el, 0.98 + i * 0.06, 12, 0.5, d));
  return list;
}

function playChat(root: HTMLElement, d: number): Timeline {
  const q = (sel: string) => root.querySelector(sel);
  const qa = (sel: string) => Array.from(root.querySelectorAll(sel));
  const list: Timeline = [];

  maskedLines(list, qa(`.${s.line}`), 0);
  lift(list, q("[data-sub]"), 0.3, 14, 0.65, d);

  const panel = q("[data-panel]");
  if (panel) {
    list.push(
      panel.animate(
        [
          { opacity: 0, transform: `translate3d(0,${26 * d}px,0) scale(0.985)` },
          { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
        ],
        { duration: 1000, delay: 400, easing: REVEAL, fill: "both" },
      ),
    );
  }
  lift(list, q("[data-live]"), 0.68, 10, 0.5, d);

  // O cartão do chat só se move: o fade vem do painel.
  const chat = q("[data-chat]");
  if (chat) {
    list.push(
      chat.animate(
        [{ transform: `translate3d(0,${18 * d}px,0)` }, { transform: "translate3d(0,0,0)" }],
        { duration: 850, delay: 720, easing: REVEAL, fill: "both" },
      ),
    );
  }
  qa("[data-msg]").forEach((el, i) => lift(list, el, 0.88 + i * 0.065, 10, 0.5, d));
  lift(list, q("[data-inputbar]"), 1.24, 10, 0.5, d);
  return list;
}

/** Espera a linha do tempo terminar, depois libera o estado final (e cancela as animações). */
function finish(list: Timeline, done: () => void) {
  Promise.all(list.map((a) => a.finished))
    .catch(() => undefined)
    .then(() => {
      done();
      list.forEach((a) => a.cancel());
    });
}

// ==========================================
// COMPONENTE
// ==========================================

export default function HomeHero() {
  const t = useT(TEXT);
  const href = useHref();

  const heroRef = useRef<HTMLElement>(null);
  const chatRef = useRef<HTMLElement>(null);
  const [heroEntrance, setHeroEntrance] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [chatEntrance, setChatEntrance] = useState(true);

  // Topo: começa assim que a fonte estiver pronta (espera no máximo 400 ms).
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let list: Timeline = [];
    let cancelled = false;

    if (reduce || !Element.prototype.animate) {
      setHeroEntrance(false);
      setHeroReady(true);
      return;
    }
    const d = window.matchMedia("(max-width: 680px)").matches ? 0.7 : 1;
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 400))]).then(() => {
      if (cancelled) return;
      list = playHero(root, d);
      finish(list, () => {
        if (cancelled) return;
        setHeroEntrance(false);
        setHeroReady(true);
      });
    });
    return () => {
      cancelled = true;
      list.forEach((a) => a.cancel());
    };
  }, []);

  // Chat: roda uma vez, quando a seção entra na tela.
  useEffect(() => {
    const root = chatRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !Element.prototype.animate || !("IntersectionObserver" in window)) {
      setChatEntrance(false);
      return;
    }
    const d = window.matchMedia("(max-width: 680px)").matches ? 0.7 : 1;
    let list: Timeline = [];
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        list = playChat(root, d);
        finish(list, () => {
          if (!cancelled) setChatEntrance(false);
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );
    io.observe(root);
    return () => {
      cancelled = true;
      io.disconnect();
      list.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <>
      {/* SEÇÃO 1: TÍTULO + CAIXA DE MENSAGEM + SERVIÇOS */}
      <section
        ref={heroRef}
        className={s.one}
        data-entrance={heroEntrance ? "" : undefined}
        data-ready={heroReady ? "" : undefined}
      >
        <div className={s.hero}>
          <h1 className={s.title}>
            <span className={s.mask}><span className={s.line}>{t.title[0]}</span></span>{" "}
            <span className={s.mask}><span className={s.line}>{t.title[1]}</span></span>
          </h1>

          <p className={s.subtitle} data-enter data-subtitle>
            {t.subtitle[0]} <br />
            {t.subtitle[1]}
          </p>

          <div className={s.shell} data-enter data-composer>
            <div className={s.composer}>
              <div className={s.glow} data-enter data-glow aria-hidden="true" />

              <p className={s.placeholder} data-enter data-placeholder>
                {t.placeholder}
              </p>

              <div className={s.controls}>
                <Link
                  href={href("/precos")}
                  className={`${s.chip} ${s.round}`}
                  aria-label={t.plans}
                  title={t.plans}
                  data-enter
                  data-control
                >
                  <Plus strokeWidth={1.9} aria-hidden="true" />
                </Link>
                <span className={`${s.chip} ${s.pill}`} data-enter data-control>
                  <Globe strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    {t.online[0] && <span className={s.pillLong}>{t.online[0]}</span>}
                    {t.online[1]}
                  </span>
                </span>
                <span className={s.spacer} />
                <span className={s.ctl} data-enter data-control>
                  <CallLink source="hero_ligar" className={s.mic} ariaLabel={t.call}>
                    <Phone strokeWidth={1.8} aria-hidden="true" />
                  </CallLink>
                </span>
                <span className={s.ctl} data-enter data-control>
                  <WhatsAppLink source="hero_mais_clientes" className={s.send} aria-label={t.send}>
                    <span className={s.sendInner}>
                      <ArrowUp color="#fafafa" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </WhatsAppLink>
                </span>
              </div>
            </div>
          </div>
        </div>

        <nav className={s.trust} aria-label={t.services}>
          {SERVICE_LINKS.map(({ href: path, Icon }, i) => (
            <Link key={path} href={href(path)} className={s.brand} data-enter data-brand>
              <Icon strokeWidth={1.8} aria-hidden="true" />
              {t.items[i]}
            </Link>
          ))}
        </nav>
      </section>

      {/* SEÇÃO 2: EXEMPLO DE CONVERSA */}
      <section ref={chatRef} className={s.two} data-entrance={chatEntrance ? "" : undefined}>
        <div className={s.wrap}>
          <div className={s.head}>
            <h2 className={s.h2}>
              <span className={s.mask}><span className={s.line}>{t.h2[0]}</span></span>{" "}
              <span className={s.mask}><span className={s.line}>{t.h2[1]}</span></span>
            </h2>
            <p className={s.sub} data-enter data-sub>
              {t.sub[0]} <br />
              {t.sub[1]}
            </p>
          </div>

          <div className={s.panel} data-enter data-panel>
            <div className={s.live} data-enter data-live>
              <span className={s.dot} aria-hidden="true" />
              {t.live}
            </div>

            <div className={s.chat} data-chat>
              <div className={s.messages}>
                {t.chat.map((m, i) => (
                  <div key={i} className={`${s.msg} ${m.from === "user" ? s.user : s.ai}`} data-enter data-msg>
                    {m.from === "ai" && <span className={`${s.avatar} ${s.aiAv}`} aria-hidden="true" />}
                    <div className={s.bubble}>
                      {m.lines.length === 1
                        ? m.lines[0]
                        : m.lines.map((line, j) =>
                            line ? (
                              <span key={j} className={s.bubbleLine}>{line}</span>
                            ) : (
                              <span key={j} className={s.bubbleGap} />
                            ),
                          )}
                    </div>
                    {m.from === "user" && (
                      <span className={`${s.avatar} ${s.userAv}`} aria-hidden="true">
                        <User color="#f2f2f2" strokeWidth={1.6} />
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <WhatsAppLink source="home_chat_whatsapp" className={s.inputbar} data-enter data-inputbar>
                <span className={s.inputInner}>
                  <span className={s.inputPh}>{t.input}</span>
                  <span className={s.inputSend} aria-hidden="true">
                    <ArrowUp color="#fff" strokeWidth={2.2} />
                  </span>
                </span>
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
