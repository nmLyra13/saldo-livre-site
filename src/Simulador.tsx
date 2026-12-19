import { useMemo, useState } from "react";
import { diaNoMes, dividirParcelas, faturasDasParcelas, formatarReais } from "./regrasCartao";

const nomeMes = new Intl.DateTimeFormat("pt-BR", { month: "short" });
const mesLongo = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
/** "dez." -> "Dez 2026" */
const rotuloMes = (d: Date) => {
  const m = nomeMes.format(d).replace(".", "");
  return `${m[0].toUpperCase()}${m.slice(1)} ${d.getFullYear()}`;
};
const diaMes = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });

function hojeISO() {
  const h = new Date();
  return `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, "0")}-${String(h.getDate()).padStart(2, "0")}`;
}

/** Faz no navegador a mesma conta do app: em qual fatura cai cada parcela. */
export function Simulador() {
  const [valor, setValor] = useState("900,00");
  const [parcelas, setParcelas] = useState(3);
  const [data, setData] = useState(hojeISO());
  const [fechamento, setFechamento] = useState(3);
  const [vencimento, setVencimento] = useState(10);

  const centavos = Math.max(0, Math.round(Number(valor.replace(/\./g, "").replace(",", ".")) * 100) || 0);
  const compra = useMemo(() => {
    const [a, m, d] = data.split("-").map(Number);
    return a ? new Date(a, m - 1, d) : new Date();
  }, [data]);

  const faturas = faturasDasParcelas(compra, fechamento, vencimento, parcelas);
  const valores = dividirParcelas(centavos, parcelas);
  // A partir do dia do fechamento, a compra já vai para a fatura do mês seguinte.
  const entraNaSeguinte = compra >= diaNoMes(compra.getFullYear(), compra.getMonth(), fechamento);
  const maior = Math.max(...valores, 1);

  return (
    <div className="simulador">
      <form className="sim-campos" onSubmit={(e) => e.preventDefault()}>
        <label>
          Valor da compra
          <span className="campo-dinheiro">
            <span aria-hidden="true">R$</span>
            <input id="sim-valor" inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} />
          </span>
        </label>
        <label>
          Parcelas: <strong>{parcelas}x</strong>
          <input id="sim-parcelas" type="range" min={1} max={12} value={parcelas} onChange={(e) => setParcelas(Number(e.target.value))} />
        </label>
        <label>
          Data da compra
          <input id="sim-data" type="date" value={data} onChange={(e) => setData(e.target.value)} />
        </label>
        <div className="sim-dias">
          <label>
            Fecha dia
            <input id="sim-fecha" type="number" min={1} max={31} value={fechamento}
              onChange={(e) => setFechamento(Math.min(31, Math.max(1, Number(e.target.value) || 1)))} />
          </label>
          <label>
            Vence dia
            <input id="sim-vence" type="number" min={1} max={31} value={vencimento}
              onChange={(e) => setVencimento(Math.min(31, Math.max(1, Number(e.target.value) || 1)))} />
          </label>
        </div>
      </form>

      <div className="sim-resultado" aria-live="polite">
        <p className="sim-resumo">
          {parcelas === 1 ? "A compra cai" : `As ${parcelas} parcelas caem`} a partir da fatura de{" "}
          <strong>{mesLongo.format(faturas[0].mes)}</strong>
          {entraNaSeguinte ? ", porque a compra foi feita no dia do fechamento ou depois." : "."}
        </p>
        <ol className="faturas" key={`${parcelas}-${data}-${fechamento}-${vencimento}`}>
          {faturas.map((f, i) => (
            <li key={f.mes.toISOString()} style={{ animationDelay: `${i * 60}ms` }}>
              <span className="fatura-mes">{rotuloMes(f.mes)}</span>
              <span className="fatura-barra">
                <span style={{ height: `${(valores[i] / maior) * 100}%` }} />
              </span>
              <span className="fatura-valor">{formatarReais(valores[i])}</span>
              <span className="fatura-datas">fecha {diaMes.format(f.fechamento)} · vence {diaMes.format(f.vencimento)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
