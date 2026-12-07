// Lista única das ferramentas do site (página /ferramentas/, llms.txt e bloco "Ferramenta relacionada"
// dentro dos artigos) e a regra de qual ferramenta mostrar em cada artigo.

export interface Ferramenta {
  id: string;
  href: string;
  title: string;
  text: string;
  /** Texto do botão. */
  cta: string;
  /** Frase curta para o bloco dentro do artigo. */
  gancho: string;
}

export const FERRAMENTAS: Ferramenta[] = [
  {
    id: 'assistente',
    href: '/ferramentas/qual-equipamento-preciso/',
    title: 'Que equipamento eu preciso?',
    text: 'Escolha o serviço e receba a lista de equipamentos indicados, os guias certos e uma mensagem pronta para falar com a equipe no WhatsApp.',
    cta: 'Descobrir meu equipamento →',
    gancho: 'Diga qual serviço você vai fazer e veja na hora quais equipamentos usar.',
  },
  {
    id: 'energia',
    href: '/ferramentas/calculadora-de-consumo-de-energia/',
    title: 'Calculadora de Consumo de Energia',
    text: 'Veja quantos kWh e quantos reais cada aparelho da casa gasta por mês e descubra o que mais pesa na conta de luz.',
    cta: 'Calcular meu consumo →',
    gancho: 'Calcule quanto cada aparelho gasta por mês e o que mais pesa na sua conta de luz.',
  },
  {
    id: 'andaime',
    href: '/ferramentas/calculadora-de-andaime/',
    title: 'Calculadora de Andaime',
    text: 'Descubra quantos painéis, diagonais, pisos, guarda-corpo e rodízios você precisa para montar a sua torre.',
    cta: 'Abrir calculadora →',
    gancho: 'Descubra quantas peças de andaime você precisa para a sua torre.',
  },
  {
    id: 'tinta',
    href: '/ferramentas/calculadora-de-tinta/',
    title: 'Calculadora de Tinta',
    text: 'Calcule quantos litros de tinta comprar para pintar paredes e teto, com sugestão de latas.',
    cta: 'Abrir calculadora →',
    gancho: 'Calcule quantos litros de tinta comprar e quantas latas levar.',
  },
  {
    id: 'gerador',
    href: '/ferramentas/calculadora-de-gerador/',
    title: 'Calculadora de Gerador',
    text: 'Descubra a potência de gerador que a sua obra precisa, considerando o pico de partida dos motores.',
    cta: 'Abrir calculadora →',
    gancho: 'Some os equipamentos e descubra a potência de gerador que você precisa.',
  },
  {
    id: 'concreto',
    href: '/ferramentas/calculadora-de-concreto/',
    title: 'Calculadora de Concreto',
    text: 'Calcule o volume de concreto, os sacos de cimento, as latas de areia e brita e as betonadas.',
    cta: 'Abrir calculadora →',
    gancho: 'Calcule o volume de concreto, os sacos de cimento e as betonadas.',
  },
  {
    id: 'tijolos',
    href: '/ferramentas/calculadora-de-tijolos/',
    title: 'Calculadora de Tijolos',
    text: 'Veja quantos tijolos ou blocos comprar para a parede, com perda e argamassa de assentamento.',
    cta: 'Abrir calculadora →',
    gancho: 'Veja quantos tijolos comprar para a sua parede, já com a perda.',
  },
  {
    id: 'piso',
    href: '/ferramentas/calculadora-de-piso/',
    title: 'Calculadora de Piso e Porcelanato',
    text: 'Calcule as caixas de piso, a argamassa colante e o rejunte do seu ambiente.',
    cta: 'Abrir calculadora →',
    gancho: 'Calcule as caixas de piso, a argamassa e o rejunte do ambiente.',
  },
];

const porId = (id: string) => FERRAMENTAS.find((f) => f.id === id)!;

// Artigos com ferramenta específica. Os demais usam a do guia do equipamento (hub) ou, na falta,
// o assistente "Que equipamento eu preciso?", que serve para qualquer serviço.
const POR_ARTIGO: Record<string, string> = {
  'como-economizar-energia-eletrica-no-verao': 'energia',
  'queda-de-energia-em-casa-como-se-preparar-com-gerador': 'gerador',
  'gerador-para-festa-casamento-e-evento-como-dimensionar': 'gerador',
  'gerador-consumo-de-combustivel-litros-por-hora': 'gerador',
  'pintura-no-verao-calor-umidade-e-chuva-na-secagem-da-tinta': 'tinta',
  'como-calcular-piso-porcelanato-argamassa-e-rejunte': 'piso',
  'quantos-tijolos-por-m2-parede-argamassa-assentamento': 'tijolos',
  'contrapiso-quanto-material-e-como-nivelar': 'concreto',
  'concretar-no-calor-cuidados-e-cura-do-concreto-no-verao': 'concreto',
  'imovel-de-temporada-em-florianopolis-como-preparar-pintura-e-limpeza': 'tinta',
};

export function ferramentaRelacionada(artigoId: string, hrefsDosHubs: string[] = []): Ferramenta {
  const direta = POR_ARTIGO[artigoId];
  if (direta) return porId(direta);
  const doHub = FERRAMENTAS.find((f) => hrefsDosHubs.includes(f.href));
  return doHub ?? porId('assistente');
}
