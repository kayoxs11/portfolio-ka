import type { Project, Slot } from '../types'

const cover = (file: string, alt: string): Slot => ({ file, label: 'Imagem de capa do projeto', ready: true, alt })

export const projects: Project[] = [
  {
    id: '01', slug: 'tactgear', title: 'TACTGEAR', accent: '#677C1A', segment: 'Equipamentos táticos e acessórios',
    concept: 'Identidade visual para uma marca de equipamentos táticos e acessórios.',
    direction: 'Preto, verde oliva e cinza claro formam uma linguagem de alto contraste.',
    image: cover('store-portrait.jpeg', 'Aplicação da marca TACTGEAR em uma loja de equipamentos táticos'),
  },
  {
    id: '02', slug: 'tactica-tech', title: 'TACTICA TECH', accent: '#C3C3C3', segment: 'Identidade visual · manutenção de armamento',
    concept: 'Identidade visual da TACTICA TECH, com aplicações para fachada, oficina e materiais impressos.',
    direction: 'Preto, grafite, cinza e branco dão forma a uma apresentação industrial.',
    image: cover('storefront.png', 'Fachada da TACTICA TECH ao entardecer'),
  },
  {
    id: '03', slug: 'ta-tc', title: 'TA TC', accent: '#D3AF37', segment: 'Patches e uniformes',
    concept: 'Identidade visual TA TC e aplicações em patches, uniformes e embalagens.',
    direction: 'Preto, dourado e verde lima compõem a paleta da marca.',
    image: cover('storefront.jpeg', 'Fachada da loja TA TC com a identidade visual aplicada'),
  },
  {
    id: '04', slug: 'kill-shot', title: 'KILL SHOT', accent: '#FDEE07', segment: 'Identidade visual · escola de paintball',
    concept: 'Identidade visual da KILL SHOT Paintball Tactical School, com aplicações em fachada, uniformes, cartões de visita, outdoor e campo de treinamento.',
    direction: 'Amarelo, preto e cinza dominam a marca, com respingos de azul e verde que remetem às bolinhas de tinta.',
    image: cover('storefront.png', 'Fachada da loja KILL SHOT Paintball Tactical School'),
  },
  {
    id: '05', slug: 'predador', title: 'PREDADOR', accent: '#FF6A00', segment: 'Direção de arte · site',
    concept: 'Direção de arte do site da PREDADOR, loja de airsoft e manutenções com rifles, pistolas, equipamentos táticos e serviços especializados.',
    direction: 'Preto, laranja e branco sobre fotografia noturna em mata fechada, com títulos em caixa alta e alto contraste.',
    url: 'https://predator-tactical-design.lovable.app',
    single: { w: 1344, h: 591 },
    image: cover('site.png', 'Página inicial do site PREDADOR com o título “Equipamento de elite para combates reais”'),
  },
]
