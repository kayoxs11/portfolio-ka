import type { CaseStudy, Img, Row, Typeface } from '../types'

const img = (slug: string, file: string, w: number, h: number, alt: string): Img => ({ src: `/projects/${slug}/${file}`, w, h, alt })
const type = (name: string, family: string): [Typeface, Typeface] => [
  { role: 'primary', name, key: name.toLowerCase().replace(/ /g, '-'), live: `'${family}'`, accents: true },
  { role: 'secondary', name: 'Montserrat', key: 'montserrat', live: "'Montserrat Portfolio'", accents: true },
]

const gallery = {
  tactgear: [
    { kind: 'wide', img: img('tactgear', 'store-portrait.jpeg', 1402, 1122, 'Aplicação da marca TACTGEAR em uma loja de equipamentos táticos') },
    { kind: 'pair', cols: '6fr 5fr', align: 'center', a: img('tactgear', 'packaging.jpeg', 1536, 1024, 'Embalagens TACTGEAR em preto e verde oliva'), b: img('tactgear', 'business-card.jpeg', 1536, 1024, 'Cartão de visita e materiais de contato da TACTGEAR') },
  ] satisfies Row[],
  'tactica-tech': [
    { kind: 'wide', img: img('tactica-tech', 'storefront.png', 1536, 1024, 'Fachada da TACTICA TECH ao entardecer') },
    { kind: 'pair', cols: '5fr 6fr', drop: 'b', align: 'start', a: img('tactica-tech', 'interior.png', 1448, 1086, 'Interior da TACTICA TECH com a identidade visual aplicada'), b: img('tactica-tech', 'identity.png', 1536, 1024, 'Aplicações da identidade TACTICA TECH em oficina') },
    { kind: 'band', img: img('tactica-tech', 'business-card.jpeg', 1536, 1024, 'Frente e verso do cartão de visita TACTICA TECH, com logotipo, contatos e serviços') },
  ] satisfies Row[],
  'ta-tc': [
    { kind: 'wide', img: img('ta-tc', 'storefront.jpeg', 1536, 1024, 'Fachada da TA TC com a marca aplicada') },
    { kind: 'pair', cols: '6fr 5fr', align: 'center', a: img('ta-tc', 'boot-packaging.jpeg', 1536, 1024, 'Bota, caixa e etiqueta da marca TA TC'), b: img('ta-tc', 'bag-packaging.jpeg', 1536, 1024, 'Sacola e embalagem TA TC para patches e uniformes') },
    { kind: 'solo', img: img('ta-tc', 'uniform.jpeg', 1024, 1536, 'Uniforme TA TC com a identidade aplicada') },
  ] satisfies Row[],
  'kill-shot': [
    { kind: 'wide', img: img('kill-shot', 'storefront.png', 1672, 941, 'Fachada da loja KILL SHOT Paintball Tactical School em preto e amarelo') },
    { kind: 'pair', cols: '6fr 5fr', align: 'center', a: img('kill-shot', 'business-card.png', 1536, 1024, 'Frente e verso do cartão de visita KILL SHOT'), b: img('kill-shot', 'staff.png', 1536, 1024, 'Atendente com camiseta e boné KILL SHOT dentro da loja') },
    { kind: 'band', img: img('kill-shot', 'billboard.png', 1672, 941, 'Outdoor KILL SHOT ao entardecer com os serviços da escola') },
    { kind: 'wide', img: img('kill-shot', 'field.png', 1536, 1024, 'Instrutor KILL SHOT orientando um aluno no campo de paintball') },
  ] satisfies Row[],
}

const montserrat = type

export const cases: Record<string, CaseStudy> = {
  tactgear: {
    slug: 'tactgear', logo: img('tactgear', 'logo.png', 1944, 1047, 'Logotipo TACTGEAR em branco, preto e verde oliva'),
    gallery: gallery.tactgear, type: montserrat('Hunters K-Pop', 'Hunters K-Pop'), phrase: 'Prepare-se. Equipe-se. Supere-se.',
    palette: ['#677C1A', '#000000', '#EAE9EB'], paletteImg: img('tactgear', 'palette.jpg', 619, 378, 'Paleta TACTGEAR: verde oliva #677C1A, preto #000000 e cinza claro #EAE9EB'),
    theme: { hero: '#677C1A', stripe: '#000000', gal: '#F1F1EE', band: '#EAE9EB', ink: '#17191B', info: '#17191B', infoInk: '#FFFFFF', infoAccent: '#CFDA56', head: '#FFFFFF' },
  },
  'tactica-tech': {
    slug: 'tactica-tech', logo: img('tactica-tech', 'logo.jpg', 1013, 891, 'Logotipo TACTICA TECH com engrenagem e chave em preto e branco'),
    gallery: gallery['tactica-tech'], type: montserrat('Black Ops One', 'Black Ops One'), phrase: 'Manutenção de armamento',
    palette: ['#231F20', '#000000', '#C3C3C3', '#FFFFFF'], paletteImg: img('tactica-tech', 'palette.jpg', 320, 243, 'Paleta TACTICA TECH: grafite #231F20, preto #000000, cinza #C3C3C3 e branco #FFFFFF'),
    theme: { hero: '#231F20', stripe: '#C3C3C3', gal: '#F1F1EF', band: '#C3C3C3', ink: '#17191B', info: '#231F20', infoInk: '#FFFFFF', infoAccent: '#C3C3C3', head: '#FFFFFF' },
  },
  'ta-tc': {
    slug: 'ta-tc', logo: img('ta-tc', 'logo.jpg', 707, 709, 'Logotipo TA TC em preto, dourado e verde lima'),
    gallery: gallery['ta-tc'], type: montserrat('Agressive', 'Agressive'), phrase: 'Patches e uniformes',
    palette: ['#000000', '#D3AF37', '#CFDA56'], paletteImg: img('ta-tc', 'palette.jpg', 320, 180, 'Paleta TA TC: preto #000000, dourado #D3AF37 e verde lima #CFDA56'),
    theme: { hero: '#000000', stripe: '#D3AF37', gal: '#F1F1EF', band: '#CFDA56', ink: '#17191B', info: '#000000', infoInk: '#FFFFFF', infoAccent: '#D3AF37', head: '#D3AF37' },
  },
  'kill-shot': {
    slug: 'kill-shot', logo: img('kill-shot', 'logo.png', 3196, 1742, 'Logotipo KILL SHOT Paintball Tactical School com soldado em amarelo e respingos azul e verde'),
    gallery: gallery['kill-shot'],
    type: [
      { role: 'primary', name: 'Checkpoint Charlie', key: 'checkpoint-charlie', live: "'Checkpoint Charlie'", accents: true },
      { role: 'secondary', name: 'Montserrat Alternates ExtraBold', key: 'montserrat-alternates', live: "'Montserrat Alternates Portfolio'", accents: true },
    ],
    phrase: 'Paintball Tactical School',
    palette: ['#FDEE07', '#A5A28E', '#231F20', '#1990C1', '#21A249', '#FFFFFF'], paletteImg: img('kill-shot', 'palette.png', 536, 1084, 'Paleta KILL SHOT: amarelo #FDEE07, cinza #A5A28E, preto #231F20, azul #1990C1, verde #21A249 e branco #FFFFFF'),
    theme: { hero: '#FDEE07', stripe: '#231F20', gal: '#F1F1EF', band: '#231F20', ink: '#17191B', info: '#231F20', infoInk: '#FFFFFF', infoAccent: '#FDEE07', head: '#FDEE07' },
  },
}
