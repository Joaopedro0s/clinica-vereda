"use client";

import { useEffect } from "react";

// Inclinação suave e brilho que segue o cursor nos cartões de serviço.
// Só passa as coordenadas para o CSS (--x, --y, --rx, --ry); o visual fica em globals.css.
export default function CartoesTilt() {
  useEffect(() => {
    const grade = document.querySelector(".servicos");
    if (!grade || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const mover = (e) => {
      const cartao = e.target.closest(".cartao");
      if (!cartao) return;
      const r = cartao.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cartao.style.setProperty("--x", `${x * 100}%`);
      cartao.style.setProperty("--y", `${y * 100}%`);
      cartao.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
      cartao.style.setProperty("--ry", `${(x - 0.5) * 4}deg`);
    };
    // pointerleave não borbulha: escutado na captura e filtrado pelo próprio cartão
    const sair = (e) => {
      if (!e.target.classList?.contains("cartao")) return;
      e.target.style.setProperty("--rx", "0deg");
      e.target.style.setProperty("--ry", "0deg");
    };

    grade.addEventListener("pointermove", mover);
    grade.addEventListener("pointerleave", sair, true);
    return () => {
      grade.removeEventListener("pointermove", mover);
      grade.removeEventListener("pointerleave", sair, true);
    };
  }, []);

  return null;
}
