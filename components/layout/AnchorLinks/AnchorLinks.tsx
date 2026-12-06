"use client";

import { useEffect } from "react";

/**
 * Los links internos (#shows, #contacto, etc.) llevan a la sección sin dejar
 * el "#..." en la barra de direcciones: la URL se queda siempre limpia.
 * El desplazamiento suave y el margen de la barra superior los pone el CSS
 * (scroll-behavior y scroll-margin-top).
 */
export function AnchorLinks() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = (e.target as Element).closest?.("a[href^='#']");
      if (!link) return;

      const hash = link.getAttribute("href") ?? "";
      const target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView();
      // Deja la URL sin el "#..."
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
