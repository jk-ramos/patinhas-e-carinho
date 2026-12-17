export type CategoriaProduto =
  | 'Rações'
  | 'Brinquedos'
  | 'Shampoos'
  | 'Acessórios';

export const CATEGORIAS_PRODUTO: CategoriaProduto[] = [
  'Rações',
  'Brinquedos',
  'Shampoos',
  'Acessórios',
];

export type EspeciePet = 'Cachorro' | 'Gato' | 'Ave' | 'Coelho' | 'Outro';

export const ESPECIES_PET: EspeciePet[] = [
  'Cachorro',
  'Gato',
  'Ave',
  'Coelho',
  'Outro',
];

export interface Produto {
  id: string;
  nome: string;
  categoria: CategoriaProduto;
  preco: number;
  estoque: number;
  descricao: string;
  destaque?: boolean;
}

export interface ItemCarrinho {
  produtoId: string;
  quantidade: number;
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  nomePet: string;
  especiePet: EspeciePet;
  senha: string;
  criadoEm: string;
}

export const STORAGE_KEYS = {
  produtos: 'patinhas_produtos_v2',
  usuarios: 'patinhas_usuarios_v2',
  carrinho: 'patinhas_carrinho_v1',
  usuarioLogado: 'patinhas_usuario_logado_v1',
} as const;

export const AUTH_EVENT = 'patinhas-auth-change';

export const PRODUTOS_INICIAIS: Produto[] = [
  {
    id: 'prod-1',
    nome: 'Ração Sabor Frango & Batata-Doce (10 kg)',
    categoria: 'Rações',
    preco: 139.9,
    estoque: 14,
    descricao:
      'Receita natural e levinha para cães adultos, com ômega 3 para pelos mais macios e brilhantes.',
    destaque: true,
  },
  {
    id: 'prod-2',
    nome: 'Ração Salmão Delicado para Gatos (3 kg)',
    categoria: 'Rações',
    preco: 84.5,
    estoque: 9,
    descricao:
      'Grãos pequenos e saborosos, feitos pensando no trato urinário saudável dos gatinhos mais exigentes.',
  },
  {
    id: 'prod-3',
    nome: 'Bolinha Macia com Apito Suave',
    categoria: 'Brinquedos',
    preco: 29.9,
    estoque: 22,
    descricao:
      'Borracha atóxica que não machuca os dentes e garante boas risadas durante os passeios no parque.',
    destaque: true,
  },
  {
    id: 'prod-4',
    nome: 'Varinha com Penas Naturais para Gatos',
    categoria: 'Brinquedos',
    preco: 34.0,
    estoque: 6,
    descricao:
      'Perfeita para gastar energia em casa e fortalecer o vínculo entre você e o seu felino.',
  },
  {
    id: 'prod-5',
    nome: 'Shampoo Camomila & Aloe Vera (500 ml)',
    categoria: 'Shampoos',
    preco: 42.9,
    estoque: 18,
    descricao:
      'Fórmula vegana sem lágrimas que limpa com carinho, acalma a pele sensível e deixa cheirinho de banho fresco.',
    destaque: true,
  },
  {
    id: 'prod-6',
    nome: 'Condicionador Hidratante Aveia Suave (500 ml)',
    categoria: 'Shampoos',
    preco: 46.5,
    estoque: 4,
    descricao:
      'Desembaraça sem puxar e mantém a pelagem fofinha por muito mais tempo depois do banho.',
  },
  {
    id: 'prod-7',
    nome: 'Coleira Peitoral Respirável Azul Água',
    categoria: 'Acessórios',
    preco: 64.9,
    estoque: 11,
    descricao:
      'Tecido arejado com trava dupla de segurança para caminhadas leves e sem desconforto.',
  },
  {
    id: 'prod-8',
    nome: 'Comedouro Cerâmica Antiderrapante',
    categoria: 'Acessórios',
    preco: 58.0,
    estoque: 7,
    descricao:
      'Fácil de lavar, mantém a água fresquinha e não desliza no piso na hora da refeição.',
  },
  // Novos produtos
  {
    id: 'prod-9',
    nome: 'Ração Natural para Coelhos com Feno & Cenoura (1,5 kg)',
    categoria: 'Rações',
    preco: 49.9,
    estoque: 12,
    descricao:
      'Rica em fibras para ajudar na digestão e manter os dentinhos do seu coelho saudáveis no dia a dia.',
    destaque: true,
  },
  {
    id: 'prod-10',
    nome: 'Mix Selecionado de Sementes & Frutas para Aves (500 g)',
    categoria: 'Rações',
    preco: 28.5,
    estoque: 16,
    descricao:
      'Mistura fresquinha com pedacinhos de frutas desidratadas para deixar a refeição dos passarinhos mais alegre.',
  },
  {
    id: 'prod-11',
    nome: 'Balanço de Madeira Natural com Sino para Aves',
    categoria: 'Brinquedos',
    preco: 32.9,
    estoque: 10,
    descricao:
      'Madeira segura sem verniz, ideal para entreter e deixar a gaiola cheia de movimento.',
  },
  {
    id: 'prod-12',
    nome: 'Túnel Macio Dobrável para Gatos e Coelhos',
    categoria: 'Brinquedos',
    preco: 54.9,
    estoque: 8,
    descricao:
      'Cantinho perfeito para brincar de esconde-esconde, explorar e tirar sonecas gostosas.',
  },
  {
    id: 'prod-13',
    nome: 'Espuma Banho a Seco Hipoalergênica (250 ml)',
    categoria: 'Shampoos',
    preco: 39.9,
    estoque: 15,
    descricao:
      'Higieniza rapidinho sem precisar de água — ótima para dias frios ou pets de pele sensível.',
  },
  {
    id: 'prod-14',
    nome: 'Shampoo Pelos Claros com Extrato de Coco (500 ml)',
    categoria: 'Shampoos',
    preco: 44.9,
    estoque: 11,
    descricao:
      'Realça o brilho natural de pelos brancos e clarinhos sem ressecar, com perfume bem delicado.',
  },
  {
    id: 'prod-15',
    nome: 'Caminha Nuvem Lavável Verde Água (M)',
    categoria: 'Acessórios',
    preco: 119.9,
    estoque: 5,
    descricao:
      'Borda fofinha para apoiar a cabeça e capa com zíper fácil de lavar na máquina.',
    destaque: true,
  },
  {
    id: 'prod-16',
    nome: 'Bebedouro de Bico Antivazamento para Coelhos (300 ml)',
    categoria: 'Acessórios',
    preco: 36.0,
    estoque: 13,
    descricao:
      'Mantém a água sempre limpa longe da serradilha, com suporte prático de encaixar.',
  },
];

export const USUARIOS_INICIAIS: Usuario[] = [
  {
    id: 'usr-1',
    nome: 'Ana Clara Souza',
    email: 'ana@amigopet.com',
    telefone: '(11) 98765-4321',
    nomePet: 'Pipoca',
    especiePet: 'Cachorro',
    senha: '123456',
    criadoEm: '17/12/2026',
  },
  {
    id: 'usr-2',
    nome: 'Lucas Mendes',
    email: 'lucas@amigopet.com',
    telefone: '(13) 99123-4567',
    nomePet: 'Mimi',
    especiePet: 'Gato',
    senha: '123456',
    criadoEm: '17/12/2026',
  },
  // Novos usuários
  {
    id: 'usr-3',
    nome: 'Maria Silva',
    email: 'maria@amigopet.com',
    telefone: '(11) 97654-3210',
    nomePet: 'Paçoca',
    especiePet: 'Coelho',
    senha: '123456',
    criadoEm: '17/12/2026',
  },
  {
    id: 'usr-4',
    nome: 'João Oliveira',
    email: 'joao@amigopet.com',
    telefone: '(11) 96543-2109',
    nomePet: 'Timão',
    especiePet: 'Ave',
    senha: '123456',
    criadoEm: '17/12/2026',
  },
];

function lerStorage<T>(chave: string, valorPadrao: T): T {
  try {
    const salvo = localStorage.getItem(chave);
    if (!salvo) return valorPadrao;
    return JSON.parse(salvo) as T;
  } catch {
    return valorPadrao;
  }
}

function salvarStorage<T>(chave: string, valor: T): void {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Caso o armazenamento do navegador esteja cheio ou bloqueado
  }
}

export const carregarProdutos = (): Produto[] =>
  lerStorage<Produto[]>(STORAGE_KEYS.produtos, PRODUTOS_INICIAIS);

export const salvarProdutos = (produtos: Produto[]): void =>
  salvarStorage(STORAGE_KEYS.produtos, produtos);

export const carregarUsuarios = (): Usuario[] =>
  lerStorage<Usuario[]>(STORAGE_KEYS.usuarios, USUARIOS_INICIAIS);

export const salvarUsuarios = (usuarios: Usuario[]): void =>
  salvarStorage(STORAGE_KEYS.usuarios, usuarios);

export const carregarCarrinho = (): ItemCarrinho[] =>
  lerStorage<ItemCarrinho[]>(STORAGE_KEYS.carrinho, []);

export const salvarCarrinho = (carrinho: ItemCarrinho[]): void =>
  salvarStorage(STORAGE_KEYS.carrinho, carrinho);

export const carregarUsuarioLogado = (): Usuario | null =>
  lerStorage<Usuario | null>(STORAGE_KEYS.usuarioLogado, null);

export const salvarUsuarioLogado = (usuario: Usuario): void => {
  salvarStorage(STORAGE_KEYS.usuarioLogado, usuario);
  window.dispatchEvent(new Event(AUTH_EVENT));
};

export const limparUsuarioLogado = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.usuarioLogado);
  } catch {
    // Ignora falha de remoção
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
};

export const formatarMoeda = (valor: number): string =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
