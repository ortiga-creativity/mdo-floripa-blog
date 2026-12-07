// Regras da ferramenta "Que equipamento eu preciso?".
// Cada serviço tem campos de resposta e uma função que devolve os equipamentos indicados, os alertas
// e os guias do blog. Os números vêm dos próprios artigos e guias do site (hubs.ts, gerador.ts):
// nada aqui é preço ou disponibilidade. A equipe confirma modelo e disponibilidade no atendimento.

export type Valor = string | number | boolean;
export type Valores = Record<string, Valor>;

export interface Opcao {
  valor: string;
  label: string;
}

export interface Campo {
  id: string;
  label: string;
  tipo: 'numero' | 'select' | 'check';
  padrao: Valor;
  min?: number;
  max?: number;
  passo?: number;
  unidade?: string;
  opcoes?: Opcao[];
}

export interface Item {
  nome: string;
  motivo: string;
  /** Slug da página-guia do equipamento (/equipamentos/slug/). */
  hub?: string;
  /** Equipamento principal do serviço. */
  principal?: boolean;
}

export interface Resultado {
  equipamentos: Item[];
  alertas: string[];
  /** Slugs de artigos do blog. A página mostra só os que já estão publicados. */
  guias: string[];
  calculadora?: { href: string; titulo: string };
  /** Linhas com as respostas, para a mensagem de WhatsApp. */
  detalhes: string[];
}

export interface Servico {
  id: string;
  nome: string;
  descricao: string;
  campos: Campo[];
  avaliar: (v: Valores) => Resultado;
}

const HUB = {
  gerador: 'aluguel-de-gerador-florianopolis',
  betoneira: 'aluguel-de-betoneira-florianopolis',
  martelete: 'aluguel-de-martelete-florianopolis',
  andaime: 'aluguel-de-andaime-florianopolis',
  lavadora: 'aluguel-de-lavadora-de-alta-pressao-florianopolis',
  pintura: 'aluguel-de-equipamentos-para-pintura-florianopolis',
};

const CALC = {
  gerador: { href: '/ferramentas/calculadora-de-gerador/', titulo: 'Calculadora de Gerador' },
  andaime: { href: '/ferramentas/calculadora-de-andaime/', titulo: 'Calculadora de Andaime' },
  tinta: { href: '/ferramentas/calculadora-de-tinta/', titulo: 'Calculadora de Tinta' },
  concreto: { href: '/ferramentas/calculadora-de-concreto/', titulo: 'Calculadora de Concreto' },
  piso: { href: '/ferramentas/calculadora-de-piso/', titulo: 'Calculadora de Piso e Porcelanato' },
};

const num = (v: Valores, id: string) => {
  const n = Number(v[id]);
  return Number.isFinite(n) ? n : 0;
};
const bool = (v: Valores, id: string) => v[id] === true;
const str = (v: Valores, id: string) => String(v[id] ?? '');
const f = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d });
const sn = (b: boolean) => (b ? 'sim' : 'não');

const NR35 =
  'Acima de 2 metros de altura valem as exigências de trabalho em altura da NR-35: use os EPIs adequados e não trabalhe com chuva, vento forte ou trovão.';
const SEM_ENERGIA_FONTE = 'Confira a potência na plaqueta de cada equipamento.';

export const SERVICOS: Servico[] = [
  {
    id: 'lavar',
    nome: 'Lavar fachada, calçada, garagem ou deck',
    descricao: 'Remover limo, mofo, poeira e sujeira pesada de áreas externas.',
    campos: [
      { id: 'area', label: 'Área a lavar', tipo: 'numero', padrao: 30, min: 1, max: 5000, passo: 1, unidade: 'm²' },
      { id: 'alto', label: 'Tem parte alta (acima de 2 m) para alcançar', tipo: 'check', padrao: false },
    ],
    avaliar(v) {
      const alto = bool(v, 'alto');
      const equipamentos: Item[] = [
        {
          nome: 'Lavadora de alta pressão',
          motivo:
            'Remove limo, mofo e sujeira muito mais rápido que a mangueira. A pressão e o bico mudam conforme a superfície: concreto aguenta mais que pintura e madeira.',
          hub: HUB.lavadora,
          principal: true,
        },
      ];
      if (alto) {
        equipamentos.push({
          nome: 'Andaime',
          motivo: 'Para alcançar a parte alta da fachada com segurança, sem escada improvisada.',
          hub: HUB.andaime,
        });
      }
      const alertas = [
        'Faça um teste em 2 m², cronometre e multiplique pela área total para estimar tempo e água.',
        'Use menos pressão em pintura antiga e madeira, e teste antes em um canto.',
      ];
      if (alto) alertas.push(NR35);
      return {
        equipamentos,
        alertas,
        guias: [
          'como-escolher-lavadora-de-alta-pressao',
          'lavadora-de-alta-pressao-psi-para-cada-superficie',
          'lavadora-de-alta-pressao-como-lavar-fachada-e-piso',
          'lavadora-de-alta-pressao-consumo-de-agua-por-hora',
          'como-economizar-agua-no-verao-litros-gastos-em-cada-lavagem',
          'como-tirar-limo-e-mofo-de-piso-externo-calcada-e-muro',
        ],
        detalhes: [`Área a lavar: ${f(num(v, 'area'))} m²`, `Parte alta (acima de 2 m): ${sn(alto)}`],
      };
    },
  },
  {
    id: 'pintar',
    nome: 'Pintar casa, fachada ou muro',
    descricao: 'Preparar as paredes e pintar, do retoque à casa inteira.',
    campos: [
      {
        id: 'tamanho',
        label: 'Tamanho do serviço',
        tipo: 'select',
        padrao: 'grande',
        opcoes: [
          { valor: 'pequeno', label: 'Um ou dois cômodos, ou retoques' },
          { valor: 'grande', label: 'Casa, fachada ou muro inteiros' },
        ],
      },
      { id: 'preparar', label: 'Preciso lixar e corrigir as paredes antes (massa, trincas)', tipo: 'check', padrao: true },
      { id: 'lavar', label: 'Vou lavar a fachada ou o muro antes de pintar', tipo: 'check', padrao: false },
      { id: 'alto', label: 'Tem parte alta (acima de 2 m) para pintar', tipo: 'check', padrao: false },
    ],
    avaliar(v) {
      const grande = str(v, 'tamanho') === 'grande';
      const preparar = bool(v, 'preparar');
      const lavar = bool(v, 'lavar');
      const alto = bool(v, 'alto');
      const equipamentos: Item[] = [];
      if (preparar) {
        equipamentos.push({
          nome: 'Lixadeira de parede',
          motivo: 'Acelera a preparação, que costuma ser a etapa mais demorada: de 1 a 3 dias por ambiente.',
          hub: HUB.pintura,
          principal: !grande,
        });
      }
      if (grande) {
        equipamentos.push({
          nome: 'Máquina airless',
          motivo: 'Cobre paredes grandes de 3 a 5 vezes mais rápido que rolo e pincel, e reduz o prazo da casa inteira.',
          hub: HUB.pintura,
          principal: true,
        });
      }
      if (lavar) {
        equipamentos.push({
          nome: 'Lavadora de alta pressão',
          motivo: 'Tira limo, poeira e sujeira antes da pintura. A parede precisa secar por completo depois.',
          hub: HUB.lavadora,
        });
      }
      if (alto) {
        equipamentos.push({
          nome: 'Andaime',
          motivo: 'Dá acesso seguro à parte alta e libera as duas mãos para pintar.',
          hub: HUB.andaime,
        });
      }
      const alertas: string[] = [];
      if (grande) {
        alertas.push('Numa casa de médio porte, o prazo de referência é de 7 a 12 dias úteis com rolo e pincel e de 4 a 6 com airless.');
      } else {
        alertas.push('Em cômodo pequeno ou retoque, rolo e pincel costumam bastar: o tempo de preparar a airless pode superar o ganho.');
      }
      alertas.push('Em área externa, deixe folga para chuva e umidade alta, que param o serviço.');
      if (alto) alertas.push(NR35);
      if (equipamentos.length === 0) {
        alertas.push('Sem preparação, lavagem e trabalho em altura, você pode precisar só de rolo, pincel e tinta, sem equipamento de aluguel. Fale com a equipe se tiver dúvida.');
      } else if (!equipamentos.some((e) => e.principal)) {
        equipamentos[0].principal = true;
      }
      return {
        equipamentos,
        alertas,
        guias: [
          'preparacao-de-parede-para-pintura',
          'airless-para-pintura-vale-a-pena-alugar',
          'lixadeira-de-parede-x-lixadeira-orbital',
          'quanto-tempo-leva-para-pintar-uma-casa',
          'quantos-litros-de-tinta-preciso-calcular-por-m2',
          'tipos-de-tinta-qual-usar',
          'pintura-no-verao-calor-umidade-e-chuva-na-secagem-da-tinta',
        ],
        calculadora: CALC.tinta,
        detalhes: [
          `Tamanho: ${grande ? 'casa, fachada ou muro inteiros' : 'um ou dois cômodos ou retoques'}`,
          `Preparar paredes (lixar e corrigir): ${sn(preparar)}`,
          `Lavar antes de pintar: ${sn(lavar)}`,
          `Parte alta (acima de 2 m): ${sn(alto)}`,
        ],
      };
    },
  },
  {
    id: 'concretar',
    nome: 'Concretar piso, calçada, laje ou viga',
    descricao: 'Misturar e lançar concreto ou argamassa na obra.',
    campos: [
      { id: 'area', label: 'Área a concretar', tipo: 'numero', padrao: 12, min: 1, max: 2000, passo: 1, unidade: 'm²' },
      { id: 'espessura', label: 'Espessura', tipo: 'numero', padrao: 10, min: 3, max: 60, passo: 1, unidade: 'cm' },
      { id: 'laje', label: 'É laje (precisa de escoramento)', tipo: 'check', padrao: false },
      { id: 'semEnergia', label: 'Não há tomada com energia suficiente no local', tipo: 'check', padrao: false },
    ],
    avaliar(v) {
      const area = num(v, 'area');
      const espessura = num(v, 'espessura');
      const volume = (area * espessura) / 100;
      const grande = volume >= 1;
      const laje = bool(v, 'laje');
      const semEnergia = bool(v, 'semEnergia');
      const watts = grande ? 1500 : 750;
      const equipamentos: Item[] = [
        grande
          ? {
              nome: 'Betoneira de 400 litros',
              motivo: `Com cerca de ${f(volume, 2)} m³, a de 400 L compensa pela produtividade: de 250 a 280 L por batida.`,
              hub: HUB.betoneira,
              principal: true,
            }
          : {
              nome: 'Betoneira de 200 litros',
              motivo: `Com cerca de ${f(volume, 2)} m³, abaixo de 1 m³ por dia a de 200 L atende: de 120 a 140 L por batida.`,
              hub: HUB.betoneira,
              principal: true,
            },
      ];
      if (laje) {
        equipamentos.push({
          nome: 'Escora metálica',
          motivo: 'Sustenta a fôrma e o concreto fresco da laje até a cura.',
          hub: HUB.andaime,
        });
      }
      if (semEnergia) {
        equipamentos.push({
          nome: 'Gerador',
          motivo: `O motor da betoneira usa cerca de ${f(watts)} W e tem pico de partida de aproximadamente o dobro. Some os outros equipamentos para dimensionar.`,
          hub: HUB.gerador,
        });
      }
      const alertas = [
        `Volume estimado de ${f(volume, 2)} m³, sem contar perdas. Use a calculadora para sacos de cimento, areia e brita.`,
        'Evite concretar sob chuva forte e no sol do meio-dia, e cuide da cura nos dias seguintes.',
      ];
      if (laje) alertas.push('Laje e escoramento dependem de projeto de profissional habilitado: a quantidade de escoras não deve ser estimada sem ele.');
      if (semEnergia) alertas.push(SEM_ENERGIA_FONTE);
      return {
        equipamentos,
        alertas,
        guias: [
          'betoneira-200-ou-400-litros-qual-escolher',
          'betoneira-400-litros-quanto-concreto-produz-por-dia',
          'traco-de-concreto-cimento-areia-brita-sacos-por-m3',
          'como-calcular-concreto-para-laje-piso-e-viga',
          'concretar-no-calor-cuidados-e-cura-do-concreto-no-verao',
          'obra-na-chuva-de-verao-como-proteger-obra-material-e-equipamentos',
          ...(laje ? ['escora-metalica-quantas-preciso-para-laje'] : []),
        ],
        calculadora: CALC.concreto,
        detalhes: [
          `Área: ${f(area)} m², espessura: ${f(espessura)} cm (cerca de ${f(volume, 2)} m³)`,
          `Laje com escoramento: ${sn(laje)}`,
          `Sem energia no local: ${sn(semEnergia)}`,
        ],
      };
    },
  },
  {
    id: 'quebrar',
    nome: 'Quebrar piso, contrapiso, parede ou concreto',
    descricao: 'Demolição e retirada de revestimentos e alvenaria.',
    campos: [
      {
        id: 'material',
        label: 'O que vai quebrar',
        tipo: 'select',
        padrao: 'piso',
        opcoes: [
          { valor: 'piso', label: 'Piso ou contrapiso residencial' },
          { valor: 'parede', label: 'Parede de alvenaria' },
          { valor: 'concreto', label: 'Concreto armado (laje, viga, pilar)' },
        ],
      },
      { id: 'semEnergia', label: 'Não há tomada com energia suficiente no local', tipo: 'check', padrao: false },
    ],
    avaliar(v) {
      const material = str(v, 'material');
      const semEnergia = bool(v, 'semEnergia');
      const motivo =
        material === 'concreto'
          ? 'Para concreto armado, os modelos acima de 25 joules são os indicados. Confira o encaixe da ponteira (SDS-Max e Hex 28 mm são os mais comuns).'
          : material === 'parede'
            ? 'Trabalha com impacto puro e é bem mais eficiente que a furadeira de impacto para demolir alvenaria. A equipe indica a potência conforme a espessura.'
            : 'Para piso e contrapiso residencial, equipamentos de 10 a 20 joules resolvem. Confira o encaixe da ponteira (SDS-Max e Hex 28 mm são os mais comuns).';
      const equipamentos: Item[] = [
        { nome: 'Martelete rompedor', motivo, hub: HUB.martelete, principal: true },
      ];
      if (semEnergia) {
        equipamentos.push({
          nome: 'Gerador',
          motivo: 'O martelete rompedor usa cerca de 1.500 W. Some os outros equipamentos para dimensionar.',
          hub: HUB.gerador,
        });
      }
      const alertas = [
        'Verifique fiação e tubulação embutida na área antes de começar a quebrar.',
        'Use óculos, protetor auricular e luvas antivibração, e faça pausas para evitar lesão por vibração.',
        'Em Florianópolis, obra com ruído antes das 7h e depois das 19h é infração: concentre o serviço em horário comercial e avise os vizinhos.',
        'Planeje o entulho antes de começar, porque ele se acumula rápido.',
      ];
      if (material !== 'piso') {
        alertas.unshift('Confirme se a parede ou a peça é estrutural antes de quebrar. Se for, só com projeto e responsável técnico.');
      }
      if (semEnergia) alertas.push(SEM_ENERGIA_FONTE);
      return {
        equipamentos,
        alertas,
        guias: [
          'martelete-rompedor-guia-completo',
          'martelete-perfurador-x-rompedor-x-furadeira-de-impacto',
          'tipos-de-ponteira-para-martelete',
          'como-quebrar-piso-e-contrapiso-sem-rachar-a-laje',
          'como-derrubar-parede-estrutural-ou-nao-ferramentas-e-cuidados',
          'barulho-de-obra-em-florianopolis-horarios-e-multa',
          'entulho-de-obra-cacamba-classes-e-descarte-correto',
        ],
        detalhes: [
          `O que vai quebrar: ${material === 'concreto' ? 'concreto armado' : material === 'parede' ? 'parede de alvenaria' : 'piso ou contrapiso residencial'}`,
          `Sem energia no local: ${sn(semEnergia)}`,
        ],
      };
    },
  },
  {
    id: 'cortar',
    nome: 'Cortar porcelanato, piso, concreto ou bloco',
    descricao: 'Cortes retos em revestimentos e peças de alvenaria.',
    campos: [
      {
        id: 'material',
        label: 'O que vai cortar',
        tipo: 'select',
        padrao: 'porcelanato',
        opcoes: [
          { valor: 'porcelanato', label: 'Porcelanato, cerâmica ou piso' },
          { valor: 'concreto', label: 'Concreto ou bloco' },
        ],
      },
      { id: 'semEnergia', label: 'Não há tomada com energia suficiente no local', tipo: 'check', padrao: false },
    ],
    avaliar(v) {
      const material = str(v, 'material');
      const semEnergia = bool(v, 'semEnergia');
      const equipamentos: Item[] = [
        {
          nome: 'Serra mármore / cortadora de piso',
          motivo:
            material === 'concreto'
              ? 'Faz corte reto em concreto e blocos, com o disco adequado ao material.'
              : 'Faz corte reto e limpo em porcelanato e cerâmica, com o disco adequado ao material.',
          principal: true,
        },
      ];
      if (semEnergia) {
        equipamentos.push({
          nome: 'Gerador',
          motivo: 'A serra mármore usa cerca de 1.300 W. Some os outros equipamentos para dimensionar.',
          hub: HUB.gerador,
        });
      }
      const alertas = [
        'Corte em área afastada e, se possível, com água, para reduzir a poeira.',
        'Use óculos, máscara e protetor auricular. O corte é um dos serviços mais barulhentos da reforma.',
        'Em Florianópolis, obra com ruído antes das 7h e depois das 19h é infração.',
      ];
      if (semEnergia) alertas.push(SEM_ENERGIA_FONTE);
      return {
        equipamentos,
        alertas,
        guias: [
          'serra-marmore-cortadora-de-piso-como-cortar-porcelanato',
          'como-calcular-piso-porcelanato-argamassa-e-rejunte',
          'barulho-de-obra-em-florianopolis-horarios-e-multa',
          'limpeza-pos-obra-essencial',
        ],
        calculadora: CALC.piso,
        detalhes: [
          `O que vai cortar: ${material === 'concreto' ? 'concreto ou bloco' : 'porcelanato, cerâmica ou piso'}`,
          `Sem energia no local: ${sn(semEnergia)}`,
        ],
      };
    },
  },
  {
    id: 'altura',
    nome: 'Trabalhar em altura (fachada, telhado, forro)',
    descricao: 'Subir com segurança para pintar, reparar ou limpar.',
    campos: [
      { id: 'altura', label: 'Altura do trabalho', tipo: 'numero', padrao: 4, min: 1, max: 30, passo: 0.5, unidade: 'm' },
    ],
    avaliar(v) {
      const altura = num(v, 'altura');
      const equipamentos: Item[] = [
        {
          nome: 'Andaime',
          motivo:
            altura > 2
              ? 'Plataforma de trabalho segura para a altura informada, com guarda-corpo. Escada improvisada não substitui.'
              : 'Até 2 metros, uma torre pequena costuma bastar, mas ainda é uma plataforma mais segura que a escada.',
          hub: HUB.andaime,
          principal: true,
        },
      ];
      const alertas = [
        'Escora metálica sustenta laje, mas não serve como plataforma de trabalho: para trabalhar em altura, use andaime.',
        'Acima de certa altura, o andaime exige projeto de profissional habilitado. Veja o guia da NR-18.',
        'Inspecione o andaime antes de subir e não trabalhe com chuva, vento forte ou trovão.',
      ];
      if (altura > 2) alertas.unshift(NR35);
      return {
        equipamentos,
        alertas,
        guias: [
          'como-escolher-o-andaime-ideal',
          'quantas-pecas-de-andaime-para-pintar-casa-sobrado',
          'checklist-inspecao-andaime-antes-de-subir',
          'epis-essenciais-trabalho-altura',
          'nr-35-trabalho-em-altura-para-quem-aluga-andaime',
          'andaime-precisa-de-engenheiro-projeto-nr-18',
        ],
        calculadora: CALC.andaime,
        detalhes: [`Altura do trabalho: ${f(altura)} m`],
      };
    },
  },
  {
    id: 'energia',
    nome: 'Ter energia: obra, festa ou queda de luz',
    descricao: 'Gerador para onde não há rede ou ela pode falhar.',
    campos: [
      {
        id: 'situacao',
        label: 'Onde vai usar',
        tipo: 'select',
        padrao: 'obra',
        opcoes: [
          { valor: 'obra', label: 'Obra sem rede elétrica suficiente' },
          { valor: 'evento', label: 'Festa, casamento ou evento' },
          { valor: 'casa', label: 'Queda de energia em casa' },
        ],
      },
    ],
    avaliar(v) {
      const situacao = str(v, 'situacao');
      const motivo =
        situacao === 'evento'
          ? 'Cobre som, iluminação, geladeiras e cozinha do evento. Liste tudo o que vai funcionar ao mesmo tempo para dimensionar a potência.'
          : situacao === 'casa'
            ? 'Mantém geladeira, iluminação e o essencial da casa durante a queda. A potência depende do que você quer manter ligado.'
            : 'Alimenta betoneira, serras, furadeiras e lavadora onde não há energia suficiente. A potência é a soma do que roda junto, mais o pico de partida dos motores.';
      const alertas = [
        'Nunca use gerador em ambiente fechado: há risco de intoxicação por monóxido de carbono.',
        'Motores e compressores têm pico de partida de 2 a 3 vezes a potência nominal, e o gerador precisa suportá-lo.',
      ];
      if (situacao === 'casa') {
        alertas.push('Para ligar na instalação da casa, só com chave de transferência instalada por eletricista.');
      }
      return {
        equipamentos: [{ nome: 'Gerador', motivo, hub: HUB.gerador, principal: true }],
        alertas,
        guias: [
          'gerador-de-energia-como-escolher-o-ideal',
          'gerador-5-kva-o-que-liga-tabela-de-consumo',
          'gerador-a-gasolina-diesel-ou-inversor-qual-escolher',
          'gerador-consumo-de-combustivel-litros-por-hora',
          'gerador-para-festa-casamento-e-evento-como-dimensionar',
          'queda-de-energia-em-casa-como-se-preparar-com-gerador',
        ],
        calculadora: CALC.gerador,
        detalhes: [
          `Onde vai usar: ${situacao === 'evento' ? 'festa, casamento ou evento' : situacao === 'casa' ? 'queda de energia em casa' : 'obra sem rede elétrica suficiente'}`,
        ],
      };
    },
  },
  {
    id: 'compactar',
    nome: 'Compactar solo (calçada, garagem, vala, pátio)',
    descricao: 'Preparar a base antes do contrapiso, do piso ou do asfalto.',
    campos: [
      {
        id: 'local',
        label: 'Onde vai compactar',
        tipo: 'select',
        padrao: 'calcada',
        opcoes: [
          { valor: 'calcada', label: 'Calçada, garagem ou pátio residencial' },
          { valor: 'vala', label: 'Vala, cantos ou solo com argila' },
          { valor: 'grande', label: 'Pátio grande, estacionamento ou via interna' },
        ],
      },
    ],
    avaliar(v) {
      const local = str(v, 'local');
      const item: Item =
        local === 'vala'
          ? {
              nome: 'Compactador de percussão (sapo)',
              motivo: 'O impacto penetra mais fundo e funciona melhor em valas, cantos e solos com argila.',
              principal: true,
            }
          : local === 'grande'
            ? {
                nome: 'Rolo compactador',
                motivo: 'Em áreas grandes e contínuas, a placa leva muito tempo e o resultado é menos uniforme.',
                principal: true,
              }
            : {
                nome: 'Placa vibratória',
                motivo: 'Indicada para areia, brita e áreas planas, como calçadas, garagens e pátios.',
                principal: true,
              };
      return {
        equipamentos: [item],
        alertas: [
          'Compacte em camadas de até 15 a 20 cm e com o solo levemente úmido.',
          'Limpe a área antes: retire entulho, raízes e material solto.',
          'A equipe confirma o modelo e a disponibilidade do equipamento.',
        ],
        guias: [
          'compactador-de-solo-placa-vibratoria-guia',
          'placa-vibratoria-sapo-ou-rolo-compactador-qual-usar',
          'contrapiso-quanto-material-e-como-nivelar',
        ],
        detalhes: [
          `Onde vai compactar: ${local === 'vala' ? 'vala, cantos ou solo com argila' : local === 'grande' ? 'pátio grande, estacionamento ou via interna' : 'calçada, garagem ou pátio residencial'}`,
        ],
      };
    },
  },
  {
    id: 'reforma',
    nome: 'Reforma completa: em que etapa estou?',
    descricao: 'Os equipamentos de cada fase da obra, na ordem certa.',
    campos: [
      {
        id: 'etapa',
        label: 'Etapa da reforma',
        tipo: 'select',
        padrao: 'demolicao',
        opcoes: [
          { valor: 'demolicao', label: 'Demolição' },
          { valor: 'instalacoes', label: 'Instalações elétricas e hidráulicas' },
          { valor: 'base', label: 'Reboco, contrapiso e base' },
          { valor: 'revestimentos', label: 'Revestimentos (piso e azulejo)' },
          { valor: 'pintura', label: 'Pintura' },
          { valor: 'limpeza', label: 'Limpeza final' },
        ],
      },
    ],
    avaliar(v) {
      const etapa = str(v, 'etapa');
      const mapa: Record<string, { nome: string; itens: Item[] }> = {
        demolicao: {
          nome: 'Demolição',
          itens: [
            { nome: 'Martelete rompedor', motivo: 'Retirada de piso, revestimento e paredes de vedação.', hub: HUB.martelete, principal: true },
          ],
        },
        instalacoes: {
          nome: 'Instalações elétricas e hidráulicas',
          itens: [
            { nome: 'Martelete', motivo: 'Para abrir rasgos para eletrodutos e tubulações.', hub: HUB.martelete, principal: true },
            { nome: 'Gerador', motivo: 'Se a obra ainda não tem ponto de energia estável.', hub: HUB.gerador },
          ],
        },
        base: {
          nome: 'Reboco, contrapiso e base',
          itens: [
            { nome: 'Betoneira', motivo: 'Para misturar argamassa, reboco e contrapiso.', hub: HUB.betoneira, principal: true },
            { nome: 'Escora metálica', motivo: 'Quando há laje a escorar.', hub: HUB.andaime },
            { nome: 'Compactador', motivo: 'Para a base de áreas externas.' },
          ],
        },
        revestimentos: {
          nome: 'Revestimentos',
          itens: [{ nome: 'Serra mármore / cortadora de piso', motivo: 'Para cortar porcelanato e cerâmica.', principal: true }],
        },
        pintura: {
          nome: 'Pintura',
          itens: [
            { nome: 'Lixadeira de parede', motivo: 'Para preparar as paredes depois da massa.', hub: HUB.pintura, principal: true },
            { nome: 'Máquina airless', motivo: 'Para pintar áreas grandes mais rápido.', hub: HUB.pintura },
            { nome: 'Andaime', motivo: 'Para pintar a parte alta com segurança.', hub: HUB.andaime },
          ],
        },
        limpeza: {
          nome: 'Limpeza final',
          itens: [
            { nome: 'Lavadora de alta pressão', motivo: 'Para tirar cimento, respingos de tinta e poeira de pisos e áreas externas.', hub: HUB.lavadora, principal: true },
          ],
        },
      };
      const e = mapa[etapa] ?? mapa.demolicao;
      return {
        equipamentos: e.itens,
        alertas: [
          'Cada etapa prepara a seguinte: inverter a ordem costuma gerar retrabalho, como pintar antes do piso.',
          'Se há obra em apartamento, apresente o plano de reforma ao síndico antes de começar.',
        ],
        guias: [
          'ordem-das-etapas-da-reforma-e-equipamentos-de-cada-fase',
          'checklist-aluguel-equipamentos-de-obra',
          'alugar-ou-comprar-equipamento-de-obra',
          'reforma-no-fim-de-ano-da-para-terminar-antes-do-natal-e-do-reveillon',
        ],
        detalhes: [`Etapa da reforma: ${e.nome}`],
      };
    },
  },
];

/** Valores iniciais de um serviço. */
export function valoresPadrao(servico: Servico): Valores {
  return Object.fromEntries(servico.campos.map((c) => [c.id, c.padrao]));
}

/** Mensagem de WhatsApp com o que a pessoa escolheu e o que a ferramenta indicou. */
export function mensagemWhatsApp(servico: Servico, r: Resultado): string {
  const equipamentos = r.equipamentos.length > 0 ? r.equipamentos.map((e) => `- ${e.nome}`).join('\n') : '- nenhum equipamento de aluguel por enquanto';
  const detalhes = r.detalhes.map((d) => `- ${d}`).join('\n');
  return [
    'Olá! Usei a ferramenta "Que equipamento eu preciso?" no blog e gostaria de ajuda.',
    `Serviço: ${servico.nome}`,
    detalhes,
    'Equipamentos indicados:',
    equipamentos,
    'Podem me orientar sobre disponibilidade e qual modelo é o melhor?',
  ].join('\n');
}
