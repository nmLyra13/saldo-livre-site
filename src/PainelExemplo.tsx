// Painel de exemplo desenhado em SVG, com as mesmas cores dos gráficos do app. Valores fictícios.

const MESES = [
  { m: "Set", v: 610 }, { m: "Out", v: 840 }, { m: "Nov", v: 720 }, { m: "Dez", v: 920, atual: true },
  { m: "Jan", v: 500, futura: true }, { m: "Fev", v: 500, futura: true }, { m: "Mar", v: 200, futura: true }, { m: "Abr", v: 200, futura: true },
];
const CORES_MES = ["#10B981", "#F5B301", "#F97316", "#EF4444", "#8B5CF6", "#2563EB", "#EC4899", "#10B981"];

const CATEGORIAS = [
  { nome: "Moradia", v: 1500, cor: "#2563EB" },
  { nome: "Alimentação", v: 900, cor: "#F97316" },
  { nome: "Transporte", v: 520, cor: "#10B981" },
  { nome: "Lazer", v: 430, cor: "#8B5CF6" },
  { nome: "Outras", v: 356, cor: "#94A3B8" },
];

function BarrasFaturas() {
  const L = 600, A = 210, topo = 36, util = A - topo - 22, maior = 920;
  const vaga = L / MESES.length, larg = vaga * 0.5;
  const pontos = MESES.map((d, i) => [i * vaga + vaga / 2, A - 22 - (util * d.v) / maior - 12] as const);
  return (
    <svg viewBox={`0 0 ${L} ${A}`} className="grafico" role="img" aria-label="Faturas mês a mês, de setembro a abril">
      {MESES.map((d, i) => {
        const h = (util * d.v) / maior, x = i * vaga + (vaga - larg) / 2, y = A - 22 - h;
        return (
          <g key={d.m} className="barra" style={{ animationDelay: `${i * 70}ms` }}>
            <rect x={x} y={y} width={larg} height={h} rx="5" fill={CORES_MES[i]} opacity={d.futura ? 0.45 : 1} />
            <rect x={x} y={y} width={larg / 2} height={h} rx="5" fill="#000" opacity="0.12" />
            <text x={x + larg / 2} y={A - 6} textAnchor="middle" className={d.atual ? "rot rot-forte" : "rot"}>{d.m}</text>
          </g>
        );
      })}
      <polyline points={pontos.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.6" />
      {pontos.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="var(--papel)" stroke={CORES_MES[i]} strokeWidth="2" />
          <text x={x} y={y - 9} textAnchor="middle" className="rot-valor" fill={CORES_MES[i]}>{MESES[i].v}</text>
        </g>
      ))}
    </svg>
  );
}

function Rosca() {
  const total = CATEGORIAS.reduce((s, c) => s + c.v, 0), r = 46, C = 2 * Math.PI * r;
  let acumulado = 0;
  return (
    <div className="rosca">
      <svg viewBox="0 0 120 120" role="img" aria-label="Despesas por categoria">
        {CATEGORIAS.map((c) => {
          const parte = (c.v / total) * C;
          const el = (
            <circle key={c.nome} cx="60" cy="60" r={r} fill="none" stroke={c.cor} strokeWidth="18"
              strokeDasharray={`${parte} ${C - parte}`} strokeDashoffset={-acumulado} transform="rotate(-90 60 60)" />
          );
          acumulado += parte;
          return el;
        })}
        <text x="60" y="56" textAnchor="middle" className="rot">Total</text>
        <text x="60" y="72" textAnchor="middle" className="rot-total">R$ 3.706</text>
      </svg>
      <ul>
        {CATEGORIAS.map((c) => (
          <li key={c.nome}><i style={{ background: c.cor }} />{c.nome}<b>{Math.round((c.v / total) * 100)}%</b></li>
        ))}
      </ul>
    </div>
  );
}

function Equilibrio() {
  const grupos = [
    { nome: "Essenciais", usado: 79, pct: 50, cor: "#2563EB" },
    { nome: "Estilo de vida", usado: 22, pct: 30, cor: "#F97316" },
    { nome: "Futuro", usado: 50, pct: 20, cor: "#8B5CF6" },
  ];
  return (
    <div className="equilibrio">
      {grupos.map((g) => (
        <div key={g.nome}>
          <span className="eq-nome">{g.nome}</span>
          <span className="eq-trilho" style={{ background: `${g.cor}26` }}>
            <span className="eq-barra" style={{ width: `${g.usado}%`, background: g.cor }} />
          </span>
          <b style={{ color: g.cor }}>{g.pct}%</b>
        </div>
      ))}
    </div>
  );
}

function CartaoVisual() {
  return (
    <div className="cartao-demo">
      <div className="cartao-plastico">
        <span className="cp-nome">CARTÃO ROXO</span>
        <span className="cp-chip" />
        <span className="cp-numero">•••• •••• •••• 1313</span>
        <span className="cp-dias"><span>FECHA DIA<b>03</b></span><span>VENCE DIA<b>10</b></span></span>
      </div>
      <div className="limite">
        <div className="limite-topo"><span>Limite usado</span><b>62%</b></div>
        <span className="eq-trilho" style={{ background: "#7c4dda26" }}><span className="eq-barra" style={{ width: "62%", background: "#7c4dda" }} /></span>
        <p>R$ 3.720,00 de R$ 6.000,00</p>
      </div>
    </div>
  );
}

export function PainelExemplo() {
  return (
    <div className="painel">
      <article className="quadro quadro-largo">
        <header><h3>Faturas mês a mês</h3><span className="etiqueta">fatura atual: dez</span></header>
        <BarrasFaturas />
        <p className="legenda">Barras claras: parcelas que já estão compradas para os próximos meses.</p>
      </article>
      <article className="quadro">
        <header><h3>Despesas por categoria</h3></header>
        <Rosca />
      </article>
      <article className="quadro">
        <header><h3>Equilíbrio do mês</h3><span className="etiqueta">Equilibrado</span></header>
        <Equilibrio />
      </article>
      <article className="quadro quadro-largo">
        <header><h3>Cada cartão com a sua cor</h3></header>
        <CartaoVisual />
      </article>
    </div>
  );
}
