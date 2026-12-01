export type MenuCategory = 'all' | 'smashes' | 'artesanal' | 'sides'

export interface MenuItem {
  id: string
  name: string
  category: Exclude<MenuCategory, 'all'>
  price: number
  description: string
  badge?: string
  image: string
  weight: string
}

export interface AnatomyLayer {
  id: string
  step: string
  title: string
  detail: string
  temp: string
}

export interface ReviewItem {
  id: string
  author: string
  neighborhood: string
  rating: number
  quote: string
  favorite: string
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'geisel-duplo-bacon',
    name: 'Geisel Duplo Bacon',
    category: 'smashes',
    price: 39.9,
    description:
      'Dois smashes Angus prensados na chapa fervente com crosta caramelizada, cheddar inglês duplo, bacon artesanal crocante e molho da casa no brioche selado.',
    badge: 'Mais Pedido',
    image: '/images/hero-burger.jpg',
    weight: '220g de carne',
  },
  {
    id: 'smash-classic-2020',
    name: 'Classic Smash 2020',
    category: 'smashes',
    price: 34.9,
    description:
      'A receita que abriu as portas em 2020: duplo smash 90g, queijo cheddar derretido, picles artesanal da casa, cebola caramelizada e maionese tostada.',
    badge: 'Desde 2020',
    image: '/images/menu-smash-classic.jpg',
    weight: '180g de carne',
  },
  {
    id: 'obsidian-truffle-bacon',
    name: 'Obsidian Bacon & Cheddar',
    category: 'artesanal',
    price: 44.9,
    description:
      'Burger alto 180g assado na brasa de carvão, tiras generosas de bacon defumado na lenha de macieira, cheddar maturado e aioli defumado.',
    badge: 'Na Brasa',
    image: '/images/menu-truffle-bacon.jpg',
    weight: '180g na brasa',
  },
  {
    id: 'ambar-fire-jalapeno',
    name: 'Âmbar Fire Melt',
    category: 'artesanal',
    price: 42.9,
    description:
      'Blend Angus selado no ponto da casa, geleia de pimenta defumada, dupla camada de queijo prato e cebola crispy dourada no brioche amanteigado.',
    image: '/images/menu-smash-classic.jpg',
    weight: '180g de carne',
  },
  {
    id: 'rustic-fries-cheddar',
    name: 'Fritas Rústicas & Cheddar',
    category: 'sides',
    price: 22.9,
    description:
      'Batatas rústicas com casca, fritas em dupla imersão com flor de sal, alecrim fresco e pote quente de cheddar cremoso da casa.',
    badge: 'Crocância Extra',
    image: '/images/menu-fries-shake.jpg',
    weight: '280g',
  },
  {
    id: 'shake-caramelo-salgado',
    name: 'Shake Caramelo Tostado',
    category: 'sides',
    price: 24.9,
    description:
      'Sorvete artesanal de baunilha batido com calda quente de caramelo salgado e toque de flor de sal. Cremoso do primeiro ao último gole.',
    image: '/images/menu-fries-shake.jpg',
    weight: '400ml',
  },
]

export const ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    id: 'brioche',
    step: '01',
    title: 'Brioche Selado na Manteiga',
    detail: 'Fermentação natural macia por dentro e tostada na chapa para segurar cada gota de suculência sem desmanchar.',
    temp: 'Chapa 210°C',
  },
  {
    id: 'bacon',
    step: '02',
    title: 'Bacon Defumado em Tiras',
    detail: 'Corte espesso curado lentamente e finalizado até atingir crocância sonora com equilíbrio entre defumado e sal.',
    temp: 'Defumação 6h',
  },
  {
    id: 'blend',
    step: '03',
    title: 'Duplo Blend Angus Fresco',
    detail: 'Moído diariamente com 25% de gordura nobre, prensado na hora para criar a crosta Maillard crocante nas bordas.',
    temp: 'Nunca congelado',
  },
  {
    id: 'cheddar',
    step: '04',
    title: 'Cheddar Inglês Derretido',
    detail: 'Duas fatias generosas aplicadas no segundo final da chapa para abraçar a carne com cremosidade intensa.',
    temp: 'Maturação 9 meses',
  },
  {
    id: 'sauce',
    step: '05',
    title: 'Molho Secreto Geisel',
    detail: 'Base cremosa levemente ácida com picles picados e especiarias tostadas que corta a gordura e limpa o paladar.',
    temp: 'Receita 2020',
  },
]

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Lucas Andrade',
    neighborhood: 'Vila Mariana',
    rating: 5,
    quote: 'A crosta do smash chega crocante mesmo no delivery. O cheddar do Duplo Bacon tem sabor de queijo de verdade.',
    favorite: 'Geisel Duplo Bacon',
  },
  {
    id: 'rev-2',
    author: 'Mariana Costa',
    neighborhood: 'Pinheiros',
    rating: 5,
    quote: 'Pedi as fritas rústicas com alecrim e o Classic 2020. Chegou em 24 minutos, quente e montado com capricho.',
    favorite: 'Classic Smash 2020',
  },
  {
    id: 'rev-3',
    author: 'Rafael Teixeira',
    neighborhood: 'Moema',
    rating: 5,
    quote: 'Dá para sentir que a carne é moída no dia. O equilíbrio entre o bacon defumado e o molho da casa é imbatível.',
    favorite: 'Obsidian Bacon & Cheddar',
  },
]

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}
