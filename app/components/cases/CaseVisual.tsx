import Image from "next/image";

import type { Case } from "@/data/cases";
import { ImagePlaceholder } from "../DeviceMockup";

/**
 * Print do site com o Perfil da Empresa no Google por cima (quando houver).
 * Mesmo visual do portfólio da home, usado também na página de cases.
 */
export default function CaseVisual({ item, size = "sm" }: { item: Case; size?: "sm" | "lg" }) {
  const lg = size === "lg";
  const siteW = lg ? 440 : 300;
  const gmbW = lg ? 240 : 190;

  return (
    <div
      className={`relative w-full ${item.google ? (lg ? "pb-36" : "pb-28") : ""}`}
      style={{ maxWidth: siteW }}
    >
      {/* Print do site */}
      {/* Proporção fixa: prints altos não aumentam o card (mostra o topo do site). */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-[var(--panel-line)] bg-white shadow-[0_24px_50px_-28px_rgba(59,7,100,0.45)]">
        {item.imagens.desktop.src ? (
          <Image
            src={item.imagens.desktop.src}
            alt={item.imagens.desktop.alt}
            fill
            sizes={`(min-width: 1024px) ${siteW}px, 90vw`}
            className="object-cover"
            style={{ objectPosition: item.imagens.desktop.foco ?? "top" }}
          />
        ) : (
          <ImagePlaceholder label={item.imagens.desktop.alt} />
        )}
      </div>

      {/* Perfil da Empresa no Google, por cima do site */}
      {item.google?.perfil.src && (
        <figure
          className="absolute bottom-0 right-0 w-[70%] rounded-[14px] bg-white p-2 shadow-[0_24px_60px_-20px_rgba(20,4,40,0.45)] ring-1 ring-black/5 sm:w-[66%]"
          style={{ maxWidth: gmbW }}
        >
          <div className="relative aspect-[510/400] overflow-hidden rounded-[14px]">
            <Image
              src={item.google.perfil.src}
              alt={item.google.perfil.alt}
              fill
              sizes={`${gmbW}px`}
              className="object-cover object-left-top"
            />
            <span className="absolute left-2 top-2 rounded-full bg-[#3b0764] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
              {item.segmento}
            </span>
          </div>
        </figure>
      )}
    </div>
  );
}
