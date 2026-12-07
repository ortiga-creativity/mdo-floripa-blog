// Cálculo de consumo de energia dos aparelhos da casa (mesma conta do artigo
// "Como economizar energia elétrica no verão"): kWh = potência (W) x horas de uso / 1.000.
// As potências são valores típicos de mercado e podem ser editadas: a etiqueta do aparelho vale mais.

export interface Aparelho {
  id: string;
  nome: string;
  /** Potência típica em watts. Na geladeira, vale o consumo informado em kWh por mês. */
  watts: number;
  /** Horas de uso por dia, como valor inicial. */
  horas: number;
  /** Quantidade inicial na calculadora. */
  qtd: number;
  /** Geladeira e freezer: o dado confiável é o kWh por mês da etiqueta, não a potência. */
  kwhMes?: number;
  /** Dica curta quando o aparelho é um dos que mais pesam. */
  dica: string;
}

export const APARELHOS: Aparelho[] = [
  { id: 'ar9', nome: 'Ar-condicionado 9.000 BTU', watts: 800, horas: 8, qtd: 1, dica: 'Ajuste para cerca de 23 °C, mantenha os filtros limpos e portas e janelas fechadas.' },
  { id: 'ar12', nome: 'Ar-condicionado 12.000 BTU', watts: 1100, horas: 8, qtd: 0, dica: 'Ajuste para cerca de 23 °C, mantenha os filtros limpos e portas e janelas fechadas.' },
  { id: 'chuveiro', nome: 'Chuveiro elétrico', watts: 5500, horas: 0.5, qtd: 1, dica: 'Use a posição verão e reduza o tempo do banho: a posição verão consome cerca de 30% menos, segundo o Idec.' },
  { id: 'ventilador', nome: 'Ventilador', watts: 100, horas: 8, qtd: 1, dica: 'Em dias mais amenos, o ventilador pode substituir o ar-condicionado.' },
  { id: 'geladeira', nome: 'Geladeira', watts: 0, horas: 24, qtd: 1, kwhMes: 40, dica: 'Confira a borracha de vedação, deixe espaço para ventilar atrás e não guarde alimentos quentes.' },
  { id: 'led', nome: 'Lâmpada LED (9 W)', watts: 9, horas: 5, qtd: 8, dica: 'Apague as luzes de ambientes vazios e aproveite a luz natural.' },
  { id: 'tv', nome: 'Televisão', watts: 100, horas: 5, qtd: 1, dica: 'Desligue a TV quando ninguém estiver assistindo.' },
  { id: 'pc', nome: 'Computador ou notebook', watts: 80, horas: 6, qtd: 1, dica: 'Desligue ou suspenda o equipamento quando não estiver em uso.' },
  { id: 'maquina', nome: 'Máquina de lavar roupa', watts: 500, horas: 1, qtd: 1, dica: 'Use sempre com a capacidade completa.' },
  { id: 'microondas', nome: 'Micro-ondas', watts: 1200, horas: 0.3, qtd: 1, dica: 'Use o tempo necessário: o consumo é proporcional ao tempo ligado.' },
  { id: 'ferro', nome: 'Ferro de passar', watts: 1000, horas: 0.3, qtd: 0, dica: 'Junte as roupas para passar de uma vez e aproveite o calor residual.' },
  { id: 'secador', nome: 'Secador de cabelo', watts: 1200, horas: 0.2, qtd: 0, dica: 'Seu consumo é alto, mas o tempo de uso costuma ser curto.' },
  { id: 'bomba', nome: "Bomba d'água (1/2 cv)", watts: 450, horas: 1, qtd: 0, dica: 'Bombas de piscina e de poço funcionam por muitas horas: reduza o tempo de filtragem, se for possível.' },
];

/** Redução do chuveiro na posição verão em relação à inverno (Idec). */
export const REDUCAO_CHUVEIRO_VERAO = 0.3;

export interface Entrada {
  id: string;
  qtd: number;
  watts: number;
  horas: number;
  /** Só geladeira: kWh por mês de cada unidade. */
  kwhMes?: number;
}

export interface Opcoes {
  dias: number;
  /** R$ por kWh, como na conta de luz. */
  tarifa: number;
  chuveiroVerao: boolean;
}

export interface Linha {
  id: string;
  nome: string;
  qtd: number;
  kwh: number;
  custo: number;
  percentual: number;
  dica: string;
}

export interface Resultado {
  linhas: Linha[];
  totalKwh: number;
  totalCusto: number;
  /** Soma da potência dos aparelhos se todos ligassem juntos (sem a geladeira, que é intermitente). */
  potenciaW: number;
  maior: Linha | null;
}

export function calcularEnergia(entradas: Entrada[], op: Opcoes): Resultado {
  const linhas: Linha[] = [];
  let potenciaW = 0;
  for (const e of entradas) {
    const ap = APARELHOS.find((a) => a.id === e.id);
    if (!ap || e.qtd <= 0) continue;
    let kwh: number;
    if (ap.kwhMes !== undefined) {
      kwh = e.qtd * (e.kwhMes ?? ap.kwhMes);
    } else {
      kwh = (e.qtd * e.watts * e.horas * op.dias) / 1000;
      potenciaW += e.qtd * e.watts;
    }
    if (ap.id === 'chuveiro' && op.chuveiroVerao) kwh *= 1 - REDUCAO_CHUVEIRO_VERAO;
    if (kwh <= 0) continue;
    linhas.push({ id: ap.id, nome: ap.nome, qtd: e.qtd, kwh, custo: kwh * op.tarifa, percentual: 0, dica: ap.dica });
  }
  const totalKwh = linhas.reduce((t, l) => t + l.kwh, 0);
  for (const l of linhas) l.percentual = totalKwh > 0 ? (l.kwh / totalKwh) * 100 : 0;
  linhas.sort((a, b) => b.kwh - a.kwh);
  return { linhas, totalKwh, totalCusto: totalKwh * op.tarifa, potenciaW, maior: linhas[0] ?? null };
}
