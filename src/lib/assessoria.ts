// Conteúdo do serviço de Assessoria de Obras da MDO Floripa.
// Edite aqui (textos, etapas, pacotes, perguntas) e a página /assessoria/ e os banners acompanham.

export const ASSESSORIA_HREF = '/assessoria/';

export interface Etapa {
  n: number;
  titulo: string;
  texto: string;
  entrega: string;
}

export const ETAPAS: Etapa[] = [
  {
    n: 1,
    titulo: 'Conversa e diagnóstico',
    texto: 'Entendemos o que você quer fazer, o orçamento disponível, o prazo e o tipo de imóvel (apartamento, casa, comercial ou terreno).',
    entrega: 'Resumo do que será feito e do que precisa de profissional habilitado',
  },
  {
    n: 2,
    titulo: 'Visita técnica e levantamento',
    texto: 'Um especialista vai ao local, mede, fotografa e identifica riscos: umidade, instalações antigas, estrutura, acesso de materiais e regras do condomínio.',
    entrega: 'Relatório de levantamento com fotos e medidas',
  },
  {
    n: 3,
    titulo: 'Escopo e projeto',
    texto: 'Transformamos a ideia em lista de serviços, ambiente por ambiente, na ordem certa de execução. Quando necessário, indicamos arquiteto ou engenheiro para o projeto.',
    entrega: 'Escopo detalhado dos serviços, ambiente por ambiente',
  },
  {
    n: 4,
    titulo: 'Orçamentos comparáveis',
    texto: 'Montamos o pedido de orçamento no mesmo formato para cada fornecedor e mão de obra, para você comparar preço, prazo e o que está incluso, sem surpresas.',
    entrega: 'Quadro comparativo de orçamentos',
  },
  {
    n: 5,
    titulo: 'Materiais, equipamentos e quantidades',
    texto: 'Calculamos quanto comprar (tinta, piso, argamassa, tijolos, concreto) e quais equipamentos usar em cada fase: andaime, betoneira, gerador, martelete, lavadora e outros.',
    entrega: 'Lista de compras e de locação, com quantidades e margem de perda',
  },
  {
    n: 6,
    titulo: 'Documentos e legalização',
    texto: 'Orientamos ART (Anotação de Responsabilidade Técnica) ou RRT, comunicação ao condomínio conforme a NBR 16280, alvará e demais exigências da prefeitura, quando aplicáveis.',
    entrega: 'Checklist de documentos e responsável técnico definido',
  },
  {
    n: 7,
    titulo: 'Cronograma e acompanhamento',
    texto: 'Organizamos a sequência da obra (o que vem antes de quê), a entrega de materiais e a chegada dos equipamentos, e acompanhamos a execução conforme o pacote contratado.',
    entrega: 'Cronograma com marcos e pontos de conferência',
  },
  {
    n: 8,
    titulo: 'Entrega e limpeza pós-obra',
    texto: 'Conferimos o resultado com você, apontamos os ajustes finais e organizamos a limpeza pós-obra, com os equipamentos e a equipe certos.',
    entrega: 'Vistoria final e limpeza fina',
  },
];

export interface Publico {
  titulo: string;
  texto: string;
  /** Nome do ícone em ICONES (componente da página). */
  icone: 'predio' | 'casa' | 'obra' | 'loja' | 'pincel' | 'vassoura';
  /** Frase pronta usada no formulário/WhatsApp. */
  tipo: string;
}

export const PUBLICOS: Publico[] = [
  { titulo: 'Reforma de apartamento', texto: 'Regras do condomínio, ART/RRT, barulho, horários, elevador de serviço e a ordem certa dos serviços.', icone: 'predio', tipo: 'Reforma de apartamento' },
  { titulo: 'Reforma de casa', texto: 'Cozinha, banheiros, telhado, piso, elétrica e hidráulica: escopo claro e orçamento por etapa.', icone: 'casa', tipo: 'Reforma de casa' },
  { titulo: 'Construção do zero', texto: 'Da escolha do terreno e do projeto ao alvará, fundação, estrutura, acabamento e habite-se.', icone: 'obra', tipo: 'Construção de casa' },
  { titulo: 'Imóvel comercial ou de temporada', texto: 'Adequação rápida, pintura, manutenção e limpeza para colocar o imóvel em operação.', icone: 'loja', tipo: 'Imóvel comercial ou de temporada' },
  { titulo: 'Pintura e fachada', texto: 'Cálculo de tinta, preparo da superfície, andaime ou balancim e prazo de secagem conforme o clima.', icone: 'pincel', tipo: 'Pintura e fachada' },
  { titulo: 'Limpeza pós-obra', texto: 'Limpeza grossa e fina, com lavadora, aspirador e equipe, para entregar o imóvel pronto para uso.', icone: 'vassoura', tipo: 'Limpeza pós-obra' },
];

export const ESPECIALIDADES: string[] = [
  'Engenharia civil e estruturas',
  'Arquitetura e projeto',
  'Instalações elétricas',
  'Instalações hidráulicas',
  'Impermeabilização',
  'Pintura e acabamentos',
  'Pisos e revestimentos',
  'Orçamento e planejamento',
  'Segurança do trabalho e EPIs',
  'Equipamentos e locação',
  'Limpeza pós-obra',
  'Regularização e documentos',
];

export interface Pacote {
  id: string;
  nome: string;
  chamada: string;
  destaque?: boolean;
  itens: string[];
}

// Valores não são exibidos: dependem do porte da obra. O orçamento do serviço é feito no atendimento.
export const PACOTES: Pacote[] = [
  {
    id: 'orientacao',
    nome: 'Orientação',
    chamada: 'Para quem quer começar certo e tirar dúvidas com um especialista.',
    itens: [
      'Conversa técnica com especialista da área',
      'Diagnóstico do que precisa ser feito',
      'Lista de materiais e equipamentos com quantidades',
      'Checklist de documentos (ART/RRT, condomínio, prefeitura)',
      'Indicação dos profissionais necessários',
    ],
  },
  {
    id: 'planejamento',
    nome: 'Planejamento Completo',
    chamada: 'O caminho completo antes de a obra começar.',
    destaque: true,
    itens: [
      'Tudo do pacote Orientação',
      'Visita técnica e levantamento no local',
      'Escopo detalhado por ambiente',
      'Pedido de orçamento padronizado e quadro comparativo',
      'Cronograma da obra',
      'Apoio na definição do responsável técnico e da ART/RRT',
    ],
  },
  {
    id: 'acompanhamento',
    nome: 'Acompanhamento Total',
    chamada: 'Um especialista ao seu lado do início ao fim da obra.',
    itens: [
      'Tudo do pacote Planejamento Completo',
      'Visitas técnicas de acompanhamento durante a obra',
      'Conferência de serviços e de medições',
      'Programação de materiais e de locação de equipamentos',
      'Vistoria final e limpeza pós-obra',
    ],
  },
];

export interface Pergunta {
  q: string;
  a: string;
}

export const FAQ_ASSESSORIA: Pergunta[] = [
  {
    q: 'O que é a assessoria de obras da MDO Floripa?',
    a: 'É um acompanhamento técnico para quem vai reformar ou construir. Orientamos cada etapa: diagnóstico, escopo, orçamentos, quantidades de materiais, equipamentos, documentos como a ART e a execução, para você decidir com segurança e sem gastar a mais.',
  },
  {
    q: 'Serve para reforma de apartamento ou só para obra grande?',
    a: 'Serve para os dois. Em apartamento, a assessoria ajuda com as regras do condomínio, a comunicação da reforma e a ART ou RRT quando exigidas. Em obra nova, acompanha da definição do projeto à entrega.',
  },
  {
    q: 'O que é ART e quando preciso dela?',
    a: 'A ART (Anotação de Responsabilidade Técnica) é o documento em que um engenheiro ou profissional habilitado do sistema CREA assume a responsabilidade técnica por um serviço. Arquitetos usam a RRT, do CAU. Obras com parte estrutural, instalações e muitas reformas em condomínio exigem esse registro. A taxa é recolhida ao CREA/CAU. Na assessoria, definimos se a sua obra precisa e quem será o responsável técnico.',
  },
  {
    q: 'Vocês executam a obra?',
    a: 'A assessoria é de orientação, planejamento e acompanhamento. Ela não substitui a empresa ou o profissional que vai executar. O que fazemos é ajudar você a contratar bem, comparar orçamentos e conferir o serviço. Os equipamentos para a execução podem ser alugados na própria MDO.',
  },
  {
    q: 'Quanto custa a assessoria?',
    a: 'Depende do porte e do pacote escolhido. Conte sobre a sua obra pelo formulário ou pelo WhatsApp e informamos o valor antes de qualquer contratação.',
  },
  {
    q: 'Como funciona o orçamento de materiais e equipamentos?',
    a: 'Calculamos as quantidades a partir das medidas da obra, com margem de perda, e separamos o que deve ser comprado do que compensa alugar. Você recebe a lista pronta, ambiente por ambiente.',
  },
  {
    q: 'Atendem fora de Florianópolis?',
    a: 'O atendimento presencial é em Florianópolis e região. A orientação técnica e o planejamento também podem ser feitos a distância, com fotos, medidas e conversa por vídeo.',
  },
];
