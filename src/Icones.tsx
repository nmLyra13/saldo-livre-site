// Ícones simples em SVG (desenhados aqui, sem biblioteca). Herdam a cor do texto.
type P = { tamanho?: number };
const base = (t = 28) => ({ width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const IcCalendario = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18M9 15h6" /></svg>
);
export const IcParcelas = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="3" y="4" width="5" height="16" rx="1" /><rect x="10" y="8" width="5" height="12" rx="1" /><rect x="17" y="12" width="4" height="8" rx="1" /></svg>
);
export const IcCarteira = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M20 7H5a2 2 0 0 1 0-4h13v4" /><path d="M3 5v14a2 2 0 0 0 2 2h15V7" /><circle cx="16" cy="14" r="1.5" /></svg>
);
export const IcAlvo = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>
);
export const IcCartao = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
);
export const IcBalanca = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z" /></svg>
);
export const IcGrafico = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></svg>
);
export const IcEscudo = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
);
export const IcCadeado = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
);
export const IcSemBanco = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M3 10l9-6 9 6M5 10v8M19 10v8M3 20h18M3 3l18 18" /></svg>
);
export const IcDigital = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M7 11a5 5 0 0 1 10 0v2a9 9 0 0 1-1 4M12 11v3a12 12 0 0 1-2 6M4 15a10 10 0 0 0 1-4 7 7 0 0 1 12-5" /></svg>
);
export const IcOlho = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const IcBaixar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></svg>
);
