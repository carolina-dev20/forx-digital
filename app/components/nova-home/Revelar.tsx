"use client";

import { useEffect } from "react";

/** Quanto da tela, de baixo para cima, o item precisa subir antes de aparecer. */
const LINHA = 0.38;
const ALVOS = ".revela, .revela-lista > *";

/**
 * Animação ao rolar da home e de /clinicas (estilos em globals.css).
 * O HTML chega visível: só o que ainda está abaixo da linha é escondido, e volta quando a pessoa chega nele.
 * Sem JavaScript, ou com "movimento reduzido", tudo fica visível desde o começo.
 */
export default function Revelar() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const linha = () => innerHeight * (1 - LINHA);
    const itens = [...document.querySelectorAll<HTMLElement>(ALVOS)].filter(
      (el) => !("surge" in el.dataset) && el.getBoundingClientRect().top > linha(),
    );

    /** Itens que chegam juntos aparecem um depois do outro. */
    function mostrar(lista: Element[]) {
      lista.forEach((el, i) => {
        if (!(el instanceof HTMLElement) || !("espera" in el.dataset)) return;
        el.style.setProperty("--i", String(Math.min(i, 5)));
        delete el.dataset.espera;
        el.dataset.surge = "";
        observador.unobserve(el);
      });
    }

    const observador = new IntersectionObserver(
      (entradas) =>
        // Também conta quem já passou da linha num pulo (âncora ou rolagem rápida).
        mostrar(entradas.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).map((e) => e.target)),
      { rootMargin: `0px 0px -${LINHA * 100}% 0px` },
    );

    for (const el of itens) {
      el.dataset.espera = "";
      observador.observe(el);
    }

    // Fim da página: o que não consegue subir até a linha aparece mesmo assim.
    function aoRolar() {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) mostrar(itens);
    }
    // Teclado: o foco nunca fica num item escondido.
    function aoFocar(event: FocusEvent) {
      const el = event.target instanceof Element ? event.target.closest("[data-espera]") : null;
      if (el) mostrar([el]);
    }
    addEventListener("scroll", aoRolar, { passive: true });
    document.addEventListener("focusin", aoFocar);

    return () => {
      observador.disconnect();
      removeEventListener("scroll", aoRolar);
      document.removeEventListener("focusin", aoFocar);
      for (const el of itens) delete el.dataset.espera;
    };
  }, []);

  return null;
}
