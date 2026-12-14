import type { Metadata } from "next";
import { LayoutGrid, MessageCircle, PencilLine, ShoppingBag, Smartphone } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SplitHero, { HeroPanel } from "@/app/components/scenes/SplitHero";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { BlockHead, CtaGlow, SceneEffectsRoot } from "@/app/components/scenes/blocks";
import { FeatureCards, StepCards } from "@/app/components/scenes/cards";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import { breadcrumbSchema, jsonLd, pageMetadata, serviceSchema } from "@/app/seo";

/**
 * /catalogo-de-produtos: site com catálogo (vitrine, sem carrinho nem pagamento online)
 * e painel em que o próprio cliente cadastra, edita e tira produtos e preços.
 */
const PATH = "/catalogo-de-produtos";

type Feature = { title: string; description: string };

const TEXT: Dict<{
  title: string;
  name: string;
  description: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  heroNote: string;
  panelSubtitle: string;
  panel: string[];
  featuresLabel: string;
  featuresTitle: [string, string];
  featuresLead: string;
  features: Feature[];
  processLabel: string;
  processTitle: [string, string];
  steps: Feature[];
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
  whatsapp: string;
}> = {
  pt: {
    title: "Catálogo de produtos online com painel para editar",
    name: "Catálogo de produtos",
    description:
      "Site com catálogo dos seus produtos e preços, botão para o cliente chamar no WhatsApp e um painel simples para você mesmo cadastrar, editar e tirar produtos.",
    eyebrow: "CATÁLOGO DE PRODUTOS",
    hero: ["Seus produtos no site.", "Você mesmo atualiza."],
    lead: "Um catálogo online com seus produtos e preços, que o cliente vê pelo celular e chama no WhatsApp. Pelo painel, você cadastra, edita e tira produtos e muda preços quando quiser, sem depender de ninguém.",
    heroNote: "Sem carrinho: o cliente escolhe no catálogo e fala com você no WhatsApp.",
    panelSubtitle: "O que vem no catálogo",
    panel: [
      "Vitrine com produtos e preços",
      "Botão para chamar no WhatsApp",
      "Painel para editar produtos e preços",
      "Pronto para o celular",
    ],
    featuresLabel: "O QUE VOCÊ RECEBE",
    featuresTitle: ["Uma vitrine que vende", "e que você mesmo mantém."],
    featuresLead: "Feito para quem quer mostrar os produtos com preço e receber os pedidos pelo WhatsApp.",
    features: [
      { title: "Vitrine organizada", description: "Seus produtos com nome, foto, descrição e preço, num endereço próprio para divulgar no Instagram, no Google e no WhatsApp." },
      { title: "Chamada pelo WhatsApp", description: "O cliente vê o que gostou e toca no botão para falar com você. Sem carrinho e sem pagamento no site: a venda é combinada na conversa." },
      { title: "Painel de produtos e preços", description: "Você entra no painel para cadastrar um produto novo, editar um que já existe, tirar o que acabou e mudar preços." },
      { title: "Feito para o celular", description: "A maior parte dos clientes vai abrir pelo celular, então o catálogo é pensado primeiro para a tela pequena." },
    ],
    processLabel: "COMO FUNCIONA",
    processTitle: ["Do primeiro contato", "ao catálogo no ar."],
    steps: [
      { title: "Conversamos", description: "Você conta o que vende e como os clientes costumam pedir." },
      { title: "Montamos o catálogo", description: "Criamos o site com a sua marca e os primeiros produtos já cadastrados." },
      { title: "Você recebe o painel", description: "Mostramos como cadastrar, editar e tirar produtos e mudar preços." },
      { title: "Atualize quando quiser", description: "Mudou o preço ou chegou novidade? Você mesmo atualiza pelo painel." },
    ],
    ctaLabel: "VAMOS MONTAR O SEU?",
    ctaTitle: ["Mostre seus produtos", "e receba pedidos no WhatsApp."],
    ctaText: "Converse com a FORX e veja como fica o catálogo para o seu negócio.",
    ctaButton: "Quero meu catálogo",
    whatsapp: "Oi! Vim pelo site da FORX e quero um catálogo de produtos.",
  },
  en: {
    title: "Online product catalog with an editing panel",
    name: "Product catalog",
    description:
      "A website with your products and prices, a button for customers to message you on WhatsApp, and a simple panel to add, edit and remove products yourself.",
    eyebrow: "PRODUCT CATALOG",
    hero: ["Your products online.", "You keep them updated."],
    lead: "An online catalog with your products and prices that customers browse on their phones and then message you on WhatsApp. From the panel, you add, edit and remove products and change prices whenever you want, without depending on anyone.",
    heroNote: "No cart: customers pick from the catalog and talk to you on WhatsApp.",
    panelSubtitle: "What the catalog includes",
    panel: [
      "Showcase with products and prices",
      "Button to message you on WhatsApp",
      "Panel to edit products and prices",
      "Built for phones",
    ],
    featuresLabel: "WHAT YOU GET",
    featuresTitle: ["A showcase that sells", "and that you maintain yourself."],
    featuresLead: "Made for businesses that want to show products with prices and take orders on WhatsApp.",
    features: [
      { title: "Organized showcase", description: "Your products with name, photo, description and price, at your own address to share on Instagram, Google and WhatsApp." },
      { title: "Orders through WhatsApp", description: "Customers see what they like and tap the button to talk to you. No cart and no online payment: the sale is arranged in the chat." },
      { title: "Products and prices panel", description: "Log in to the panel to add a new product, edit an existing one, remove what sold out and change prices." },
      { title: "Built for phones", description: "Most customers will open it on their phones, so the catalog is designed for small screens first." },
    ],
    processLabel: "HOW IT WORKS",
    processTitle: ["From the first chat", "to a live catalog."],
    steps: [
      { title: "We talk", description: "You tell us what you sell and how customers usually order." },
      { title: "We build the catalog", description: "We create the website with your brand and the first products already added." },
      { title: "You get the panel", description: "We show you how to add, edit and remove products and change prices." },
      { title: "Update anytime", description: "New price or new arrivals? You update it yourself in the panel." },
    ],
    ctaLabel: "SHALL WE BUILD YOURS?",
    ctaTitle: ["Show your products", "and get orders on WhatsApp."],
    ctaText: "Talk to FORX and see how the catalog would look for your business.",
    ctaButton: "I want my catalog",
    whatsapp: "Hi! I came from the FORX website and I want a product catalog.",
  },
  es: {
    title: "Catálogo de productos online con panel para editar",
    name: "Catálogo de productos",
    description:
      "Sitio con el catálogo de tus productos y precios, botón para que el cliente te escriba por WhatsApp y un panel simple para que tú mismo agregues, edites y quites productos.",
    eyebrow: "CATÁLOGO DE PRODUCTOS",
    hero: ["Tus productos en la web.", "Tú mismo los actualizas."],
    lead: "Un catálogo online con tus productos y precios, que el cliente ve desde el celular y te escribe por WhatsApp. Desde el panel, agregas, editas y quitas productos y cambias precios cuando quieras, sin depender de nadie.",
    heroNote: "Sin carrito: el cliente elige en el catálogo y habla contigo por WhatsApp.",
    panelSubtitle: "Qué incluye el catálogo",
    panel: [
      "Vitrina con productos y precios",
      "Botón para escribir por WhatsApp",
      "Panel para editar productos y precios",
      "Listo para el celular",
    ],
    featuresLabel: "LO QUE RECIBES",
    featuresTitle: ["Una vitrina que vende", "y que tú mismo mantienes."],
    featuresLead: "Pensado para quien quiere mostrar sus productos con precio y recibir pedidos por WhatsApp.",
    features: [
      { title: "Vitrina organizada", description: "Tus productos con nombre, foto, descripción y precio, en una dirección propia para compartir en Instagram, Google y WhatsApp." },
      { title: "Pedidos por WhatsApp", description: "El cliente ve lo que le gusta y toca el botón para hablar contigo. Sin carrito ni pago en el sitio: la venta se acuerda en la conversación." },
      { title: "Panel de productos y precios", description: "Entras al panel para agregar un producto nuevo, editar uno existente, quitar lo que se agotó y cambiar precios." },
      { title: "Hecho para el celular", description: "La mayoría de los clientes lo abrirá desde el celular, así que el catálogo se piensa primero para pantallas pequeñas." },
    ],
    processLabel: "CÓMO FUNCIONA",
    processTitle: ["Del primer contacto", "al catálogo publicado."],
    steps: [
      { title: "Conversamos", description: "Nos cuentas qué vendes y cómo suelen pedir tus clientes." },
      { title: "Armamos el catálogo", description: "Creamos el sitio con tu marca y los primeros productos ya cargados." },
      { title: "Recibes el panel", description: "Te mostramos cómo agregar, editar y quitar productos y cambiar precios." },
      { title: "Actualiza cuando quieras", description: "¿Cambió un precio o llegó algo nuevo? Lo actualizas tú mismo en el panel." },
    ],
    ctaLabel: "¿ARMAMOS EL TUYO?",
    ctaTitle: ["Muestra tus productos", "y recibe pedidos por WhatsApp."],
    ctaText: "Habla con FORX y mira cómo quedaría el catálogo para tu negocio.",
    ctaButton: "Quiero mi catálogo",
    whatsapp: "¡Hola! Vengo del sitio de FORX y quiero un catálogo de productos.",
  },
};

const FEATURE_ICONS = [LayoutGrid, MessageCircle, PencilLine, Smartphone];

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = TEXT[lang];
  return pageMetadata({ lang, title: t.title, description: t.description, path: PATH });
}

export default async function CatalogoDeProdutosPage() {
  const lang = await getLang();
  const t = TEXT[lang];

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbSchema(lang, [{ name: t.name, path: PATH }]),
          serviceSchema({ lang, name: t.name, description: t.description, path: PATH }),
        ])}
      />
      <MegaMenu />
      <SplitHero
        eyebrow={t.eyebrow}
        title={{ before: t.hero[0], highlight: t.hero[1] }}
        description={t.lead}
        primary={{ label: t.ctaButton, whatsapp: { source: "catalogo_hero", message: t.whatsapp } }}
        note={t.heroNote}
        aside={
          <HeroPanel
            icon={<ShoppingBag size={22} aria-hidden="true" />}
            title={t.name}
            subtitle={t.panelSubtitle}
            items={t.panel}
          />
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        <section className={s.block} data-tone="light">
          <BlockHead
            label={t.featuresLabel}
            title={[{ text: t.featuresTitle[0] }, { br: true }, { text: ` ${t.featuresTitle[1]}` }]}
            lead={t.featuresLead}
          />
          <FeatureCards
            columns={2}
            items={t.features.map((feature, index) => {
              const Icon = FEATURE_ICONS[index];
              return { icon: <Icon size={20} aria-hidden="true" />, title: feature.title, text: feature.description };
            })}
          />
        </section>

        <section className={s.block} data-tone="light">
          <BlockHead
            label={t.processLabel}
            title={[{ text: t.processTitle[0] }, { br: true }, { text: ` ${t.processTitle[1]}` }]}
          />
          <StepCards steps={t.steps.map((step) => ({ title: step.title, text: step.description }))} />
        </section>

        <div id="contato">
          <CtaGlow
            label={t.ctaLabel}
            title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
            text={t.ctaText}
            button={{ label: t.ctaButton, whatsapp: { source: "catalogo_final", message: t.whatsapp } }}
          />
        </div>
      </SceneEffectsRoot>
      <SmallFooter />
      <WhatsAppFloat source="catalogo_flutuante" message={t.whatsapp} />
    </main>
  );
}
