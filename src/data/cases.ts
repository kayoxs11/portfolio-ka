import type { CaseStudy, Project } from '../types'

const colors = ['#C1DCD7', '#F9E2E8', '#F9EEC1', '#FFFDF9']
const image = (slug: string, alt: string) => ({ src: `/projects/${slug}/capa.svg`, w: 1200, h: 900, alt })

export const cases: Record<string, CaseStudy> = Object.fromEntries(
  Array.from({ length: 5 }, (_, index) => {
    const slug = `projeto-0${index + 1}`
    const cover = image(slug, `Arte provisória do ${slug}`)
    return [slug, {
      slug,
      logo: cover,
      gallery: [
        { kind: 'wide' as const, img: cover },
        { kind: 'pair' as const, a: cover, b: cover, cols: '6fr 5fr', drop: 'b' as const, align: 'center' as const },
        { kind: 'band' as const, img: cover },
      ],
      type: [
        { role: 'primary' as const, name: 'Fraunces', key: 'fraunces', live: 'Fraunces', accents: true },
        { role: 'secondary' as const, name: 'DM Sans', key: 'dm-sans', live: 'DM Sans', accents: true },
      ],
      phrase: '[Adicione uma frase ou conceito do projeto.]',
      palette: colors,
      paletteImg: cover,
      theme: { hero: colors[index % 3], stripe: colors[(index + 1) % 3], gal: '#FFFDF9', band: colors[(index + 2) % 3], ink: '#1F1D1B', info: colors[index % 3], infoInk: '#1F1D1B', infoAccent: '#1F1D1B' },
    }]
  }),
) as Record<string, CaseStudy>

export const caseDescription = (project: Project) => project.concept ?? '[Adicione uma descrição para este projeto.]'
