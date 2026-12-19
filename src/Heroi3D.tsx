import { useEffect, useState } from "react";
import inicio from "./assets/01-inicio.webp";
import categorias from "./assets/02-inicio-categorias.webp";
import cartoes from "./assets/03-cartoes.webp";
import graficos from "./assets/04-graficos.webp";
import metas from "./assets/05-metas.webp";

const TELAS = [
  { img: inicio, nome: "Início" },
  { img: categorias, nome: "Categorias" },
  { img: cartoes, nome: "Cartões" },
  { img: graficos, nome: "Gráficos" },
  { img: metas, nome: "Metas" },
];

/** Telas reais do app em leque, em perspectiva; a da frente troca sozinha. */
export function Heroi3D() {
  const [frente, setFrente] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFrente((i) => (i + 1) % TELAS.length), 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="leque" aria-label="Telas do app Saldo Livre">
      {TELAS.map((t, i) => {
        const pos = (i - frente + TELAS.length) % TELAS.length; // 0 = frente
        return (
          <figure key={t.nome} className="tela3d" data-pos={pos} style={{ zIndex: 10 - pos }}>
            <img src={t.img} alt={`Tela ${t.nome} do app`} />
          </figure>
        );
      })}
      <div className="chip chip-a"><span>Saldo livre</span><strong>R$ 9.604,60</strong></div>
      <div className="chip chip-b"><span>Faturas a pagar</span><strong>R$ 1.210,00</strong></div>
      <div className="chip chip-c"><span>Já comprometido em parcelas</span><strong>R$ 1.950,00</strong></div>
      <div className="leque-pontos" role="tablist" aria-label="Escolher tela">
        {TELAS.map((t, i) => (
          <button key={t.nome} type="button" id={`ponto-${i}`} role="tab" aria-selected={i === frente}
            aria-label={t.nome} className={i === frente ? "ativo" : ""} onClick={() => setFrente(i)} />
        ))}
      </div>
    </div>
  );
}
