"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Parte da página para onde a âncora aponta ("#projetos" → elemento). */
function alvoDe(hash: string): HTMLElement | null {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

/**
 * Tira a "#âncora" do endereço sem quebrar os links que levam a uma parte da página.
 * - Na mesma página: rola até a parte e o endereço nem muda.
 * - Link para a página em que a pessoa já está (ex.: o logo): volta ao topo.
 * - Vindo de outra página ou de um link antigo: rola normalmente e depois limpa o endereço.
 */
export default function EnderecoLimpo() {
  const pathname = usePathname();

  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.target === "_blank") return;
      if (link.origin !== location.origin || link.pathname !== location.pathname) return;

      // O menu leva 250 ms para fechar, e fechar no meio da rolagem a interrompe.
      const espera = link.closest("header") ? 300 : 0;

      // Link para a própria página, sem âncora (ex.: o logo na home): volta ao topo.
      if (!link.hash) {
        if (link.search && link.search !== location.search) return;
        e.preventDefault();
        setTimeout(() => window.scrollTo({ top: 0 }), espera);
        return;
      }

      const alvo = alvoDe(link.hash);
      if (!alvo) return;

      // Com preventDefault, nem o navegador nem o <Link> mudam o endereço; o onClick do menu continua valendo.
      e.preventDefault();
      setTimeout(() => {
        alvo.scrollIntoView();
        // O teclado continua a partir da parte aberta, como numa âncora comum.
        if (!alvo.hasAttribute("tabindex")) {
          alvo.setAttribute("tabindex", "-1");
          alvo.style.outline = "none";
        }
        alvo.focus({ preventScroll: true });
      }, espera);
    }
    // Na captura, para agir antes do <Link>.
    window.addEventListener("click", aoClicar, true);
    return () => window.removeEventListener("click", aoClicar, true);
  }, []);

  useEffect(() => {
    let espera: ReturnType<typeof setTimeout>;
    function limpar() {
      clearTimeout(espera);
      // Só depois da rolagem até a âncora ter começado.
      espera = setTimeout(() => {
        if (location.href.includes("#")) window.history.replaceState(null, "", location.pathname + location.search);
      }, 400);
    }
    if (document.readyState === "complete") limpar();
    else window.addEventListener("load", limpar);
    window.addEventListener("hashchange", limpar);
    return () => {
      clearTimeout(espera);
      window.removeEventListener("load", limpar);
      window.removeEventListener("hashchange", limpar);
    };
  }, [pathname]);

  return null;
}
