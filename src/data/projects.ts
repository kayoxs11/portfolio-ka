import type { Project, Slot } from '../types'

// Replace the neutral SVGs and bracketed copy with client-supplied work.
const cover = (file: string, alt: string): Slot => ({ file, label: 'Imagem de capa do projeto', ready: true, alt })

export const projects: Project[] = [
  { id: '01', slug: 'projeto-01', title: '[Projeto 01]', accent: '#C1DCD7', segment: '[Categoria do projeto]', image: cover('capa.svg', 'Arte provisória para o projeto 01'), single: { w: 1200, h: 900 } },
  { id: '02', slug: 'projeto-02', title: '[Projeto 02]', accent: '#F9E2E8', segment: '[Categoria do projeto]', image: cover('capa.svg', 'Arte provisória para o projeto 02') },
  { id: '03', slug: 'projeto-03', title: '[Projeto 03]', accent: '#F9EEC1', segment: '[Categoria do projeto]', image: cover('capa.svg', 'Arte provisória para o projeto 03') },
  { id: '04', slug: 'projeto-04', title: '[Projeto 04]', accent: '#C1DCD7', segment: '[Categoria do projeto]', image: cover('capa.svg', 'Arte provisória para o projeto 04') },
  { id: '05', slug: 'projeto-05', title: '[Projeto 05]', accent: '#F9E2E8', segment: '[Categoria do projeto]', image: cover('capa.svg', 'Arte provisória para o projeto 05') },
]
