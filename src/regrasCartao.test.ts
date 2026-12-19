import { describe, expect, it } from "vitest";
import { dividirParcelas, faturaDaCompra, faturasDasParcelas, somarMeses } from "./regrasCartao";

const d = (a: number, m: number, dia: number) => new Date(a, m - 1, dia);
const mes = (x: Date) => `${x.getFullYear()}-${x.getMonth() + 1}`;

describe("regras do cartão (iguais às da API)", () => {
  it("compra antes do fechamento entra na fatura do mês", () => {
    expect(mes(faturaDaCompra(d(2026, 11, 2), 3, 10).mes)).toBe("2026-11");
  });
  it("compra no dia do fechamento vai para a fatura seguinte", () => {
    expect(mes(faturaDaCompra(d(2026, 11, 3), 3, 10).mes)).toBe("2026-12");
  });
  it("parcela do dia 28 não pula a fatura de março (fecha dia 30)", () => {
    const meses = faturasDasParcelas(d(2027, 1, 28), 30, 10, 3).map((f) => mes(f.mes));
    expect(meses).toEqual(["2027-2", "2027-3", "2027-4"]);
  });
  it("uma parcela por fatura em qualquer data e dia de fechamento", () => {
    for (let fechamento = 1; fechamento <= 31; fechamento++) {
      for (let dia = 0; dia < 731; dia += 3) {
        const compra = new Date(2027, 0, 1 + dia);
        const f = faturasDasParcelas(compra, fechamento, 10, 12);
        f.forEach((fatura, i) => expect(mes(fatura.mes)).toBe(mes(somarMeses(f[0].mes, i, 1))));
      }
    }
  });
  it("centavos que sobram vão para a 1ª parcela", () => {
    expect(dividirParcelas(10000, 3)).toEqual([3334, 3333, 3333]);
  });
});
