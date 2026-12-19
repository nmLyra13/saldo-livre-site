// Mesmas regras da API (api/app/services/card_rules.py): em qual fatura cai cada parcela.

export interface Fatura {
  mes: Date; // dia 1 do mês do vencimento
  fechamento: Date;
  vencimento: Date;
}

const diasNoMes = (ano: number, mes: number) => new Date(ano, mes + 1, 0).getDate();

/** Dia 31 em fevereiro vira o último dia do mês. */
export function diaNoMes(ano: number, mes: number, dia: number): Date {
  return new Date(ano, mes, Math.min(dia, diasNoMes(ano, mes)));
}

export function somarMeses(data: Date, meses: number, dia = data.getDate()): Date {
  const total = data.getMonth() + meses;
  return diaNoMes(data.getFullYear() + Math.floor(total / 12), ((total % 12) + 12) % 12, dia);
}

function faturaQueFechaEm(fechamento: Date, diaFechamento: number, diaVencimento: number): Fatura {
  const vencimento =
    diaVencimento > diaFechamento
      ? diaNoMes(fechamento.getFullYear(), fechamento.getMonth(), diaVencimento)
      : somarMeses(fechamento, 1, diaVencimento);
  return { mes: new Date(vencimento.getFullYear(), vencimento.getMonth(), 1), fechamento, vencimento };
}

/** Compra até a véspera do fechamento entra na fatura que fecha neste mês; a partir dele, na seguinte. */
export function faturaDaCompra(compra: Date, diaFechamento: number, diaVencimento: number): Fatura {
  let fechamento = diaNoMes(compra.getFullYear(), compra.getMonth(), diaFechamento);
  if (compra >= fechamento) fechamento = somarMeses(fechamento, 1, diaFechamento);
  return faturaQueFechaEm(fechamento, diaFechamento, diaVencimento);
}

/** Uma parcela por fatura, em meses seguidos. */
export function faturasDasParcelas(
  compra: Date,
  diaFechamento: number,
  diaVencimento: number,
  parcelas: number,
): Fatura[] {
  const primeira = faturaDaCompra(compra, diaFechamento, diaVencimento);
  return Array.from({ length: parcelas }, (_, i) =>
    faturaQueFechaEm(somarMeses(primeira.fechamento, i, diaFechamento), diaFechamento, diaVencimento),
  );
}

/** Divide em centavos inteiros; o que sobra vai para a 1ª parcela. */
export function dividirParcelas(totalCentavos: number, parcelas: number): number[] {
  const base = Math.floor(totalCentavos / parcelas);
  const resto = totalCentavos - base * parcelas;
  return Array.from({ length: parcelas }, (_, i) => (i === 0 ? base + resto : base));
}

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatarReais = (centavos: number) => reais.format(centavos / 100);
