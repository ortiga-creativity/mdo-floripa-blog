// Catálogo da Loja do blog.
//
// Cada item aparece em /loja/ com:
//  - botão "Ver no Mercado Livre" (seleção curada) -> usa `ml`
//  - botão "Adicionar ao pedido" (itens que a MDO vende) -> quando `mdo: true`; o pedido vira uma mensagem de WhatsApp.
//
// COMO CURAR: em `ml`, troque o link de busca pelo link do anúncio que você escolheu (ou pelo seu link de afiliado
// do Mercado Livre). Enquanto `ml` for uma busca, o botão leva à lista de resultados da categoria.
// Não há preços na página de propósito: eles mudam no Mercado Livre e ficariam desatualizados.

export type CategoriaLoja = 'tintas' | 'brocas' | 'epis' | 'acessorios';

export interface Produto {
  id: string;
  categoria: CategoriaLoja;
  nome: string;
  /** Dica de escolha: o que olhar antes de comprar. */
  dica: string;
  /** Link de destino no Mercado Livre (busca, anúncio ou link de afiliado). */
  ml: string;
  /** true se a MDO vende o item e ele pode entrar no pedido por WhatsApp. */
  mdo: boolean;
  /** Guia do blog relacionado, quando houver. */
  guia?: { href: string; texto: string };
}

const ml = (busca: string) => `https://lista.mercadolivre.com.br/${busca}`;

export const CATEGORIAS: { id: CategoriaLoja; titulo: string; texto: string; icone: string }[] = [
  { id: 'tintas', titulo: 'Tintas e pintura', texto: 'Tintas, preparo de parede e ferramentas de aplicação.', icone: '<path d="M19 11H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z"/><path d="M7 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><path d="M12 17v4"/>' },
  { id: 'brocas', titulo: 'Brocas, discos e fixação', texto: 'Para furar, cortar e fixar com segurança.', icone: '<path d="M12 2v8"/><path d="M9 10h6l-1 12h-4z"/><path d="M10 14h4M10 18h4"/>' },
  { id: 'epis', titulo: 'EPIs', texto: 'Proteção individual para obra, pintura e limpeza.', icone: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20v3H2z"/><path d="M12 7v8"/>' },
  { id: 'acessorios', titulo: 'Ferramentas e acessórios', texto: 'Itens do dia a dia que sempre faltam na obra.', icone: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' },
];

export const PRODUTOS: Produto[] = [
  // Tintas e pintura
  { id: 'tinta-interna', categoria: 'tintas', nome: 'Tinta acrílica para parede interna', dica: 'Veja o rendimento por lata (m² por demão) e o acabamento: fosco esconde imperfeições, acetinado lava melhor.', ml: ml('tinta-acrilica-parede-interna'), mdo: true, guia: { href: '/ferramentas/calculadora-de-tinta/', texto: 'Calcule os litros' } },
  { id: 'tinta-externa', categoria: 'tintas', nome: 'Tinta acrílica para fachada e área externa', dica: 'Prefira produto indicado para área externa, com proteção contra mofo e chuva. Em Florianópolis, a umidade pesa na escolha.', ml: ml('tinta-acrilica-fachada-externa'), mdo: true },
  { id: 'selador', categoria: 'tintas', nome: 'Selador e fundo preparador de parede', dica: 'Parede nova ou muito porosa pede selador antes da tinta. Ele reduz o consumo e melhora a aderência.', ml: ml('selador-acrilico-parede'), mdo: true },
  { id: 'massa', categoria: 'tintas', nome: 'Massa corrida e massa acrílica', dica: 'Massa corrida é para área interna seca; massa acrílica para áreas externas e úmidas.', ml: ml('massa-corrida-acrilica'), mdo: true },
  { id: 'rolo', categoria: 'tintas', nome: 'Rolo de lã, bandeja e extensor', dica: 'O tamanho do pelo do rolo depende da textura da parede: pelo baixo para superfície lisa, pelo alto para texturizada.', ml: ml('rolo-de-la-pintura-parede-kit'), mdo: true },
  { id: 'fita', categoria: 'tintas', nome: 'Fita crepe, lona e lixas', dica: 'Retire a fita crepe antes de a tinta secar por completo para não descascar o acabamento.', ml: ml('fita-crepe-pintura-profissional'), mdo: true },

  // Brocas, discos e fixação
  { id: 'broca-widia', categoria: 'brocas', nome: 'Brocas de widia para concreto e alvenaria', dica: 'Confira se o encaixe da broca (haste lisa ou SDS Plus) combina com a furadeira ou o martelete.', ml: ml('broca-widia-concreto'), mdo: true, guia: { href: '/equipamentos/', texto: 'Guia de marteletes' } },
  { id: 'broca-sds', categoria: 'brocas', nome: 'Jogo de brocas SDS Plus', dica: 'Para marteletes. Um jogo com várias bitolas atende a maioria dos furos de bucha.', ml: ml('jogo-brocas-sds-plus'), mdo: true },
  { id: 'broca-multi', categoria: 'brocas', nome: 'Brocas para madeira e metal', dica: 'Broca de aço rápido serve para metal; para madeira, as de ponta guia deixam o furo mais limpo.', ml: ml('jogo-brocas-madeira-metal'), mdo: true },
  { id: 'disco', categoria: 'brocas', nome: 'Discos de corte e disco diamantado', dica: 'O disco deve ser compatível com o material (aço, porcelanato, concreto) e com a rotação da esmerilhadeira.', ml: ml('disco-diamantado-corte-porcelanato'), mdo: true },
  { id: 'bucha', categoria: 'brocas', nome: 'Buchas, parafusos e chumbadores', dica: 'Escolha a bucha pela carga e pelo tipo de parede (tijolo furado, bloco maciço ou concreto).', ml: ml('kit-buchas-parafusos-fixacao'), mdo: true },

  // EPIs
  { id: 'capacete', categoria: 'epis', nome: 'Capacete de segurança', dica: 'Exija o CA (Certificado de Aprovação) válido do Ministério do Trabalho na embalagem.', ml: ml('capacete-seguranca-obra-ca'), mdo: true },
  { id: 'oculos', categoria: 'epis', nome: 'Óculos de proteção', dica: 'Para esmerilhar, furar e cortar. Prefira lente que não embaça e proteção lateral.', ml: ml('oculos-protecao-epi-ca'), mdo: true },
  { id: 'luvas', categoria: 'epis', nome: 'Luvas de proteção', dica: 'Luva de raspa para obra pesada; nitrílica ou látex para limpeza e produtos químicos.', ml: ml('luva-seguranca-obra'), mdo: true },
  { id: 'auricular', categoria: 'epis', nome: 'Protetor auricular', dica: 'Martelete, esmerilhadeira e gerador passam do limite de ruído confortável. Use abafador ou plug.', ml: ml('protetor-auricular-abafador-ca'), mdo: true },
  { id: 'mascara', categoria: 'epis', nome: 'Máscara PFF2 para poeira', dica: 'Corte e lixamento soltam poeira fina. A PFF2 filtra melhor que a máscara cirúrgica comum.', ml: ml('mascara-pff2-epi'), mdo: true },
  { id: 'bota', categoria: 'epis', nome: 'Bota de segurança', dica: 'Para obra, prefira bota com biqueira de proteção e solado antiderrapante.', ml: ml('bota-seguranca-obra-ca'), mdo: true },
  { id: 'cinto', categoria: 'epis', nome: 'Cinto de segurança tipo paraquedista', dica: 'Trabalho em altura exige cinto com talabarte e treinamento (NR-35). Não improvise.', ml: ml('cinto-seguranca-paraquedista-talabarte'), mdo: false },

  // Ferramentas e acessórios
  { id: 'trena', categoria: 'acessorios', nome: 'Trena e nível', dica: 'Trena de 5 metros com trava e nível de bolha resolvem a maior parte das medições.', ml: ml('trena-5-metros-nivel'), mdo: true },
  { id: 'laser', categoria: 'acessorios', nome: 'Nível a laser', dica: 'Útil para alinhar piso, revestimento e prateleiras. Verifique o alcance em ambiente claro.', ml: ml('nivel-laser-linhas'), mdo: false },
  { id: 'desempenadeira', categoria: 'acessorios', nome: 'Desempenadeira, espátula e colher de pedreiro', dica: 'O dente da desempenadeira muda conforme o tamanho da peça de piso.', ml: ml('desempenadeira-aco-dentada'), mdo: true, guia: { href: '/ferramentas/calculadora-de-piso/', texto: 'Calcule o piso' } },
  { id: 'lona', categoria: 'acessorios', nome: 'Lona plástica de proteção', dica: 'Cubra móveis e piso antes de lixar ou pintar. A lona grossa dura mais de uma obra.', ml: ml('lona-plastica-protecao-pintura'), mdo: true },
  { id: 'extensao', categoria: 'acessorios', nome: 'Extensão elétrica reforçada', dica: 'Use cabo com bitola adequada à potência do equipamento. Cabo fino aquece e pode causar acidente.', ml: ml('extensao-eletrica-reforcada-20-metros'), mdo: false },
];
