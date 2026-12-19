import { useEffect, useRef, useState } from "react";
import { LINK_GOOGLE_PLAY, PUBLICADO } from "./config";

const SECOES = [
  { href: "#painel", nome: "Recursos" },
  { href: "#parcelas", nome: "Parcelas" },
  { href: "#seguranca", nome: "Segurança" },
  { href: "#perguntas", nome: "Dúvidas" },
];

/** Barra do topo: links lado a lado no computador; botão de menu (hambúrguer) no celular. */
export function Topo() {
  const [aberto, setAberto] = useState(false);
  const topo = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  // Com o menu aberto: Esc ou um toque fora da barra fecham.
  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    const toque = (e: PointerEvent) => {
      if (!topo.current?.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", toque);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", toque);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="topo" ref={topo}>
      <div className="faixa topo-faixa">
        <a className="marca" href="#inicio" onClick={fechar}><span className="marca-icone" aria-hidden="true"><span /></span>Saldo Livre</a>
        <button ref={botao} type="button" className="menu-botao" aria-expanded={aberto} aria-controls="menu"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto((v) => !v)}>
          <span className="menu-barras" aria-hidden="true"><span /><span /><span /></span>
        </button>
        <nav id="menu" aria-label="Seções" className={aberto ? "aberto" : ""}>
          {SECOES.map(({ href, nome }) => <a key={href} href={href} onClick={fechar}>{nome}</a>)}
          {PUBLICADO && (
            <a className="menu-baixar" href={LINK_GOOGLE_PLAY} target="_blank" rel="noreferrer" onClick={fechar}>Baixar no Google Play</a>
          )}
        </nav>
      </div>
    </header>
  );
}
